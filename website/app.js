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
