/**
 * Aura Craft — Shared UI Chrome, Spirograph Renderer, Portfolio Cards, Search & Theater Modal
 */

(function () {
  const DATA = window.AURA_DATA;
  const pageId = document.body.dataset.page || 'home';

  function el(tag, attrs = {}, html = '') {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (v !== undefined && v !== null) node.setAttribute(k, v);
    });
    if (html) node.innerHTML = html;
    return node;
  }

  /* 1. Render exact 86-ellipse Golden Spirograph SVG (identical to original Hero) */
  function buildSpirographSVG() {
    const count = 86;
    const step = 360 / count;
    let ellipses = '';
    for (let i = 0; i < count; i++) {
      const deg = i * step;
      const rad = (deg * Math.PI) / 180;
      const cx = 300 + 62 * Math.cos(rad);
      const rx = 182 + 33 * Math.sin(rad);
      ellipses += `<ellipse cx="${cx.toFixed(4)}" cy="300" rx="${rx.toFixed(4)}" ry="90" transform="rotate(${deg.toFixed(4)} 300 300)"/>`;
    }
    return `
      <svg viewBox="0 0 600 600" aria-hidden="true">
        <defs>
          <linearGradient id="auraGoldGrad" x2="1" y2="1">
            <stop stop-color="#8c5017"/>
            <stop offset=".28" stop-color="#ffdd8b"/>
            <stop offset=".55" stop-color="#ad641b"/>
            <stop offset=".85" stop-color="#fff4d6"/>
            <stop offset="1" stop-color="#df922c"/>
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#auraGoldGrad)" stroke-width="1.6">
          ${ellipses}
        </g>
      </svg>
    `;
  }

  function mountSpirographs() {
    const targets = document.querySelectorAll('[data-spirograph]');
    if (!targets.length) return;
    const svg = buildSpirographSVG();
    targets.forEach((node) => {
      node.innerHTML = svg;
    });
  }

  /* 2. Render Sticky Navbar & Mobile Fullscreen Drawer */
  function mountNavbar() {
    const navLinksHTML = DATA.nav
      .map(
        (item) =>
          `<a class="nav-link ${item.id === pageId ? 'is-active' : ''}" href="${item.href}">${item.label}</a>`
      )
      .join('');

    const nav = el('header', { class: 'site-nav', id: 'siteNav' }, `
      <a class="nav-brand" href="index.html">
        <span class="nav-brand-star" aria-hidden="true">✳</span>
        <span>${DATA.brand}</span>
      </a>
      <nav class="nav-links" aria-label="Primary Navigation">
        ${navLinksHTML}
      </nav>
      <div class="nav-actions">
        <button class="icon-btn" id="openSearchBtn" type="button" aria-label="Search portfolio">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <span class="search-kbd">⌘K</span>
        </button>
        <button class="icon-btn nav-menu-toggle" id="openDrawerBtn" type="button" aria-label="Open menu">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <line x1="4" y1="7" x2="20" y2="7"></line>
            <line x1="4" y1="12" x2="20" y2="12"></line>
            <line x1="4" y1="17" x2="20" y2="17"></line>
          </svg>
        </button>
      </div>
    `);

    const drawerLinksHTML = DATA.nav
      .map(
        (item) => `
        <a class="mobile-drawer-link ${item.id === pageId ? 'is-active' : ''}" href="${item.href}">
          <strong>${item.label}</strong>
          <span>${item.num}</span>
        </a>`
      )
      .join('');

    const drawer = el('div', { class: 'mobile-drawer', id: 'mobileDrawer', 'aria-hidden': 'true' }, `
      <div class="mobile-drawer-top">
        <a class="nav-brand" href="index.html">
          <span class="nav-brand-star" aria-hidden="true">✳</span>
          <span>${DATA.brand}</span>
        </a>
        <button class="modal-close" id="closeDrawerBtn" type="button" aria-label="Close menu">✕</button>
      </div>
      <nav class="mobile-drawer-links" aria-label="Mobile Navigation">
        ${drawerLinksHTML}
      </nav>
      <div class="mobile-drawer-meta">
        <span>CREATIVE STUDIO</span>
        <span>INDIA / 2026</span>
      </div>
    `);

    document.body.prepend(drawer);
    document.body.prepend(nav);

    window.addEventListener('scroll', () => {
      nav.classList.toggle('is-scrolled', window.scrollY > 24);
    }, { passive: true });

    const openDrawer = () => {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };
    const closeDrawer = () => {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    document.getElementById('openDrawerBtn').addEventListener('click', openDrawer);
    document.getElementById('closeDrawerBtn').addEventListener('click', closeDrawer);
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeDrawer));
  }

  /* 3. Render Shared Luxury Footer */
  function mountFooter() {
    const footerNav = DATA.nav
      .map((item) => `<a href="${item.href}">${item.label}</a>`)
      .join('');

    const footer = el('footer', { class: 'site-footer' }, `
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="footer-brand-name"><span>✳</span> Aura Craft</div>
          <p class="footer-tagline">Creative Studio crafting Campaign Reels, Digital Ads, Graphic Design, Political Storytelling &amp; Hindi Editorial Content.</p>
        </div>
        <nav class="footer-nav" aria-label="Footer Navigation">
          ${footerNav}
        </nav>
      </div>
      <div class="footer-bottom">
        <span>Aura Craft · Creative Studio · India 2026</span>
        <a href="#top" onclick="window.scrollTo({top:0,behavior:'smooth'});return false;">Back to Top ↑</a>
      </div>
    `);
    document.body.append(footer);
  }

  /* 4. Render Portfolio Grids */
  function createWorkCard(item, kind) {
    const card = el('article', {
      class: `work-card reveal ${item.wide ? 'work-card--wide' : ''}`
    });

    const aspectClass = kind === 'image'
      ? 'work-frame--natural'
      : `work-frame--${item.aspect || 'portrait'}`;
    let mediaHTML = '';
    let primaryActionLabel = 'Theater Mode';

    if (kind === 'image') {
      mediaHTML = `<img src="${item.imgSrc}" alt="${item.title}" loading="lazy" data-fb="${item.fallbackSrc || ''}" onerror="if(this.dataset.fb){this.src=this.dataset.fb;this.dataset.fb='';}">`;
      primaryActionLabel = 'Inspect Fullscreen';
    } else {
      mediaHTML = `<iframe src="${item.previewUrl}" title="${item.title}" loading="lazy" allow="autoplay; fullscreen"></iframe>`;
      primaryActionLabel = kind === 'doc' ? 'Read Fullscreen' : 'Theater Mode';
    }

    const externalLink = item.openUrl
      ? `<a class="action-link" href="${item.openUrl}" target="_blank" rel="noopener noreferrer">Open External ↗</a>`
      : `<span class="action-link">HD Local Asset</span>`;

    card.innerHTML = `
      <div class="work-frame ${aspectClass}">
        ${mediaHTML}
      </div>
      <div class="work-body">
        <div class="work-index-row">
          <span class="work-index">— ${item.index} —</span>
          <span class="work-tag">${item.tag}</span>
        </div>
        <h3 class="work-title ${item.hindi ? 'work-caption--hindi' : ''}">${item.title}</h3>
        <p class="work-caption ${item.hindi ? 'work-caption--hindi' : ''}">${item.subtitle}</p>
        <div class="work-actions">
          <button class="action-pill" type="button" data-open-theater>
            ${primaryActionLabel} ⤢
          </button>
          ${externalLink}
        </div>
      </div>
    `;

    card.querySelector('[data-open-theater]').addEventListener('click', () => {
      openTheater({
        title: `${item.index} — ${item.title}`,
        kind,
        src: kind === 'image' ? item.imgSrc : item.previewUrl,
        fallbackSrc: item.fallbackSrc || '',
        openUrl: item.openUrl || item.imgSrc
      });
    });

    if (kind === 'image') {
      card.querySelector('.work-frame').style.cursor = 'zoom-in';
      card.querySelector('.work-frame').addEventListener('click', () => {
        openTheater({
          title: `${item.index} — ${item.title}`,
          kind: 'image',
          src: item.imgSrc,
          fallbackSrc: item.fallbackSrc || '',
          openUrl: item.openUrl || item.imgSrc
        });
      });
    }

    return card;
  }

  function mountGrids() {
    const discContainer = document.querySelector('[data-disciplines-grid]');
    if (discContainer) {
      DATA.disciplines.forEach((d) => {
        const card = el('a', {
          class: `discipline-card reveal ${d.wide ? 'discipline-card--wide' : ''}`,
          href: d.href
        }, `
          <div class="discipline-top">
            <span>${d.num} / 05</span>
            <span>${d.count}</span>
          </div>
          <div>
            <h3 class="discipline-title">${d.title}</h3>
            <p class="discipline-copy">${d.desc}</p>
          </div>
          <span class="discipline-arrow">Explore Work →</span>
        `);
        discContainer.append(card);
      });
    }

    const mountCategory = (selector, items, kind) => {
      const container = document.querySelector(selector);
      if (!container || !items) return;
      items.forEach((item) => container.append(createWorkCard(item, kind)));
    };

    mountCategory('[data-grid="reels"]', DATA.reels, 'video');
    mountCategory('[data-grid="ads"]', DATA.ads, 'video');
    mountCategory('[data-grid="graphics"]', DATA.graphics, 'image');
    mountCategory('[data-grid="political"]', DATA.political, 'video');
    mountCategory('[data-grid="docs"]', DATA.docs, 'doc');
    mountCategory('[data-grid="home-graphics"]', DATA.graphics.slice(0, 3), 'image');
  }

  /* 5. Theater Lightbox Modal & Global Search Modal */
  let theaterModal;
  let searchModal;

  function mountModals() {
    theaterModal = el('div', { class: 'modal-backdrop', id: 'theaterModal', 'aria-hidden': 'true' }, `
      <div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="theaterTitle">
        <div class="modal-head">
          <h2 class="modal-title" id="theaterTitle">Preview</h2>
          <div style="display:flex;align-items:center;gap:10px;">
            <a class="action-pill" id="theaterExtLink" href="#" target="_blank" rel="noopener noreferrer">Open Original ↗</a>
            <button class="modal-close" id="closeTheaterBtn" type="button" aria-label="Close preview">✕</button>
          </div>
        </div>
        <div class="modal-body">
          <div class="theater-stage" id="theaterStage"></div>
        </div>
      </div>
    `);

    searchModal = el('div', { class: 'modal-backdrop', id: 'searchModal', 'aria-hidden': 'true' }, `
      <div class="modal-panel" style="max-width:720px;" role="dialog" aria-modal="true" aria-label="Search portfolio">
        <div class="modal-head">
          <h2 class="modal-title">Search Aura Craft Portfolio</h2>
          <button class="modal-close" id="closeSearchBtn" type="button" aria-label="Close search">✕</button>
        </div>
        <div class="modal-body">
          <div class="search-input-wrap">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffd28b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input class="search-input" id="portfolioSearchInput" type="search" placeholder="Search reels, ads, graphics, political campaigns, Hindi scripts...">
          </div>
          <div class="search-results" id="portfolioSearchResults"></div>
        </div>
      </div>
    `);

    document.body.append(theaterModal, searchModal);

    const closeTheater = () => {
      theaterModal.classList.remove('is-open');
      theaterModal.setAttribute('aria-hidden', 'true');
      document.getElementById('theaterStage').innerHTML = '';
      document.body.style.overflow = '';
    };

    const closeSearch = () => {
      searchModal.classList.remove('is-open');
      searchModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    document.getElementById('closeTheaterBtn').addEventListener('click', closeTheater);
    theaterModal.addEventListener('click', (e) => {
      if (e.target === theaterModal) closeTheater();
    });

    document.getElementById('openSearchBtn').addEventListener('click', openSearch);
    document.getElementById('closeSearchBtn').addEventListener('click', closeSearch);
    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) closeSearch();
    });

    const input = document.getElementById('portfolioSearchInput');
    input.addEventListener('input', () => renderSearchResults(input.value));

    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
      }
      if (e.key === 'Escape') {
        closeTheater();
        closeSearch();
      }
    });
  }

  function openTheater({ title, kind, src, fallbackSrc, openUrl }) {
    document.getElementById('theaterTitle').textContent = title;
    const ext = document.getElementById('theaterExtLink');
    ext.href = openUrl || src;
    const stage = document.getElementById('theaterStage');

    if (kind === 'image') {
      stage.innerHTML = `<img src="${src}" alt="${title}">`;
      const img = stage.querySelector('img');
      if (fallbackSrc) {
        img.addEventListener('error', () => {
          img.src = fallbackSrc;
          ext.href = fallbackSrc;
        }, { once: true });
      }
    } else {
      stage.innerHTML = `<iframe src="${src}" title="${title}" allow="autoplay; fullscreen"></iframe>`;
    }

    theaterModal.classList.add('is-open');
    theaterModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function getAllCatalogItems() {
    return [
      ...DATA.reels.map((x) => ({ ...x, category: 'Reels', kind: 'video' })),
      ...DATA.ads.map((x) => ({ ...x, category: 'Ads', kind: 'video' })),
      ...DATA.graphics.map((x) => ({ ...x, category: 'Graphics', kind: 'image' })),
      ...DATA.political.map((x) => ({ ...x, category: 'Political Content', kind: 'video' })),
      ...DATA.docs.map((x) => ({ ...x, category: 'Hindi Docs', kind: 'doc' }))
    ];
  }

  function renderSearchResults(query) {
    const q = (query || '').trim().toLowerCase();
    const list = getAllCatalogItems().filter((item) => {
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q)
      );
    });

    const box = document.getElementById('portfolioSearchResults');
    if (!list.length) {
      box.innerHTML = `<p style="color:var(--muted);padding:12px 4px;">No matching portfolio items found for "${query}".</p>`;
      return;
    }

    box.innerHTML = '';
    list.forEach((item) => {
      const btn = el('button', { class: 'search-item', type: 'button' }, `
        <div>
          <div class="search-item-meta">${item.category} · ${item.index}</div>
          <div class="search-item-title">${item.title}</div>
          <div style="font-size:0.82rem;color:var(--muted);margin-top:2px;">${item.subtitle}</div>
        </div>
        <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--gold);">Open ↗</span>
      `);
      btn.addEventListener('click', () => {
        searchModal.classList.remove('is-open');
        searchModal.setAttribute('aria-hidden', 'true');
        openTheater({
          title: `${item.category} ${item.index} — ${item.title}`,
          kind: item.kind,
          src: item.kind === 'image' ? item.imgSrc : item.previewUrl,
          fallbackSrc: item.fallbackSrc || '',
          openUrl: item.openUrl || item.imgSrc
        });
      });
      box.append(btn);
    });
  }

  function openSearch() {
    searchModal.classList.add('is-open');
    searchModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const input = document.getElementById('portfolioSearchInput');
    renderSearchResults(input.value);
    setTimeout(() => input.focus(), 60);
  }

  /* 6. Scroll Reveal Observer */
  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    const revealVisibleNow = () => {
      items.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.top < window.innerHeight + 300) {
          node.classList.add('is-visible');
        }
      });
    };
    revealVisibleNow();
    if (!('IntersectionObserver' in window)) {
      items.forEach((node) => node.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '300px 0px 300px 0px' }
    );
    items.forEach((node) => io.observe(node));
    window.addEventListener('scroll', revealVisibleNow, { passive: true });
  }

  /* Boot */
  mountNavbar();
  mountSpirographs();
  mountGrids();
  mountModals();
  mountFooter();
  initReveal();
})();
