import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [, , chromePath, targetUri, outPng] = process.argv;
if (!chromePath || !targetUri || !outPng) {
  console.error('Usage: node cdp-fullshot.mjs <chromePath> <uri> <outPng>');
  process.exit(1);
}

const port = 9229 + Math.floor(Math.random() * 400);
const userDir = fs.mkdtempSync(path.join(os.tmpdir(), 'solitude-cdp-'));

const chrome = spawn(
  chromePath,
  [
    '--headless=new',
    '--disable-gpu',
    '--disable-extensions',
    '--no-first-run',
    '--no-default-browser-check',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDir}`,
    '--window-size=1280,800',
    'about:blank',
  ],
  { stdio: 'ignore' }
);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForTarget() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await res.json();
      const page = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(150);
  }
  throw new Error('Timed out waiting for Chrome CDP endpoint');
}

try {
  const wsUrl = await waitForTarget();
  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', reject, { once: true });
  });

  let seq = 1;
  const pending = new Map();
  const events = [];

  ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(ev.data.toString());
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    } else if (msg.method) {
      events.push(msg.method);
    }
  });

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = seq++;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });

  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1280,
    height: 800,
    deviceScaleFactor: 1,
    mobile: false,
  });

  await send('Page.navigate', { url: targetUri });
  for (let i = 0; i < 50; i++) {
    if (events.includes('Page.loadEventFired')) break;
    await sleep(150);
  }
  await sleep(1400);

  const metrics = await send('Page.getLayoutMetrics');
  const fullHeight = Math.min(Math.max(Math.ceil(metrics.cssContentSize?.height || 1600), 900), 4200);

  const shot = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: true,
    clip: { x: 0, y: 0, width: 1280, height: fullHeight, scale: 1 },
  });

  fs.writeFileSync(outPng, Buffer.from(shot.data, 'base64'));
  console.log(`Captured ${path.basename(outPng)} (1280x${fullHeight})`);
  ws.close();
} finally {
  chrome.kill();
  await sleep(450);
  try {
    fs.rmSync(userDir, { recursive: true, force: true });
  } catch {}
}
