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
  const sortSelect = document.getElementById('catalogSort');
  const moreWrap = document.getElementById('catalogMoreWrap');
  const moreBtn = document.getElementById('catalogMoreBtn');
  const catPills = document.querySelectorAll('#categoryPills .cat-pill');
  const stylePills = document.querySelectorAll('#stylePills .st-pill');

  if (!grid || !catalog.length) return;

  let activeCat = 'Alle';
  let activeStyle = 'Alle';
  let searchTerm = '';
  let sortMode = 'recommended';
  let visibleLimit = 9;

  // Modal elements
  const modal = document.getElementById('catalogModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalStageWrap = document.getElementById('modalStageWrap');
  const modalStage = document.getElementById('modalStage');
  const modalViewDesktop = document.getElementById('modalViewDesktop');
  const modalViewMobile = document.getElementById('modalViewMobile');
  const modalBadge = document.getElementById('modalBadge');
  const modalBrand = document.getElementById('modalBrand');
  const modalStyleTag = document.getElementById('modalStyleTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalSub = document.getElementById('modalSub');
  const modalFeatures = document.getElementById('modalFeatures');
  const modalSerpUrl = document.getElementById('modalSerpUrl');
  const modalSerpTitle = document.getElementById('modalSerpTitle');
  const modalSerpDesc = document.getElementById('modalSerpDesc');
  const modalSpeed = document.getElementById('modalSpeed');
  const modalLiveLink = document.getElementById('modalLiveLink');
  const modalUseBtn = document.getElementById('modalUseBtn');
  let modalCurrentItem = null;

  // Configurator elements
  const cfgIndustry = document.getElementById('cfgIndustry');
  const cfgBizName = document.getElementById('cfgBizName');
  const cfgCity = document.getElementById('cfgCity');
  const cfgExtraPages = document.getElementById('cfgExtraPages');
  const cfgExtraPagesVal = document.getElementById('cfgExtraPagesVal');
  const cfgStyleTiles = document.querySelectorAll('#cfgStyleTiles .style-tile');
  const cfgSwatches = document.querySelectorAll('#cfgSwatches .sw-dot');
  const cfgCustomColor = document.getElementById('cfgCustomColor');
  const cfgColorHex = document.getElementById('cfgColorHex');
  const cfgPkgRadios = document.querySelectorAll('input[name="cfgPkg"]');
  const cfgSeoRadios = document.querySelectorAll('input[name="cfgSeoTier"]');
  const cfgModuleChecks = document.querySelectorAll('#cfgModules input[type="checkbox"]');
  const cfgClientName = document.getElementById('cfgClientName');
  const cfgClientContact = document.getElementById('cfgClientContact');
  const cfgCurrentUrl = document.getElementById('cfgCurrentUrl');
  const cfgNotes = document.getElementById('cfgNotes');

  // Right sticky live studio elements
  const cfgViewDesktop = document.getElementById('cfgViewDesktop');
  const cfgViewMobile = document.getElementById('cfgViewMobile');
  const cfgPreviewStage = document.getElementById('cfgPreviewStage');
  const cfgPvStyle = document.getElementById('cfgPvStyle');
  const cfgPvBody = document.getElementById('cfgPvBody');
  const cfgPvBrand = document.getElementById('cfgPvBrand');
  const cfgPvCity = document.getElementById('cfgPvCity');
  const cfgPvTitle = document.getElementById('cfgPvTitle');
  const cfgPvSub = document.getElementById('cfgPvSub');
  const cfgPvCta = document.getElementById('cfgPvCta');
  const cfgSerpUrl = document.getElementById('cfgSerpUrl');
  const cfgSerpTitle = document.getElementById('cfgSerpTitle');
  const cfgSerpDesc = document.getElementById('cfgSerpDesc');
  const cfgMetricSeo = document.getElementById('cfgMetricSeo');
  const cfgMetricSpeed = document.getElementById('cfgMetricSpeed');
  const cfgMetricDays = document.getElementById('cfgMetricDays');
  const cfgBreakdown = document.getElementById('cfgBreakdown');
  const cfgPrice = document.getElementById('cfgPrice');
  const cfgMonthly = document.getElementById('cfgMonthly');
  const cfgMailBtn = document.getElementById('cfgMailBtn');
  const cfgCopyBtn = document.getElementById('cfgCopyBtn');
  const cfgCopyMsg = document.getElementById('cfgCopyMsg');

  let selectedStyle = 'Minimal & Editorial';
  let selectedColor = '#2563EB';
  let selectedColorName = 'Precision Cobalt';

  function getFiltered() {
    const q = searchTerm.trim().toLowerCase();
    const list = catalog.filter((item) => {
      const matchCat = activeCat === 'Alle' || item.category === activeCat;
      const matchStyle = activeStyle === 'Alle' || item.style === activeStyle;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.headline.toLowerCase().includes(q) ||
        (item.seoKeywords || []).some((k) => k.toLowerCase().includes(q)) ||
        item.features.some((f) => f.toLowerCase().includes(q));
      return matchCat && matchStyle && matchSearch;
    });

    if (sortMode === 'live') {
      list.sort((a, b) => (b.liveUrl ? 1 : 0) - (a.liveUrl ? 1 : 0));
    } else if (sortMode === 'price-asc') {
      list.sort((a, b) => (a.priceFrom || 690) - (b.priceFrom || 690));
    }
    return list;
  }

  function renderCatalog() {
    const filtered = getFiltered();
    if (counter) {
      counter.textContent = `${filtered.length} von ${catalog.length} Branchen-Konzepten`;
    }

    if (!filtered.length) {
      grid.innerHTML =
        '<div class="catalog-empty">Keine passende Vorlage gefunden – geben Sie Ihre Branche einfach direkt unten im Live-Studio Konfigurator ein!</div>';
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
            <span class="bp-dots"><span></span><span></span><span></span></span>
            <span class="bp-pill" style="background:${item.accent}; color:#FFFFFF;">SEO ${item.seoScore || 99} · ${escapeHtml(item.speed)}</span>
          </div>
          <div class="bp-screen-box" style="background:${item.surface}; color:${item.ink}; border:1px solid rgba(128,128,128,0.22);">
            <strong>${escapeHtml(item.headline)}</strong>
            <span class="bp-mini-cta" style="background:${item.accent};">Anfragen →</span>
          </div>
        </div>
        <div class="bp-body">
          <div class="bp-meta">
            <span>${escapeHtml(item.style)} · ${escapeHtml(item.days || '5–7 Werktage')}</span>
            <span class="bp-price-tag">ab ${(item.priceFrom || 690).toLocaleString('de-DE')} €</span>
          </div>
          <h3>${escapeHtml(item.name)}</h3>
          <p>${escapeHtml(item.sub)}</p>
          <div class="bp-seo-row">
            ${(item.seoKeywords || []).slice(0, 2).map((kw) => `<span class="bp-kw">⌕ ${escapeHtml(kw)}</span>`).join('')}
          </div>
          <div class="bp-tags">
            ${item.features.map((f) => `<span class="bp-tag">${escapeHtml(f)}</span>`).join('')}
          </div>
          <div class="bp-actions">
            <button type="button" class="bp-btn" data-preview="${item.id}">Live-Vorschau</button>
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

  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      sortMode = e.target.value;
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
    const slug = item.id.replace(/[^a-z0-9]/gi, '-');
    modalBadge.textContent = `${item.category.toUpperCase()} · ${item.pagesCount?.toUpperCase() || 'ONE-PAGER'}`;
    modalBrand.textContent = item.name;
    modalStyleTag.textContent = `${item.style} · ${item.days || '5–7 Werktage'}`;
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

    if (modalSerpUrl) modalSerpUrl.textContent = `https://ihr-${slug}.de › leistungen`;
    if (modalSerpTitle) modalSerpTitle.textContent = `${item.name} in Gerlingen & Stuttgart | Empfohlen`;
    if (modalSerpDesc) modalSerpDesc.textContent = `${item.headline} ${item.sub} ★ 4,9 Google-Bewertung.`;

    modalSpeed.textContent = `SEO ${item.seoScore || 99}/100 · Speed ${item.speed} · ab ${(item.priceFrom || 690).toLocaleString('de-DE')} €`;

    if (item.liveUrl) {
      modalLiveLink.href = item.liveUrl;
      modalLiveLink.style.display = 'inline-flex';
    } else {
      modalLiveLink.style.display = 'none';
    }
    if (modalStageWrap) modalStageWrap.classList.remove('is-mobile');
    if (modalViewDesktop && modalViewMobile) {
      modalViewDesktop.classList.add('active');
      modalViewMobile.classList.remove('active');
    }
    modal.hidden = false;
  }

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  if (modalViewDesktop && modalViewMobile && modalStageWrap) {
    modalViewDesktop.addEventListener('click', () => {
      modalStageWrap.classList.remove('is-mobile');
      modalViewDesktop.classList.add('active');
      modalViewMobile.classList.remove('active');
    });
    modalViewMobile.addEventListener('click', () => {
      modalStageWrap.classList.add('is-mobile');
      modalViewMobile.classList.add('active');
      modalViewDesktop.classList.remove('active');
    });
  }

  function selectStyleTile(styleName) {
    selectedStyle = styleName;
    cfgStyleTiles.forEach((t) => t.classList.toggle('active', t.dataset.style === styleName));
  }

  function applyItemToConfigurator(item) {
    if (!item) return;
    if (cfgIndustry) cfgIndustry.value = item.name;
    selectStyleTile(item.style);
    selectedColor = item.accent;
    selectedColorName = item.accent;
    if (cfgCustomColor) cfgCustomColor.value = item.accent;
    if (cfgColorHex) cfgColorHex.textContent = item.accent.toUpperCase();
    cfgSwatches.forEach((s) => s.classList.toggle('active', s.dataset.color.toLowerCase() === item.accent.toLowerCase()));

    // Match recommended package radio
    const targetPkg = item.recPkg === 'Business' ? 'Business (bis 5 Seiten)' : 'Starter (One-Pager)';
    cfgPkgRadios.forEach((r) => {
      r.checked = r.value === targetPkg;
    });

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

  if (cfgViewDesktop && cfgViewMobile && cfgPreviewStage) {
    cfgViewDesktop.addEventListener('click', () => {
      cfgPreviewStage.classList.remove('is-mobile');
      cfgViewDesktop.classList.add('active');
      cfgViewMobile.classList.remove('active');
    });
    cfgViewMobile.addEventListener('click', () => {
      cfgPreviewStage.classList.add('is-mobile');
      cfgViewMobile.classList.add('active');
      cfgViewDesktop.classList.remove('active');
    });
  }

  function getStylePalette(styleName) {
    if (styleName === 'Dark & Motion') return { bg: '#0E1017', ink: '#F6F5F1' };
    if (styleName === 'Warm & Lokal') return { bg: '#FAF6EE', ink: '#1F241E' };
    if (styleName === 'Vertrauen & Klassisch') return { bg: '#F3F6FA', ink: '#0F172A' };
    return { bg: '#FFFFFF', ink: '#0A0B0E' };
  }

  function buildConfigSummary() {
    const industry = (cfgIndustry?.value || '').trim() || 'Ihr Unternehmen';
    const bizName = (cfgBizName?.value || '').trim() || industry;
    const city = (cfgCity?.value || '').trim() || 'Gerlingen / Stuttgart';

    const pkgRadio = document.querySelector('input[name="cfgPkg"]:checked');
    const pkgName = pkgRadio ? pkgRadio.value : 'Starter (One-Pager)';
    const pkgPrice = pkgRadio ? Number(pkgRadio.dataset.price) : 690;
    let daysText = pkgRadio ? pkgRadio.dataset.days : '5–7 Werktage';

    const extraPages = Number(cfgExtraPages?.value || 0);
    const extraPagesPrice = extraPages * 120;

    const seoRadio = document.querySelector('input[name="cfgSeoTier"]:checked');
    const seoName = seoRadio ? seoRadio.value : 'Basis-SEO';
    const seoPrice = seoRadio ? Number(seoRadio.dataset.price) : 0;
    const seoScore = seoRadio ? Number(seoRadio.dataset.score) : 92;

    const lineItems = [{ label: pkgName, price: `${pkgPrice.toLocaleString('de-DE')} €` }];
    if (extraPages > 0) {
      lineItems.push({ label: `+${extraPages} Unterseite(n)`, price: `+${extraPagesPrice} €` });
    }
    if (seoPrice > 0) {
      lineItems.push({ label: seoName, price: `+${seoPrice} €` });
    }

    let oneTimeTotal = pkgPrice + extraPagesPrice + seoPrice;
    let monthlyTotal = 0;
    const modsList = [];

    cfgModuleChecks.forEach((c) => {
      if (c.checked) {
        const once = Number(c.dataset.once || 0);
        const monthly = Number(c.dataset.monthly || 0);
        oneTimeTotal += once;
        monthlyTotal += monthly;
        modsList.push(c.value);
        if (once > 0) {
          lineItems.push({ label: c.value, price: `+${once} €` });
        }
        if (c.value.includes('Express')) {
          daysText = '4 Werktage (Express)';
        }
      }
    });

    const client = (cfgClientName?.value || '').trim() || '-';
    const contact = (cfgClientContact?.value || '').trim() || '-';
    const currentUrl = (cfgCurrentUrl?.value || '').trim() || 'Keine';
    const notes = (cfgNotes?.value || '').trim() || '-';

    const text =
      `SOLITUDE Live-Studio Website-Konfiguration\n` +
      `==========================================\n` +
      `Branche / Vorlage: ${industry}\n` +
      `Firmenname: ${bizName}\n` +
      `Zielregion (Local SEO): ${city}\n` +
      `Design-Stil: ${selectedStyle}\n` +
      `Akzentfarbe: ${selectedColorName} (${selectedColor})\n` +
      `Paket: ${pkgName}${extraPages ? ` + ${extraPages} Zusatzseite(n)` : ''}\n` +
      `SEO-Paket: ${seoName} (Potenzial ${seoScore}/100)\n` +
      `Module: ${modsList.join(', ') || 'Basis'}\n` +
      `Richtpreis einmalig: ab ${oneTimeTotal.toLocaleString('de-DE')} € (§ 19 UStG)\n` +
      (monthlyTotal ? `Laufende Betreuung: ${monthlyTotal} € / Monat\n` : '') +
      `------------------------------------------\n` +
      `Ansprechpartner: ${client}\n` +
      `Kontakt: ${contact}\n` +
      `Aktuelle Website: ${currentUrl}\n` +
      `Wünsche: ${notes}`;

    return {
      industry,
      bizName,
      city,
      pkgName,
      extraPages,
      extraPagesPrice,
      seoName,
      seoScore,
      daysText,
      lineItems,
      oneTimeTotal,
      monthlyTotal,
      text
    };
  }

  function updateConfigurator() {
    const s = buildConfigSummary();
    const pal = getStylePalette(selectedStyle);

    if (cfgExtraPagesVal) {
      cfgExtraPagesVal.textContent = `${s.extraPages} Seite(n) (+${s.extraPagesPrice} €)`;
    }
    if (cfgPvStyle) cfgPvStyle.textContent = selectedStyle;
    if (cfgPvBody) {
      cfgPvBody.style.background = pal.bg;
      cfgPvBody.style.color = pal.ink;
    }
    if (cfgPvBrand) cfgPvBrand.textContent = s.bizName;
    if (cfgPvCity) {
      cfgPvCity.textContent = s.city.toUpperCase();
      cfgPvCity.style.color = selectedColor;
    }
    if (cfgPvTitle) cfgPvTitle.textContent = `${s.industry} mit klarem Fokus.`;
    if (cfgPvSub) cfgPvSub.textContent = `${s.pkgName} · sichtbar in ${s.city}.`;
    if (cfgPvCta) cfgPvCta.style.background = selectedColor;

    // Live Google SERP snippet
    const cleanSlug = s.bizName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'ihr-betrieb';
    if (cfgSerpUrl) cfgSerpUrl.textContent = `https://${cleanSlug}.de › ${s.city.toLowerCase().split('/')[0].trim()}`;
    if (cfgSerpTitle) cfgSerpTitle.textContent = `${s.bizName} | ${s.industry} in ${s.city}`;
    if (cfgSerpDesc) {
      cfgSerpDesc.textContent = `Professionelle Leistungen in ${s.city} – mobiloptimiert, schnell & direkt erreichbar. (${s.seoName}) ★ 4,9`;
    }

    if (cfgMetricSeo) cfgMetricSeo.textContent = `${s.seoScore}/100`;
    if (cfgMetricSpeed) cfgMetricSpeed.textContent = '99/100';
    if (cfgMetricDays) cfgMetricDays.textContent = s.daysText;

    if (cfgBreakdown) {
      cfgBreakdown.innerHTML = s.lineItems
        .map((li) => `<div class="cfg-bd-line"><span>${escapeHtml(li.label)}</span><strong>${escapeHtml(li.price)}</strong></div>`)
        .join('');
    }
    if (cfgPrice) cfgPrice.textContent = `ab ${s.oneTimeTotal.toLocaleString('de-DE')} € *`;
    if (cfgMonthly) cfgMonthly.textContent = s.monthlyTotal ? `+ ${s.monthlyTotal} € / Monat Care & Wartung` : '';

    if (cfgMailBtn) {
      const subj = encodeURIComponent(`Website-Konfiguration: ${s.bizName} (${s.industry})`);
      const body = encodeURIComponent(s.text);
      cfgMailBtn.href = `mailto:kontakt@bysolitude.de?subject=${subj}&body=${body}`;
    }
  }

  cfgStyleTiles.forEach((tile) => {
    tile.addEventListener('click', () => {
      selectStyleTile(tile.dataset.style);
      updateConfigurator();
    });
  });

  cfgSwatches.forEach((sw) => {
    sw.addEventListener('click', () => {
      cfgSwatches.forEach((x) => x.classList.remove('active'));
      sw.classList.add('active');
      selectedColor = sw.dataset.color;
      selectedColorName = sw.dataset.cname;
      if (cfgCustomColor) cfgCustomColor.value = selectedColor;
      if (cfgColorHex) cfgColorHex.textContent = selectedColor.toUpperCase();
      updateConfigurator();
    });
  });

  if (cfgCustomColor) {
    cfgCustomColor.addEventListener('input', (e) => {
      cfgSwatches.forEach((x) => x.classList.remove('active'));
      selectedColor = e.target.value;
      selectedColorName = 'Wunschfarbe';
      if (cfgColorHex) cfgColorHex.textContent = selectedColor.toUpperCase();
      updateConfigurator();
    });
  }

  [cfgIndustry, cfgBizName, cfgCity, cfgExtraPages, cfgClientName, cfgClientContact, cfgCurrentUrl, cfgNotes].forEach((el) => {
    if (el) el.addEventListener('input', updateConfigurator);
  });
  cfgPkgRadios.forEach((r) => r.addEventListener('change', updateConfigurator));
  cfgSeoRadios.forEach((r) => r.addEventListener('change', updateConfigurator));
  cfgModuleChecks.forEach((c) => c.addEventListener('change', updateConfigurator));

  if (cfgCopyBtn) {
    cfgCopyBtn.addEventListener('click', async () => {
      const s = buildConfigSummary();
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
