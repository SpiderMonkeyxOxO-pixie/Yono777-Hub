/* ═══════════════════════════════════════
   YONO777HUB — game.js (Game Detail Page)
═══════════════════════════════════════ */

/* ── Compliance Bar ── */
(function () {
  const bar   = document.getElementById('complianceBar');
  const close = document.getElementById('complianceClose');
  if (!bar) return;
  if (sessionStorage.getItem('barDismissed')) {
    bar.classList.add('hidden');
    document.body.classList.add('bar-dismissed');
  }
  close.addEventListener('click', () => {
    bar.classList.add('hidden');
    document.body.classList.add('bar-dismissed');
    sessionStorage.setItem('barDismissed', '1');
  });
})();

/* ── Hamburger ── */
const hamburger     = document.getElementById('hamburger');
const mobileNav     = document.getElementById('mobileNav');
const mobileOverlay = document.getElementById('mobileOverlay');
const mobileNavClose = document.getElementById('mobileNavClose');

const FOCUSABLE = 'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])';

function openNav() {
  hamburger.setAttribute('aria-expanded', 'true');
  mobileNav.classList.add('open');
  mobileNav.setAttribute('aria-hidden', 'false');
  mobileOverlay.classList.add('show');
  document.body.style.overflow = 'hidden';
  const first = mobileNav.querySelectorAll(FOCUSABLE)[0];
  if (first) first.focus();
}
function closeNav() {
  hamburger.setAttribute('aria-expanded', 'false');
  mobileNav.classList.remove('open');
  mobileNav.setAttribute('aria-hidden', 'true');
  mobileOverlay.classList.remove('show');
  document.body.style.overflow = '';
  hamburger.focus();
}
hamburger.addEventListener('click', () => mobileNav.classList.contains('open') ? closeNav() : openNav());
mobileNavClose.addEventListener('click', closeNav);
mobileOverlay.addEventListener('click', closeNav);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeNav(); return; }
  if (e.key === 'Tab' && mobileNav.classList.contains('open')) {
    const focusable = Array.from(mobileNav.querySelectorAll(FOCUSABLE));
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* ── Topbar scroll ── */
const topbar = document.getElementById('topbar');
window.addEventListener('scroll', () => topbar.classList.toggle('scrolled', window.scrollY > 60), { passive: true });

/* ── Parse slug from URL — supports /game?id=X and /game/[slug]/ ── */
const params   = new URLSearchParams(window.location.search);
const pathPart = window.location.pathname.split('/').filter(Boolean).pop();
const slug     = params.get('id') ||
                 document.body.dataset.game ||
                 (pathPart !== 'game' ? pathPart : '') ||
                 '';
const poster   = getPosterBySlug(slug);

/* ── 404 fallback ── */
if (!poster) {
  document.title = 'Game Not Found | Yono777Hub';
  document.getElementById('game-title').textContent = 'Game Not Found';
  document.getElementById('heroDesc').textContent = 'We could not find the game you are looking for. Please browse our full collection.';
  document.getElementById('heroImg').alt = 'Game not found';
  document.getElementById('heroCategory').textContent = '';
  const cta = document.querySelector('.game-hero__cta');
  if (cta) cta.innerHTML = '<a href="/homepage/" class="btn btn--primary">&#8592; Browse All Games</a>';
} else {
  renderGame(poster);
}

/* ── Render game page ── */
function renderGame(p) {
  const desc    = composeDescription(p);
  const tagList = p.tags || [];
  const cat     = p.categories[0] || 'trending';
  const catLabel = cat.charAt(0).toUpperCase() + cat.slice(1);
  const imgSrc  = `${BASE}${encodeURIComponent(p.file)}`;
  const pageUrl = `https://yono777hub.com/game/${slug}/`;

  /* ─ Document meta ─ */
  document.title = `${p.name} — Game Review | Yono777Hub`;
  setMeta('description',        `${p.name} review on Yono777Hub. ${desc.slice(0, 130)}... ${CONTENT_RATING.label}.`);
  setOg('og:title',             `${p.name} — Game Review | Yono777Hub`);
  setOg('og:description',       `Read our review of ${p.name} on Yono777Hub. ${desc.slice(0, 120)}...`);
  setOg('og:image',             `https://yono777hub.com/Movie%20poster/${encodeURIComponent(p.file)}`);
  setMeta('twitter:title',      `${p.name} — Game Review | Yono777Hub`);
  setMeta('twitter:description',`${p.name} reviewed on Yono777Hub — ${catLabel}-themed. ${CONTENT_RATING.label}.`);
  document.getElementById('canonicalLink').href = pageUrl;

  /* ─ JSON-LD: VideoGame schema ─
     No Review/Rating block: we do not publish a numeric rating we did
     not earn through disclosed review methodology. */
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    '@id': pageUrl,
    name: p.name,
    description: desc,
    genre: tagList,
    image: `https://yono777hub.com/Movie%20poster/${encodeURIComponent(p.file)}`,
    url: pageUrl,
    inLanguage: 'en-IN',
    ...(p.verified && p.provider && !p.provider.startsWith('Multiple') ? { publisher: { '@type': 'Organization', name: p.provider } } : {}),
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home',   item: 'https://yono777hub.com/' },
        { '@type': 'ListItem', position: 2, name: catLabel, item: `https://yono777hub.com${genreHubUrl(cat)}` },
        { '@type': 'ListItem', position: 3, name: p.name,   item: pageUrl },
      ],
    },
  };
  document.getElementById('gameLd').textContent = JSON.stringify(ld);

  /* ─ Hero ─ */
  const heroImg = document.getElementById('heroImg');
  heroImg.src = imgSrc;
  heroImg.alt = `${p.name} — Game cover art`;

  document.getElementById('heroCategory').textContent = `${catLabel} Game`;
  document.getElementById('game-title').textContent = p.name;
  document.getElementById('heroDesc').textContent = desc;

  const heroTags = document.getElementById('heroTags');
  tagList.forEach(t => {
    const span = document.createElement('span');
    span.className = 'tag';
    span.textContent = t;
    heroTags.appendChild(span);
  });
  const ratingTag = document.createElement('span');
  ratingTag.className = 'tag';
  ratingTag.textContent = CONTENT_RATING.label;
  heroTags.appendChild(ratingTag);

  /* ─ Breadcrumb ─ */
  document.getElementById('breadcrumbCat').textContent  = catLabel;
  document.getElementById('breadcrumbGame').textContent = p.name;

  /* ─ Info cards (game review metadata) ─
     No star rating: we don't publish a score we didn't earn. */
  const typeLabel = GAME_TYPE_LABEL[p.gameType] || GAME_TYPE_LABEL.unknown;
  const factsBody = p.verified
    ? [
        p.provider ? `<strong>Provider:</strong> ${escHtml(p.provider)}` : null,
        p.rtp ? `<strong>RTP:</strong> ${escHtml(p.rtp)}` : null,
        p.volatility ? `<strong>Volatility:</strong> ${escHtml(p.volatility)}` : null,
        p.maxWin ? `<strong>Max win:</strong> ${escHtml(p.maxWin)}` : null,
      ].filter(Boolean).join('<br />')
    : `We could not independently verify this title's exact provider or published RTP/volatility. Treat figures you see elsewhere with caution and check your casino's own game info panel.`;
  const infoCards = [
    {
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11H3v9h6zM21 4h-6v16h6zM15 8H9v12h6z"/></svg>',
      title: `Game Facts — ${typeLabel}`,
      body: factsBody,
    },
    {
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
      title: CONTENT_RATING.label,
      body: CONTENT_RATING.note,
    },
    {
      icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
      title: `Theme: ${catLabel}`,
      body: `${escHtml(p.name)} is part of our <strong>${catLabel}</strong>-themed collection — a cosmetic grouping by artwork/branding, not a gameplay difference. Browse similar games in the recommendations below.`,
    },
  ];

  const grid = document.getElementById('gameInfoGrid');
  infoCards.forEach(c => {
    const el = document.createElement('div');
    el.className = 'game-info-card';
    el.innerHTML = `
      <div class="game-info-card__icon">${c.icon}</div>
      <h3>${c.title}</h3>
      <p>${c.body}</p>
    `;
    grid.appendChild(el);
  });

  /* ─ Recommendations ─ */
  const recs  = getRecommendations(p, 8);
  const recRow = document.getElementById('recRow');
  recs.forEach(rec => {
    const a = document.createElement('a');
    a.className = 'card';
    a.href = `/game/${toSlug(rec.name)}/`;
    a.setAttribute('title', rec.name);
    const tl = rec.tags || [];
    a.innerHTML = `
      <div class="card__img-wrap">
        <img class="card__img" src="${BASE}thumb/${encodeURIComponent(rec.file)}" alt="${rec.name}" title="${rec.name}" loading="lazy" decoding="async" width="175" height="233" />
        <div class="card__overlay" aria-hidden="true">
          <span class="card__play">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M5 3l14 9-14 9V3z"/></svg>
          </span>
        </div>
      </div>
      <div class="card__info">
        <p class="card__name">${rec.name}</p>
        <p class="card__sub">
          <span>${tl[0] || ''}</span>
          ${tl[1] ? `<span class="card__dot"></span><span>${tl[1]}</span>` : ''}
        </p>
      </div>
    `;
    recRow.appendChild(a);
  });

  /* ─ FAQ Accordion ─ */
  const faqs    = getGameFaqs(p);
  const faqList = document.getElementById('faqList');

  /* Also build FAQ JSON-LD and inject */
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  const faqScript = document.createElement('script');
  faqScript.type = 'application/ld+json';
  faqScript.textContent = JSON.stringify(faqLd);
  document.head.appendChild(faqScript);

  faqs.forEach(f => {
    const item = document.createElement('div');
    item.className = 'faq-item';
    item.innerHTML = `
      <button class="faq-item__q" aria-expanded="false">
        ${escHtml(f.q)}
        <span class="faq-item__icon" aria-hidden="true">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </span>
      </button>
      <div class="faq-item__a" role="region">
        <div class="faq-item__body">${escHtml(f.a)}</div>
      </div>
    `;
    const btn = item.querySelector('.faq-item__q');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqList.querySelectorAll('.faq-item.open').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-item__q').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
    faqList.appendChild(item);
  });
}

/* ── Helpers ── */
function genreHubUrl(cat) {
  return cat === 'trending' ? '/trending/' : `/${cat}/`;
}
function setMeta(name, content) {
  let el = document.querySelector(`meta[name="${name}"]`);
  if (!el) { el = document.createElement('meta'); el.name = name; document.head.appendChild(el); }
  el.content = content;
}
function setOg(prop, content) {
  let el = document.querySelector(`meta[property="${prop}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute('property', prop); document.head.appendChild(el); }
  el.content = content;
}
function escHtml(str) {
  return str
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
