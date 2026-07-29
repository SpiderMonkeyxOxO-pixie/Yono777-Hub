/* ═══════════════════════════════════════
   YONO777HUB — script.js (Home Page)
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

/* ── Hamburger / Mobile Nav ── */
const hamburger    = document.getElementById('hamburger');
const mobileNav    = document.getElementById('mobileNav');
const mobileOverlay = document.getElementById('mobileOverlay');
const mobileNavClose = document.getElementById('mobileNavClose');

const FOCUSABLE = 'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])';

function openNav() {
  hamburger.setAttribute('aria-expanded', 'true');
  mobileNav.classList.add('open');
  mobileNav.setAttribute('aria-hidden', 'false');
  mobileOverlay.classList.add('show');
  mobileOverlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  const first = mobileNav.querySelectorAll(FOCUSABLE)[0];
  if (first) first.focus();
}
function closeNav() {
  hamburger.setAttribute('aria-expanded', 'false');
  mobileNav.classList.remove('open');
  mobileNav.setAttribute('aria-hidden', 'true');
  mobileOverlay.classList.remove('show');
  mobileOverlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  hamburger.focus();
}

hamburger.addEventListener('click', () => {
  mobileNav.classList.contains('open') ? closeNav() : openNav();
});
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

/* ── Topbar scroll effect ── */
const topbar = document.getElementById('topbar');
window.addEventListener('scroll', () => {
  topbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── Hero image Ken Burns ── */
const heroImg = document.querySelector('.hero__img');
if (heroImg) {
  if (heroImg.complete) heroImg.classList.add('loaded');
  else heroImg.addEventListener('load', () => heroImg.classList.add('loaded'));
}

/* ── Build star rating HTML ── */
function buildStars(rating) {
  const filled = Math.round(parseFloat(rating));
  const starFull  = `<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
  const starEmpty = `<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true" class="card__star--empty"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
  let html = '<span class="card__stars">';
  for (let i = 1; i <= 5; i++) html += i <= filled ? starFull : starEmpty;
  html += '</span>';
  return html;
}

/* ── Build card (links to game detail page) ── */
function createCard(poster) {
  const slug    = toSlug(poster.name);
  const tagList = poster.tags || [];
  const rating  = computeRating(poster.name);

  const card = document.createElement('a');
  card.className = 'card';
  card.href = `/game/${slug}/`;
  card.setAttribute('title', poster.name);

  card.innerHTML = `
    <div class="card__img-wrap">
      <img
        class="card__img"
        src="${BASE}thumb/${encodeURIComponent(poster.file)}"
        alt="${poster.name} game cover art"
        title="${poster.name}"
        loading="lazy"
        decoding="async"
        width="175"
        height="233"
      />
      <div class="card__overlay" aria-hidden="true">
        <span class="card__play">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M5 3l14 9-14 9V3z"/></svg>
        </span>
      </div>
    </div>
    <div class="card__info">
      <p class="card__name">${poster.name}</p>
      <p class="card__sub">
        <span>${tagList[0] || ''}</span>
        ${tagList[1] ? `<span class="card__dot"></span><span>${tagList[1]}</span>` : ''}
      </p>
      <div class="card__rating" aria-label="Rating ${rating} out of 5">
        ${buildStars(rating)}
        <span class="card__rating-score">${rating}</span>
      </div>
    </div>
  `;
  return card;
}

/* ── Populate category rows — each film appears once, in its primary category ── */
const FEATURED_TITLE = 'Power of the Kraken';

function populateRows() {
  const shown       = new Set([FEATURED_TITLE]);
  const categoryMap = { trending: [], fantasy: [], action: [], mystery: [], sports: [], lifestyle: [] };

  ALL_POSTERS.forEach(p => {
    if (shown.has(p.name)) return;
    const primaryCat = p.categories[0];
    if (categoryMap[primaryCat] !== undefined) {
      categoryMap[primaryCat].push(p);
      shown.add(p.name);
    }
  });

  document.querySelectorAll('.card-row').forEach(row => {
    const cat   = row.dataset.category;
    const items = categoryMap[cat] || [];
    const frag  = document.createDocumentFragment();
    items.forEach((poster, idx) => {
      const card = createCard(poster);
      card.style.animationDelay = `${idx * 35}ms`;
      frag.appendChild(card);
    });
    row.appendChild(frag);
  });
}

/* ── See All toggle ── */
document.querySelectorAll('.see-all').forEach(btn => {
  btn.addEventListener('click', () => {
    const row      = btn.closest('.row-section').querySelector('.card-row');
    const expanded = row.dataset.expanded === 'true';
    row.dataset.expanded  = (!expanded).toString();
    btn.textContent       = expanded ? 'See All' : 'Show Less';
    row.style.flexWrap    = expanded ? 'nowrap' : 'wrap';
    row.style.overflowX   = expanded ? 'auto' : 'visible';
    btn.setAttribute('aria-expanded', (!expanded).toString());
  });
});

/* ── FAQ Accordion ── */
document.querySelectorAll('.faq-item__q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item   = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.faq-item__q').setAttribute('aria-expanded', 'false');
    });
    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

/* ── Init ── */
populateRows();
