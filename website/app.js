/* ==========================================================================
   SOLITUDE — Interactive Motion & UI Controller
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initMobileMenu();
  initScrollReveals();
  initBentoSpotlight();
  initMagneticButtons();
  initBeforeAfterSlider();
  initFaqAccordion();
  initContactForm();
  initShowcaseMarquee();
  initCatalogAndConfigurator();
});

function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 36);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initMobileMenu() {
  const toggle = document.getElementById('mobileToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (!toggle || !drawer) return;

  toggle.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initScrollReveals() {
  const nodes = document.querySelectorAll('[data-reveal]');
  if (!nodes.length) return;

  if (!('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.setAttribute('data-reveal', 'visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-reveal', 'visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  nodes.forEach((n) => observer.observe(n));
}

function initBentoSpotlight() {
  const cards = document.querySelectorAll('.bento-card');
  cards.forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
    });
  });
}

function initMagneticButtons() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });

    btn.addEventListener('pointerleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });
}

function initBeforeAfterSlider() {
  const stage = document.getElementById('compareStage');
  const range = document.getElementById('compareRange');
  if (!stage || !range) return;

  const updateSplit = (val) => {
    const clamped = Math.max(8, Math.min(92, Number(val)));
    stage.style.setProperty('--split', `${clamped}%`);
  };

  updateSplit(range.value);
  range.addEventListener('input', (e) => updateSplit(e.target.value));
}

function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach((other) => {
        other.classList.remove('open');
        const p = other.querySelector('.faq-panel');
        if (p) p.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });
}

function initContactForm() {
  const form = document.getElementById('analysisForm');
  const feedback = document.getElementById('formFeedback');
  const mailFallback = document.getElementById('mailtoFallback');
  if (!form || !feedback) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const company = String(data.get('company') || '').trim();
    const email = String(data.get('email') || '').trim();
    const url = String(data.get('website') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (!name || !email) {
      feedback.textContent = 'Bitte geben Sie mindestens Ihren Namen und eine E-Mail-Adresse an.';
      feedback.classList.add('show');
      return;
    }

    const subject = encodeURIComponent(`Kostenlose Website-Analyse: ${company || name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nUnternehmen: ${company || '-'}\nAktuelle Website: ${url || 'Keine vorhanden'}\nKontakt: ${email}\n\nNachricht:\n${message || '-'}`
    );

    if (mailFallback) {
      mailFallback.href = `mailto:kontakt@bysolitude.de?subject=${subject}&body=${body}`;
    }

    feedback.innerHTML =
      `Vielen Dank, <strong>${escapeHtml(name)}</strong>! Ihre Anfrage ist vorbereitet. ` +
      `Da dies eine statische Vorschau ohne Server-Backend ist, klicken Sie bitte direkt auf „Per E-Mail absenden“, um Ihr Mailprogramm zu öffnen.`;
    feedback.classList.add('show');

    if (mailFallback) {
      mailFallback.style.display = 'inline-flex';
    }
  });
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function initShowcaseMarquee() {
  const viewport = document.getElementById('marqueeViewport');
  const track = document.getElementById('marqueeTrack');
  const toggleBtn = document.getElementById('scToggle');
  const prevBtn = document.getElementById('scPrev');
  const nextBtn = document.getElementById('scNext');
  if (!viewport || !track) return;

  let manualPause = false;
  const cards = track.querySelectorAll('[data-tilt-card]');

  const syncPauseState = (hovering) => {
    track.classList.toggle('is-paused', manualPause || hovering);
    track.classList.toggle('has-focus', hovering);
  };

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      manualPause = !manualPause;
      toggleBtn.textContent = manualPause ? '▶ Weiter' : '❚❚ Pause';
      toggleBtn.setAttribute('aria-pressed', String(manualPause));
      syncPauseState(false);
    });
  }

  if (prevBtn && nextBtn) {
    let nudge = 0;
    const applyNudge = (delta) => {
      nudge = Math.max(-420, Math.min(420, nudge + delta));
      viewport.scrollBy({ left: -delta, behavior: 'smooth' });
      track.style.marginLeft = `${nudge}px`;
    };
    prevBtn.addEventListener('click', () => applyNudge(260));
    nextBtn.addEventListener('click', () => applyNudge(-260));
  }

  cards.forEach((card) => {
    const video = card.querySelector('video');

    card.addEventListener('pointerenter', () => {
      syncPauseState(true);
      if (video) {
        card.classList.add('is-playing');
        video.play().catch(() => {});
      }
    });

    card.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * 11;
      const ry = (px - 0.5) * 11;
      card.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      card.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
      card.style.setProperty('--sx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--sy', `${(py * 100).toFixed(1)}%`);
    });

    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
      if (video) {
        card.classList.remove('is-playing');
        video.pause();
        video.currentTime = 0;
      }
      syncPauseState(false);
    });
  });
}

function initCatalogAndConfigurator() {
  const catalog = Array.isArray(window.SOLITUDE_CATALOG) ? window.SOLITUDE_CATALOG : [];
  const grid = document.getElementById('catalogGrid');
  const counter = document.getElementById('catalogCounter');
  const searchInput = document.getElementById('catalogSearch');
  const moreWrap = document.getElementById('catalogMoreWrap');
  const moreBtn = document.getElementById('catalogMoreBtn');
  const catPills = document.querySelectorAll('#categoryPills .cat-pill');
  const stylePills = document.querySelectorAll('#stylePills .st-pill');

  if (!grid || !catalog.length) return;

  let activeCat = 'Alle';
  let activeStyle = 'Alle';
  let searchTerm = '';
  let visibleLimit = 9;

  // Modal elements
  const modal = document.getElementById('catalogModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalStage = document.getElementById('modalStage');
  const modalBadge = document.getElementById('modalBadge');
  const modalBrand = document.getElementById('modalBrand');
  const modalStyleTag = document.getElementById('modalStyleTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalSub = document.getElementById('modalSub');
  const modalFeatures = document.getElementById('modalFeatures');
  const modalSpeed = document.getElementById('modalSpeed');
  const modalLiveLink = document.getElementById('modalLiveLink');
  const modalUseBtn = document.getElementById('modalUseBtn');
  let modalCurrentItem = null;

  // Configurator elements
  const cfgIndustry = document.getElementById('cfgIndustry');
  const cfgStyle = document.getElementById('cfgStyle');
  const cfgSwatches = document.querySelectorAll('#cfgSwatches .sw-dot');
  const cfgPkgRadios = document.querySelectorAll('input[name="cfgPkg"]');
  const cfgModuleChecks = document.querySelectorAll('#cfgModules input[type="checkbox"]');
  const cfgClientName = document.getElementById('cfgClientName');
  const cfgClientContact = document.getElementById('cfgClientContact');
  const cfgNotes = document.getElementById('cfgNotes');
  const cfgPvStyle = document.getElementById('cfgPvStyle');
  const cfgPvAccent = document.getElementById('cfgPvAccent');
  const cfgPvTitle = document.getElementById('cfgPvTitle');
  const cfgPvPkg = document.getElementById('cfgPvPkg');
  const cfgPrice = document.getElementById('cfgPrice');
  const cfgMonthly = document.getElementById('cfgMonthly');
  const cfgSummaryList = document.getElementById('cfgSummaryList');
  const cfgMailBtn = document.getElementById('cfgMailBtn');
  const cfgCopyBtn = document.getElementById('cfgCopyBtn');
  const cfgCopyMsg = document.getElementById('cfgCopyMsg');

  let selectedColor = '#2563EB';
  let selectedColorName = 'Precision Cobalt';

  function getFiltered() {
    const q = searchTerm.trim().toLowerCase();
    return catalog.filter((item) => {
      const matchCat = activeCat === 'Alle' || item.category === activeCat;
      const matchStyle = activeStyle === 'Alle' || item.style === activeStyle;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.headline.toLowerCase().includes(q) ||
        item.features.some((f) => f.toLowerCase().includes(q));
      return matchCat && matchStyle && matchSearch;
    });
  }

  function renderCatalog() {
    const filtered = getFiltered();
    if (counter) {
      counter.textContent = `${filtered.length} von ${catalog.length} Branchen-Konzepten`;
    }

    if (!filtered.length) {
      grid.innerHTML =
        '<div class="catalog-empty">Keine passende Vorlage gefunden – beschreiben Sie Ihre Branche einfach direkt unten im Website-Konfigurator!</div>';
      if (moreWrap) moreWrap.style.display = 'none';
      return;
    }

    const slice = filtered.slice(0, visibleLimit);
    grid.innerHTML = slice
      .map(
        (item) => `
      <article class="bp-card">
        <div class="bp-screen" style="background:${item.bg}; color:${item.ink};">
          <div class="bp-screen-top">
            <span>${escapeHtml(item.category.toUpperCase())}</span>
            <span class="bp-pill" style="background:${item.accent}; color:#FFFFFF;">${escapeHtml(item.speed)}</span>
          </div>
          <div class="bp-screen-box" style="background:${item.surface}; color:${item.ink}; border:1px solid rgba(128,128,128,0.22);">
            <strong>${escapeHtml(item.headline)}</strong>
          </div>
        </div>
        <div class="bp-body">
          <div class="bp-meta">
            <span>${escapeHtml(item.style)}</span>
            <span>${item.liveUrl ? '★ Live-Demo verfügbar' : 'Konzept-Blueprint'}</span>
          </div>
          <h3>${escapeHtml(item.name)}</h3>
          <p>${escapeHtml(item.sub)}</p>
          <div class="bp-tags">
            ${item.features.map((f) => `<span class="bp-tag">${escapeHtml(f)}</span>`).join('')}
          </div>
          <div class="bp-actions">
            <button type="button" class="bp-btn" data-preview="${item.id}">Vorschau</button>
            <button type="button" class="bp-btn bp-btn-primary" data-pick="${item.id}">Konfigurieren →</button>
          </div>
        </div>
      </article>`
      )
      .join('');

    if (moreWrap && moreBtn) {
      if (filtered.length > visibleLimit) {
        moreWrap.style.display = 'block';
        moreBtn.textContent = `Weitere Konzepte anzeigen (${filtered.length - visibleLimit} übrig)`;
      } else {
        moreWrap.style.display = 'none';
      }
    }
  }

  catPills.forEach((p) => {
    p.addEventListener('click', () => {
      catPills.forEach((x) => x.classList.remove('active'));
      p.classList.add('active');
      activeCat = p.dataset.cat;
      visibleLimit = 9;
      renderCatalog();
    });
  });

  stylePills.forEach((p) => {
    p.addEventListener('click', () => {
      stylePills.forEach((x) => x.classList.remove('active'));
      p.classList.add('active');
      activeStyle = p.dataset.style;
      visibleLimit = 9;
      renderCatalog();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value;
      visibleLimit = 9;
      renderCatalog();
    });
  }

  if (moreBtn) {
    moreBtn.addEventListener('click', () => {
      visibleLimit += 12;
      renderCatalog();
    });
  }

  function openModal(item) {
    if (!modal || !item) return;
    modalCurrentItem = item;
    modalBadge.textContent = `${item.category.toUpperCase()} · ${item.style.toUpperCase()}`;
    modalBrand.textContent = item.name;
    modalStyleTag.textContent = item.style;
    modalStyleTag.style.background = item.accent;
    modalStyleTag.style.color = '#FFFFFF';
    modalTitle.textContent = item.headline;
    modalSub.textContent = item.sub;
    modalStage.style.background = item.bg;
    modalStage.style.color = item.ink;
    modalFeatures.innerHTML = item.features
      .map(
        (f) =>
          `<span class="bp-tag" style="background:${item.surface}; color:${item.ink}; border:1px solid rgba(128,128,128,0.25);">✓ ${escapeHtml(f)}</span>`
      )
      .join('');
    modalSpeed.textContent = `Ladezeit: ${item.speed} · Mobiloptimiert · DSGVO-Struktur`;

    if (item.liveUrl) {
      modalLiveLink.href = item.liveUrl;
      modalLiveLink.style.display = 'inline-flex';
    } else {
      modalLiveLink.style.display = 'none';
    }
    modal.hidden = false;
  }

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  function applyItemToConfigurator(item) {
    if (!item) return;
    if (cfgIndustry) cfgIndustry.value = item.name;
    if (cfgStyle) cfgStyle.value = item.style;
    selectedColor = item.accent;
    selectedColorName = item.accent;
    cfgSwatches.forEach((s) => s.classList.toggle('active', s.dataset.color.toLowerCase() === item.accent.toLowerCase()));
    updateConfigurator();
    const target = document.getElementById('konfigurator');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  grid.addEventListener('click', (e) => {
    const prevBtn = e.target.closest('[data-preview]');
    const pickBtn = e.target.closest('[data-pick]');
    if (prevBtn) {
      const item = catalog.find((x) => x.id === prevBtn.dataset.preview);
      openModal(item);
    } else if (pickBtn) {
      const item = catalog.find((x) => x.id === pickBtn.dataset.pick);
      applyItemToConfigurator(item);
    }
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  if (modalUseBtn) {
    modalUseBtn.addEventListener('click', () => {
      closeModal();
      applyItemToConfigurator(modalCurrentItem);
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  function buildConfigSummaryText() {
    const industry = (cfgIndustry?.value || '').trim() || 'Individuelle Branche';
    const style = cfgStyle?.value || 'Minimal & Editorial';
    const pkgRadio = document.querySelector('input[name="cfgPkg"]:checked');
    const pkgName = pkgRadio ? pkgRadio.value : 'Starter (One-Pager)';
    const basePrice = pkgRadio ? Number(pkgRadio.dataset.price) : 690;

    const mods = [];
    let monthly = 0;
    cfgModuleChecks.forEach((c) => {
      if (c.checked) {
        mods.push(c.value);
        monthly += Number(c.dataset.add || 0);
      }
    });

    const client = (cfgClientName?.value || '').trim() || '-';
    const contact = (cfgClientContact?.value || '').trim() || '-';
    const notes = (cfgNotes?.value || '').trim() || '-';

    return {
      industry,
      style,
      pkgName,
      basePrice,
      monthly,
      mods,
      text:
        `SOLITUDE Website-Konfiguration\n` +
        `---------------------------------\n` +
        `Branche / Vorlage: ${industry}\n` +
        `Design-Stil: ${style}\n` +
        `Akzentfarbe: ${selectedColorName} (${selectedColor})\n` +
        `Paket: ${pkgName} (ab ${basePrice} €${monthly ? ` + ${monthly} €/Monat` : ''})\n` +
        `Module: ${mods.join(', ') || 'Keine'}\n` +
        `Name / Firma: ${client}\n` +
        `Kontakt: ${contact}\n` +
        `Wünsche: ${notes}`
    };
  }

  function updateConfigurator() {
    const s = buildConfigSummaryText();
    if (cfgPvStyle) cfgPvStyle.textContent = s.style;
    if (cfgPvAccent) cfgPvAccent.style.background = selectedColor;
    if (cfgPvTitle) cfgPvTitle.textContent = s.industry;
    if (cfgPvPkg) cfgPvPkg.textContent = s.pkgName;
    if (cfgPrice) cfgPrice.textContent = `ab ${s.basePrice.toLocaleString('de-DE')} € *`;
    if (cfgMonthly) cfgMonthly.textContent = s.monthly ? `+ ${s.monthly} € / Monat Care & Wartung` : '';

    if (cfgSummaryList) {
      cfgSummaryList.innerHTML =
        `<span><strong>Farbe:</strong> ${escapeHtml(selectedColorName)}</span>` +
        `<span><strong>Module:</strong> ${escapeHtml(s.mods.join(', ') || 'Basis')}</span>`;
    }

    if (cfgMailBtn) {
      const subj = encodeURIComponent(`Website-Konfiguration: ${s.industry}`);
      const body = encodeURIComponent(s.text);
      cfgMailBtn.href = `mailto:kontakt@bysolitude.de?subject=${subj}&body=${body}`;
    }
  }

  cfgSwatches.forEach((sw) => {
    sw.addEventListener('click', () => {
      cfgSwatches.forEach((x) => x.classList.remove('active'));
      sw.classList.add('active');
      selectedColor = sw.dataset.color;
      selectedColorName = sw.dataset.cname;
      updateConfigurator();
    });
  });

  [cfgIndustry, cfgStyle, cfgClientName, cfgClientContact, cfgNotes].forEach((el) => {
    if (el) el.addEventListener('input', updateConfigurator);
  });
  cfgPkgRadios.forEach((r) => r.addEventListener('change', updateConfigurator));
  cfgModuleChecks.forEach((c) => c.addEventListener('change', updateConfigurator));

  if (cfgCopyBtn) {
    cfgCopyBtn.addEventListener('click', async () => {
      const s = buildConfigSummaryText();
      try {
        await navigator.clipboard.writeText(s.text);
      } catch (_) {}
      if (cfgCopyMsg) {
        cfgCopyMsg.textContent = '✓ Konfiguration in die Zwischenablage kopiert!';
        setTimeout(() => {
          cfgCopyMsg.textContent = '';
        }, 2400);
      }
    });
  }

  renderCatalog();
  updateConfigurator();
}
