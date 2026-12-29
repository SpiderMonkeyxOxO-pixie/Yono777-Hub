/* ═══════════════════════════════════════════════════════════════
   YONO777HUB — build-game-pages.js
   Generates 56 pre-rendered static HTML files at:
     game/[slug]/index.html
   Run: node build-game-pages.js
═══════════════════════════════════════════════════════════════ */

const fs   = require('fs');
const path = require('path');

/* ── Load game data by writing a temporary CommonJS wrapper ──
   composeDescription, CONTENT_RATING, and getGameFaqs are the shared,
   single-sourced, honest-content logic from data.js — this generator
   used to keep its own duplicate (fabricated) copies of this logic,
   which is exactly how the fabricated-rating bug got buried here. */
const tmpFile = path.join(__dirname, '_tmp_data_build.js');
const dataCode = fs.readFileSync(path.join(__dirname, 'game/data.js'), 'utf8');
fs.writeFileSync(tmpFile,
  dataCode + '\nmodule.exports = { ALL_POSTERS, PLATFORM_FAQS, CATEGORY_FAQS, composeDescription, CONTENT_RATING, getGameFaqs, GAME_TYPE_LABEL };'
);
const { ALL_POSTERS, PLATFORM_FAQS, CATEGORY_FAQS, composeDescription, CONTENT_RATING, getGameFaqs, GAME_TYPE_LABEL } = require(tmpFile);
fs.unlinkSync(tmpFile);

/* ── Helpers ── */
function toSlug(n) {
  return n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
function escHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
function genreLabel(cat) {
  const map = { fantasy: 'Fantasy', action: 'Action', mystery: 'Mystery', sports: 'Sports', lifestyle: 'Lifestyle', trending: 'Trending' };
  return map[cat] || (cat.charAt(0).toUpperCase() + cat.slice(1));
}
function genreHubUrl(cat) {
  if (cat === 'trending') return '/trending/';
  return `/${cat}/`;
}
function metaDesc(desc, gameName, verified) {
  const clean = desc.replace(/['"]/g, '').replace(/\s+/g, ' ').trim();
  const truncated = clean.length > 140 ? clean.slice(0, 140).replace(/\s\S*$/, '') + '…' : clean;
  const verifiedNote = verified ? 'Provider and RTP verified where published.' : 'Provider/RTP could not be independently verified.';
  return `${gameName} review — ${truncated} ${verifiedNote} 18+ real-money game.`;
}

/* ── Build FAQ static HTML ── */
function buildFaqHtml(faqs) {
  return faqs.map(f => `
    <div class="faq-item">
      <button class="faq-item__q" aria-expanded="false">
        ${escHtml(f.q)}
        <span class="faq-item__icon" aria-hidden="true">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </span>
      </button>
      <div class="faq-item__a" role="region">
        <div class="faq-item__body">${escHtml(f.a)}</div>
      </div>
    </div>`).join('\n');
}

/* ── Build static JSON-LD ──
   No Review/Rating block: we do not publish a numeric rating we did not
   earn through actual, disclosed review methodology. A fabricated
   aggregateRating here would be a structured-data policy violation on
   top of being dishonest. */
function buildSchema(poster, slug, desc, catLabel, faqs) {
  const pageUrl = `https://yono777hub.com/game/${slug}/`;
  const imgUrl  = `https://yono777hub.com/Movie%20poster/${encodeURIComponent(poster.file)}`;
  const cat     = poster.categories[0] || 'trending';

  const videoGame = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    '@id': pageUrl,
    name: poster.name,
    description: desc,
    genre: poster.tags || [],
    image: imgUrl,
    url: pageUrl,
    inLanguage: 'en-IN',
    ...(poster.verified && poster.provider && !poster.provider.startsWith('Multiple') ? { publisher: { '@type': 'Organization', name: poster.provider } } : {}),
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home',      item: 'https://yono777hub.com/' },
        { '@type': 'ListItem', position: 2, name: catLabel,    item: `https://yono777hub.com${genreHubUrl(cat)}` },
        { '@type': 'ListItem', position: 3, name: poster.name, item: pageUrl },
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return [
    `<script type="application/ld+json">\n${JSON.stringify(videoGame, null, 2)}\n</script>`,
    `<script type="application/ld+json">\n${JSON.stringify(faqSchema, null, 2)}\n</script>`,
  ].join('\n  ');
}

/* ── Build info cards static HTML ──
   No star rating: we don't publish a score we didn't earn. Card 1 shows
   what we could actually verify (or says plainly that we couldn't). */
function buildInfoCards(poster, catLabel) {
  const typeLabel = GAME_TYPE_LABEL[poster.gameType] || GAME_TYPE_LABEL.unknown;
  const factsBody = poster.verified
    ? [
        poster.provider ? `<strong>Provider:</strong> ${escHtml(poster.provider)}` : null,
        poster.rtp ? `<strong>RTP:</strong> ${escHtml(poster.rtp)}` : null,
        poster.volatility ? `<strong>Volatility:</strong> ${escHtml(poster.volatility)}` : null,
        poster.maxWin ? `<strong>Max win:</strong> ${escHtml(poster.maxWin)}` : null,
      ].filter(Boolean).join('<br />')
    : `We could not independently verify this title's exact provider or published RTP/volatility. Treat figures you see elsewhere with caution and check your casino's own game info panel.`;
  const cards = [
    {
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11H3v9h6zM21 4h-6v16h6zM15 8H9v12h6z"/></svg>`,
      title: `Game Facts — ${typeLabel}`,
      body: factsBody,
    },
    {
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
      title: CONTENT_RATING.label,
      body: `${escHtml(CONTENT_RATING.note)}`,
    },
    {
      icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
      title: `Theme: ${catLabel}`,
      body: `${escHtml(poster.name)} is part of our <strong>${escHtml(catLabel)}</strong>-themed collection — a cosmetic grouping by artwork/branding, not a gameplay difference. Browse similar games in the recommendations below.`,
    },
  ];
  return cards.map(c => `
        <div class="game-info-card">
          <div class="game-info-card__icon">${c.icon}</div>
          <h3>${c.title}</h3>
          <p>${c.body}</p>
        </div>`).join('\n');
}

/* ── Page tags HTML ── */
function buildTagsHtml(poster) {
  const tags = [...(poster.tags || []), CONTENT_RATING.label];
  return tags.map(t => `<span class="tag">${escHtml(t)}</span>`).join('');
}

/* ── Main page generator ── */
function buildGamePage(poster) {
  const slug       = toSlug(poster.name);
  const desc       = composeDescription(poster);
  const cat        = poster.categories[0] || 'trending';
  const catLabel   = genreLabel(cat);
  const hubUrl     = genreHubUrl(cat);
  const pageUrl    = `https://yono777hub.com/game/${slug}/`;
  const imgSrc     = `/Movie poster/${poster.file}`;
  const imgUrlEnc  = `https://yono777hub.com/Movie%20poster/${encodeURIComponent(poster.file)}`;
  const faqs       = getGameFaqs(poster);
  const schema     = buildSchema(poster, slug, desc, catLabel, faqs);
  const infoCards  = buildInfoCards(poster, catLabel);
  const faqHtml    = buildFaqHtml(faqs);
  const tagsHtml   = buildTagsHtml(poster);
  const descMeta   = metaDesc(desc, poster.name, poster.verified);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="icon" type="image/png" href="/Y.png" />
  <link rel="apple-touch-icon" href="/Y.png" />

  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-ZS7GS6905D"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-ZS7GS6905D');
  </script>

  <title>${escHtml(poster.name)} &mdash; Game Review | Yono777Hub</title>
  <meta name="description" content="${escHtml(descMeta)}" />
  <meta name="robots" content="index, follow" />
  <meta name="theme-color" content="#08080b" />
  <meta name="color-scheme" content="dark" />
  <meta name="age-restriction" content="18+" />
  <meta name="content-type" content="Editorial Game Review" />

  <link rel="canonical" href="${pageUrl}" />

  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Yono777Hub" />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:title" content="${escHtml(poster.name)} &mdash; Game Review | Yono777Hub" />
  <meta property="og:description" content="${escHtml(descMeta)}" />
  <meta property="og:image" content="${imgUrlEnc}" />
  <meta property="og:image:alt" content="${escHtml(poster.name)} — Game cover art on Yono777Hub" />
  <meta property="og:url" content="${pageUrl}" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escHtml(poster.name)} &mdash; Game Review | Yono777Hub" />
  <meta name="twitter:description" content="${escHtml(descMeta)}" />
  <meta name="twitter:image" content="${imgUrlEnc}" />

  <!-- Schema -->
  ${schema}

  <link rel="preload" as="font" type="font/woff2" href="/fonts/bebas-neue-400.woff2" crossorigin />
  <link rel="preload" as="font" type="font/woff2" href="/fonts/inter-variable.woff2" crossorigin />
  <link rel="stylesheet" href="/fonts/fonts.css" />
  <link rel="stylesheet" href="/style.css" />
</head>
<body data-game="${slug}">

  <a class="skip-link" href="#game-content">Skip to game content</a>

  <!-- Compliance Bar -->
  <div class="compliance-bar" id="complianceBar" role="alert">
    <div class="compliance-bar__inner">
      <svg class="compliance-bar__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
      <p class="compliance-bar__text">
        <strong>18+ Only.</strong> These are real-money casino, slot, and crash games. Yono777Hub is an independent editorial review site — we do not operate gambling, accept deposits, or process wagers ourselves.
        <a href="/content-guidelines/">Content Guidelines &rarr;</a>
      </p>
      <button class="compliance-bar__close" id="complianceClose" aria-label="Dismiss notice"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
    </div>
  </div>

  <!-- Topbar -->
  <header class="topbar" id="topbar" role="banner">
    <div class="topbar__inner">
      <a href="/homepage/" class="brand" aria-label="Yono777Hub — Home">YONO<span class="num">777</span>HUB</a>
      <nav class="topbar__nav" role="navigation" aria-label="Primary navigation">
        <a href="/trending/">Trending</a>
        <a href="/fantasy/">Fantasy</a>
        <a href="/action/">Action</a>
        <a href="/mystery/">Mystery</a>
        <a href="/sports/">Sports</a>
        <a href="/lifestyle/">Lifestyle</a>
        <a href="/faq/">FAQ</a>
        <a href="/contact/">Contact</a>
      </nav>
      <div class="topbar__actions">
        <button class="hamburger" id="hamburger" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobileNav">
          <span></span><span></span><span></span>
        </button>
        <a href="/yono777_SCHFQRY8DAS.apk" download="yono777_SCHFQRY8DAS.apk" class="btn btn--outline"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Download App</a>
      </div>
    </div>
  </header>

  <div class="mobile-overlay" id="mobileOverlay" aria-hidden="true"></div>
  <nav class="mobile-nav" id="mobileNav" role="navigation" aria-label="Mobile navigation" aria-hidden="true">
    <div class="mobile-nav__head">
      <a href="/homepage/" class="brand brand--sm">YONO<span class="num">777</span>HUB</a>
      <button class="mobile-nav__close" id="mobileNavClose" aria-label="Close navigation">&times;</button>
    </div>
    <ul class="mobile-nav__links">
      <li><a href="/homepage/">Home</a></li>
      <li><a href="/trending/">Trending</a></li>
      <li><a href="/fantasy/">Fantasy</a></li>
      <li><a href="/action/">Action &amp; Adventure</a></li>
      <li><a href="/mystery/">Mystery &amp; Horror</a></li>
      <li><a href="/sports/">Sports &amp; Drama</a></li>
      <li><a href="/lifestyle/">Music &amp; Lifestyle</a></li>
      <li class="sep"></li>
      <li><a href="/faq/">FAQ</a></li>
      <li><a href="/contact/">Contact Us</a></li>
      <li><a href="/content-guidelines/">Content Guidelines</a></li>
    </ul>
    <div class="mobile-nav__foot">
      <a href="/yono777_SCHFQRY8DAS.apk" download="yono777_SCHFQRY8DAS.apk" class="btn btn--primary" style="width:100%;justify-content:center;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Download App</a>
      <p class="mobile-nav__disclaimer">Editorial Review Platform &bull; 56+ Real-Money Games Covered &bull; 18+</p>
    </div>
  </nav>

  <!-- Game Hero (static content for SEO + JS enrichment) -->
  <section class="game-hero" id="game-hero" role="region" aria-labelledby="game-title">
    <div class="game-hero__backdrop">
      <img src="${escHtml(imgSrc)}" alt="${escHtml(poster.name)} — Game cover art" id="heroImg" class="game-hero__img" width="1920" height="1080" fetchpriority="high" />
      <div class="game-hero__gradient"></div>
    </div>
    <div class="game-hero__content">
      <nav class="breadcrumb" aria-label="Breadcrumb" id="breadcrumbNav">
        <a href="/homepage/">Home</a>
        <span class="breadcrumb__sep" aria-hidden="true">/</span>
        <a href="${hubUrl}" id="breadcrumbCat">${escHtml(catLabel)}</a>
        <span class="breadcrumb__sep" aria-hidden="true">/</span>
        <span id="breadcrumbGame" aria-current="page">${escHtml(poster.name)}</span>
      </nav>
      <div class="game-hero__category" id="heroCategory">${escHtml(catLabel)} Game</div>
      <h1 class="game-hero__title" id="game-title">${escHtml(poster.name)}</h1>
      <div class="game-hero__tags" id="heroTags">${tagsHtml}</div>
      <p class="game-hero__desc" id="heroDesc">${escHtml(desc)}</p>
      <div class="game-hero__cta">
        <a href="#about-game" class="btn btn--gold" id="watchBtn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          Game Facts
        </a>
        <a href="/responsible-play/" class="btn btn--secondary">Responsible Gaming</a>
        <a href="/homepage/" class="btn btn--ghost" aria-label="Back to all games">&#8592; All Games</a>
      </div>
      <p class="game-hero__disclaimer">18+ &bull; Real-Money Gambling &bull; Independent Editorial Review</p>
    </div>
  </section>

  <main id="game-content">

    <section class="game-section" id="about-game" role="region" aria-labelledby="info-heading">
      <div class="section-label">Game Information</div>
      <h2 class="section-heading" id="info-heading">About This <span>Game</span></h2>
      <div class="game-info-grid" id="gameInfoGrid">${infoCards}
      </div>
    </section>

    <section class="recommendations" id="recommendations" role="region" aria-labelledby="rec-heading">
      <div class="row-section__header" style="padding:0 2rem;margin-bottom:1rem;">
        <h2 class="row-section__title" id="rec-heading"><span class="row-section__accent">You Might</span> Also Like</h2>
        <a href="${hubUrl}" class="see-all" style="text-decoration:none;">Browse ${escHtml(catLabel)} &rarr;</a>
      </div>
      <div class="card-row" id="recRow"></div>
    </section>

    <section class="game-faq" id="game-faq" role="region" aria-labelledby="faq-heading">
      <div class="section-label">Questions</div>
      <h2 class="section-heading" id="faq-heading">Frequently <span>Asked</span></h2>
      <div class="faq-list" id="faqList">${faqHtml}
      </div>
    </section>

  </main>

  <footer class="footer" role="contentinfo" aria-label="Site footer">
    <div class="footer__inner">
      <div class="footer__brand-col">
        <a href="/homepage/" class="brand brand--sm">YONO<span class="num">777</span>HUB</a>
        <p class="footer__brand-desc">An independent editorial review platform covering 56+ real-money casino, slot, and crash games, grouped into Fantasy, Action, Sports, Mystery, and Lifestyle themed collections.</p>
        <span class="footer__badge-18">18+ &bull; Real-Money Games</span>
      </div>
      <div class="footer__col">
        <h3>Platform</h3>
        <ul>
          <li><a href="/homepage/">Home</a></li>
          <li><a href="/faq/">FAQ</a></li>
          <li><a href="/contact/">Contact Us</a></li>
          <li><a href="/responsible-play/">Responsible Gaming</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <h3>Browse Games</h3>
        <ul>
          <li><a href="/trending/">Trending</a></li>
          <li><a href="/fantasy/">Fantasy</a></li>
          <li><a href="/action/">Action</a></li>
          <li><a href="/mystery/">Mystery</a></li>
          <li><a href="/sports/">Sports</a></li>
          <li><a href="/lifestyle/">Lifestyle</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <h3>Legal</h3>
        <ul>
          <li><a href="/privacy-policy/">Privacy Policy</a></li>
          <li><a href="/terms/">Terms of Use</a></li>
          <li><a href="/cookie-policy/">Cookie Policy</a></li>
          <li><a href="/sitemap.xml" rel="nofollow">Sitemap</a></li>
        </ul>
      </div>
    </div>
    <div class="footer__bottom">
      <p class="footer__copy">
        <small>&copy; <time datetime="2026">2026</time> Yono777Hub. All reviews are independent editorial opinion, not paid placements. These are real-money games — 18+ only, play responsibly.</small>
      </p>
      <nav class="footer__legal-links" aria-label="Legal links">
        <a href="/privacy-policy/">Privacy</a>
        <a href="/terms/">Terms</a>
        <a href="/responsible-play/">Responsible Gaming</a>
        <a href="/contact/">Contact</a>
      </nav>
    </div>
  </footer>

  <script src="/game/data.js"></script>
  <script src="/game/game.js"></script>

  <div class="cookie-banner" id="cookieBanner" role="dialog" aria-label="Cookie notice" aria-describedby="cookieBannerText">
    <div class="cookie-banner__inner">
      <p class="cookie-banner__text" id="cookieBannerText">We use browser storage to run this site and Google Analytics cookies to measure visits. We do not use advertising cookies. See our <a href="/cookie-policy/">Cookie Policy</a> and <a href="/privacy-policy/">Privacy Policy</a>.</p>
      <div class="cookie-banner__actions">
        <a href="/cookie-policy/" class="btn btn--secondary" style="font-size:0.82rem;padding:0.5rem 1rem;">Cookie Policy</a>
        <button id="cookieAccept" class="btn btn--primary" style="font-size:0.82rem;padding:0.5rem 1.2rem;">OK, Got It</button>
      </div>
    </div>
  </div>
  <script>(function(){if(!localStorage.getItem('cookieConsent')){var b=document.getElementById('cookieBanner');setTimeout(function(){b.classList.add('visible');},800);document.getElementById('cookieAccept').addEventListener('click',function(){localStorage.setItem('cookieConsent','accepted');b.classList.remove('visible');});}})();</script>
</body>
</html>`;
}

/* ── Run ── */
let created = 0;
let skipped = 0;

for (const poster of ALL_POSTERS) {
  const slug    = toSlug(poster.name);
  const dir     = path.join(__dirname, 'game', slug);
  const outFile = path.join(dir, 'index.html');

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const html = buildGamePage(poster);
  fs.writeFileSync(outFile, html, 'utf8');
  created++;
  console.log(`  ✓  /game/${slug}/`);
}

console.log(`\nDone. Created ${created} static game pages.`);

