/* ═══════════════════════════════════════════════════════════════
   YONO777HUB — build-genre-pages.js
   Generates 5 genre hub pages:
     fantasy/index.html, action/index.html, mystery/index.html
     sports/index.html, lifestyle/index.html
   Run: node build-genre-pages.js
═══════════════════════════════════════════════════════════════ */

const fs   = require('fs');
const path = require('path');

/* ── Load game data ── */
const tmpFile = path.join(__dirname, '_tmp_data_build2.js');
const dataCode = fs.readFileSync(path.join(__dirname, 'game/data.js'), 'utf8');
fs.writeFileSync(tmpFile,
  dataCode + '\nmodule.exports = { ALL_POSTERS, composeDescription };'
);
const { ALL_POSTERS, composeDescription } = require(tmpFile);
fs.unlinkSync(tmpFile);

function toSlug(n) {
  return n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
function escHtml(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

/* ── Genre definitions ──
   These are thematic groupings of real-money slot/crash/table games by
   artwork and branding, not fictional literary genres. Rewritten to
   stop implying narrative content, PEGI classification, or "editorial
   scores" that were never real. */
const GENRES = [
  {
    slug: 'fantasy',
    label: 'Fantasy',
    title: 'Fantasy-Themed Slot &amp; Casino Game Reviews | Yono777Hub',
    description: 'Fantasy and mythology-themed real-money slots reviewed by Yono777Hub — Greek, Norse, Egyptian, Javanese and other traditions used as slot artwork. Provider, RTP, and volatility where we could verify them.',
    intro: `This collection groups real-money slot games that use fantasy and mythology imagery — Greek, Norse, Egyptian, Javanese, Chinese, and other traditions — as their visual theme. The theme is cosmetic: it describes the artwork and branding on top of standard slot mechanics (reels, paylines, RTP), not a story.

For each title, we try to confirm the real game studio, published RTP, volatility, and core mechanic through independent research. Where we could verify a specific match to a real published game, we say so and cite what we found. Where we could not, we say that plainly instead of guessing.

These are real-money gambling products. Figures shown (RTP, volatility, max win) come from third-party aggregators rather than operators directly, and individual casinos can configure different RTPs for the same game — always check your casino's own in-game information panel before playing.`,
    schemaDescription: 'Reviews of fantasy and mythology-themed real-money slot games on Yono777Hub, with provider, RTP, and volatility information where independently verified.',
  },
  {
    slug: 'action',
    label: 'Action',
    title: 'Action-Themed Slot &amp; Crash Game Reviews | Yono777Hub',
    description: 'Action and combat-themed real-money slots and crash games reviewed by Yono777Hub — provider, RTP, and volatility where we could verify them.',
    intro: `This collection groups real-money slot and crash games that use action and combat imagery as their visual theme. As with our other collections, the theme is artwork and branding on top of standard gambling mechanics — not a narrative video game.

We research each title's real provider and published RTP/volatility where that information exists publicly, and mark clearly which titles we could not confirm rather than attributing them to a provider we aren't sure made them.

These are real-money gambling products, not story-driven games. Please check your casino's own game information panel for figures that apply to your account, since published RTP/volatility can vary by operator.`,
    schemaDescription: 'Reviews of action and combat-themed real-money slot and crash games on Yono777Hub, with provider, RTP, and volatility information where independently verified.',
  },
  {
    slug: 'mystery',
    label: 'Mystery',
    title: 'Horror &amp; Mystery-Themed Slot Game Reviews | Yono777Hub',
    description: 'Horror and mystery-themed real-money slots reviewed by Yono777Hub — provider, RTP, and volatility where we could verify them.',
    intro: `This collection groups real-money slot games that use horror and mystery imagery as their visual theme — crypts, dark supernatural art, psychological horror motifs. Unlike narrative horror games, none of this theming changes the underlying gambling mechanic or odds; it's cosmetic branding on a slot reel.

We research each title's real provider and published RTP/volatility where it exists publicly. Several titles in this collection could not be matched to a confirmed real product despite research — we mark those plainly rather than inventing plausible-sounding details.

These are real-money gambling products. Published RTP/volatility figures can be configured differently by individual casinos — always check your own casino's game information panel.`,
    schemaDescription: 'Reviews of horror and mystery-themed real-money slot games on Yono777Hub, with provider, RTP, and volatility information where independently verified.',
  },
  {
    slug: 'sports',
    label: 'Sports',
    title: 'Sports-Themed Casino &amp; Virtual Sports Game Reviews | Yono777Hub',
    description: 'Sports-themed real-money games reviewed by Yono777Hub — including virtual-sports betting formats (penalty shootouts, horse racing) and sports-themed slots.',
    intro: `This collection groups real-money games themed around sports — including both sports-themed slots and virtual-sports betting formats like penalty-shootout and horse-racing products. These are gambling products, not sports simulations, and any sports branding belongs to the game studio or operator, not to any real athlete, team, or league.

We research each title's real provider and published odds/RTP information where it exists publicly, and mark clearly where we could not confirm a specific match to a real product — several virtual-sports formats (like "Penalty Shootout" or "Horse Race") are offered by multiple different providers under similar names, so figures vary by which version you actually play.

These are real-money gambling products — check your casino's own game information for the exact terms that apply to your account.`,
    schemaDescription: 'Reviews of sports-themed real-money slot and virtual-sports games on Yono777Hub, with provider and RTP information where independently verified.',
  },
  {
    slug: 'lifestyle',
    label: 'Lifestyle',
    title: 'Lighter-Themed Real-Money Slot Game Reviews | Yono777Hub',
    description: 'Music, comedy, and everyday-life themed real-money slots reviewed by Yono777Hub — provider, RTP, and volatility where we could verify them.',
    intro: `This collection groups real-money slot games with lighter, playful theming — music, comedy, food, and everyday-life imagery. The "Lifestyle" label describes the visual theme only; mechanically, these work the same way as any other slot (reels, paylines, RTP) and are gambling products regardless of how they're themed.

We research each title's real provider and published RTP/volatility where it exists publicly, and say plainly when we could not confirm a specific match.

These are real-money gambling products. Published figures can vary by operator — check your own casino's game information panel before playing.`,
    schemaDescription: 'Reviews of lighter, lifestyle-themed real-money slot games on Yono777Hub, with provider, RTP, and volatility information where independently verified.',
  },
];

/* ── Genre FAQ per genre — rewritten to describe real thematic slot
   groupings, not fictional genre/movie framing. ── */
const GENRE_FAQS = {
  fantasy: [
    { q: 'What kinds of games are in the Fantasy collection?', a: 'Real-money slots that use fantasy and mythology imagery as their visual theme — Greek, Norse, Egyptian, Javanese, Chinese, and other traditions. The theme is artwork and branding, not a story.' },
    { q: 'Are the provider and RTP figures on these pages official?', a: 'Where we show them, these figures come from third-party aggregators, not always the operator directly, and individual casinos can configure different RTPs for the same game. We mark titles we could not verify rather than guessing.' },
    { q: 'Why do some games in this collection say "provider unconfirmed"?', a: 'Many slot titles reuse generic theme names across different, unrelated studios. Where we could not confidently match a title to one specific published game, we say so rather than attributing it to a provider we are not sure made it.' },
  ],
  action: [
    { q: 'What kinds of games are in the Action collection?', a: 'Real-money slots and crash games that use combat and action imagery as their visual theme — again, artwork and branding on top of standard gambling mechanics.' },
    { q: 'Are these story-driven games?', a: 'No. Every title here is a real-money casino, slot, or crash product. Any action theming is cosmetic and does not add narrative content or change the underlying odds.' },
    { q: 'How does Yono777Hub verify provider and RTP details?', a: 'We research each title independently and cite what we find. Where sources conflict (which happens often with RTP figures across aggregator sites), we note that explicitly instead of presenting one number as definitive.' },
  ],
  mystery: [
    { q: 'What kinds of games are in the Mystery collection?', a: 'Real-money slots that use horror and mystery imagery as their visual theme — crypts, dark supernatural art, psychological horror motifs. This is cosmetic branding on a slot reel, not a narrative horror game.' },
    { q: 'Does the horror theming affect the odds or mechanics?', a: 'No. Theme and mechanics are independent. A game with dark horror artwork plays the same way, mechanically, as any other slot of the same type.' },
    { q: 'Why are several titles in this collection marked unverified?', a: 'Despite research, we could not confirm a specific real provider or published RTP for some titles. We’d rather tell you that plainly than invent a plausible-sounding number.' },
  ],
  sports: [
    { q: 'What kinds of games are in the Sports collection?', a: 'Real-money sports-themed slots and virtual-sports betting formats, such as penalty-shootout and horse-racing products. These are gambling products, not sports simulations.' },
    { q: 'Is Yono777Hub affiliated with any league, team, or athlete?', a: 'No. Any sports branding in these games belongs to the game studio or operator, not to Yono777Hub, and implies no endorsement by any real athlete, team, or league.' },
    { q: 'Why do virtual-sports titles like "Penalty Shootout" have no single RTP listed?', a: 'Several providers (e.g. Pragmatic Play, NSoft, Evoplay) each publish a similarly-named virtual-sports product with different mechanics and RTP. Without knowing exactly which version you’re playing, we can’t cite one figure as correct.' },
  ],
  lifestyle: [
    { q: 'What kinds of games are in the Lifestyle collection?', a: 'Real-money slots with lighter, playful theming — music, comedy, food, and everyday-life imagery. Mechanically these work the same as any other slot of the same type.' },
    { q: 'Why review games with playful branding?', a: 'Because they’re still real-money gambling products readers may encounter and want accurate information about — provider and RTP matter the same way regardless of theme.' },
    { q: 'Are RTP figures the same across all casinos for a given title?', a: 'Not necessarily. Providers sometimes publish multiple configurable RTP variants for the same game, and individual operators choose which variant to offer — always check your own casino’s game information panel.' },
  ],
};

/* ── Build a genre page ── */
function buildGenrePage(genre) {
  const games = ALL_POSTERS.filter(p => p.categories.includes(genre.slug));
  const faqs  = GENRE_FAQS[genre.slug] || [];
  const pageUrl = `https://yono777hub.com/${genre.slug}/`;

  const schemaCollectionPage = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': pageUrl,
    name: genre.title.replace(/&amp;/g, '&').replace(/&mdash;/g, '—'),
    description: genre.schemaDescription,
    url: pageUrl,
    inLanguage: 'en-IN',
    isPartOf: { '@id': 'https://yono777hub.com/#website' },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home',         item: 'https://yono777hub.com/' },
        { '@type': 'ListItem', position: 2, name: genre.label, item: pageUrl },
      ],
    },
  };

  const schemaFAQ = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const gameCards = games.map(p => {
    const slug = toSlug(p.name);
    const desc = composeDescription(p);
    const snippet = desc.length > 100 ? desc.slice(0, 100).replace(/\s\S*$/, '') + '…' : desc;
    return `
        <a class="genre-game-card" href="/game/${slug}/" title="${escHtml(p.name)}">
          <div class="genre-game-card__img-wrap">
            <img
              src="/Movie poster/thumb/${escHtml(p.file)}"
              alt="${escHtml(p.name)} — Game cover art"
              loading="lazy"
              decoding="async"
              width="175"
              height="233"
            />
          </div>
          <div class="genre-game-card__info">
            <h3 class="genre-game-card__name">${escHtml(p.name)}</h3>
            <p class="genre-game-card__tags">${(p.tags || []).map(t => escHtml(t)).join(' &bull; ')}</p>
            <p class="genre-game-card__snippet">${escHtml(snippet)}</p>
            <span class="genre-game-card__cta">Read Review &rarr;</span>
          </div>
        </a>`;
  }).join('\n');

  const faqHtml = faqs.map(f => `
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

  <title>${genre.title}</title>
  <meta name="description" content="${escHtml(genre.description)}" />
  <meta name="robots" content="index, follow" />
  <meta name="theme-color" content="#08080b" />
  <meta name="color-scheme" content="dark" />
  <link rel="canonical" href="${pageUrl}" />
  <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Yono777Hub" />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:title" content="${genre.title}" />
  <meta property="og:description" content="${escHtml(genre.description)}" />
  <meta property="og:image" content="https://yono777hub.com/Movie%20poster/Power%20of%20the%20Kraken.webp" />
  <meta property="og:url" content="${pageUrl}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${genre.title}" />
  <meta name="twitter:description" content="${escHtml(genre.description)}" />

  <script type="application/ld+json">
${JSON.stringify(schemaCollectionPage, null, 2)}
</script>
  <script type="application/ld+json">
${JSON.stringify(schemaFAQ, null, 2)}
</script>

  <link rel="preload" as="font" type="font/woff2" href="/fonts/bebas-neue-400.woff2" crossorigin />
  <link rel="preload" as="font" type="font/woff2" href="/fonts/inter-variable.woff2" crossorigin />
  <link rel="stylesheet" href="/fonts/fonts.css" />
  <link rel="stylesheet" href="/style.css" />
</head>
<body>

  <a class="skip-link" href="#genre-content">Skip to ${escHtml(genre.label)} games</a>

  <div class="compliance-bar" id="complianceBar" role="note">
    <div class="compliance-bar__inner">
      <svg class="compliance-bar__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
      <p class="compliance-bar__text">
        <strong>18+ Only.</strong> These are real-money casino, slot, and crash games. Yono777Hub is an independent editorial review site — we do not operate gambling, accept deposits, or process wagers ourselves.
        <a href="/content-guidelines/">Content Guidelines &rarr;</a>
      </p>
      <button class="compliance-bar__close" id="complianceClose" aria-label="Dismiss notice"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
    </div>
  </div>

  <header class="topbar" id="topbar" role="banner">
    <div class="topbar__inner">
      <a href="/homepage/" class="brand" aria-label="Yono777Hub — Home">YONO<span class="num">777</span>HUB</a>
      <nav class="topbar__nav" role="navigation" aria-label="Primary navigation">
        <a href="/trending/">Trending</a>
        <a href="/fantasy/" ${genre.slug === 'fantasy' ? 'aria-current="page"' : ''}>Fantasy</a>
        <a href="/action/" ${genre.slug === 'action' ? 'aria-current="page"' : ''}>Action</a>
        <a href="/mystery/" ${genre.slug === 'mystery' ? 'aria-current="page"' : ''}>Mystery</a>
        <a href="/sports/" ${genre.slug === 'sports' ? 'aria-current="page"' : ''}>Sports</a>
        <a href="/lifestyle/" ${genre.slug === 'lifestyle' ? 'aria-current="page"' : ''}>Lifestyle</a>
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
    </div>
  </nav>

  <!-- Genre Hero -->
  <section class="page-hero" role="banner" aria-labelledby="genre-heading">
    <div class="page-hero__content">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="/homepage/">Home</a>
        <span class="breadcrumb__sep" aria-hidden="true">/</span>
        <span aria-current="page">${escHtml(genre.label)}</span>
      </nav>
      <div class="section-label">${escHtml(genre.label)} Games</div>
      <h1 id="genre-heading">${escHtml(genre.label)} <span>Game Reviews</span></h1>
      <p class="page-hero__lead">${escHtml(genre.description)}</p>
    </div>
  </section>

  <main id="genre-content">

    <!-- Genre Introduction -->
    <section class="genre-intro" role="region" aria-labelledby="intro-heading">
      <div class="container">
        <h2 id="intro-heading" class="section-heading">About <span>${escHtml(genre.label)} Games</span></h2>
        <div class="genre-intro__body">
          ${genre.intro.split('\n\n').map(p => `<p>${escHtml(p.trim())}</p>`).join('\n          ')}
        </div>
      </div>
    </section>

    <!-- Game Grid -->
    <section class="genre-games" role="region" aria-labelledby="games-heading">
      <div class="container">
        <h2 id="games-heading" class="section-heading">All <span>${escHtml(genre.label)} Reviews</span> <small>(${games.length} games)</small></h2>
        <div class="genre-game-grid">
          ${gameCards}
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="game-faq" id="faq" role="region" aria-labelledby="faq-heading">
      <div class="section-label">Questions</div>
      <h2 class="section-heading" id="faq-heading">${escHtml(genre.label)} <span>Game FAQ</span></h2>
      <div class="faq-list">${faqHtml}
      </div>
    </section>

  </main>

  <footer class="footer" role="contentinfo" aria-label="Site footer">
    <div class="footer__inner">
      <div class="footer__brand-col">
        <a href="/homepage/" class="brand brand--sm">YONO<span class="num">777</span>HUB</a>
        <p class="footer__brand-desc">An independent editorial review platform covering 56+ real-money casino, slot, and crash games, grouped into Fantasy, Action, Sports, Mystery, and Lifestyle themed collections.</p>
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

  <script>
    /* FAQ accordion */
    document.querySelectorAll('.faq-item__q').forEach(btn => {
      btn.addEventListener('click', () => {
        const item   = btn.closest('.faq-item');
        const isOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item.open').forEach(el => {
          el.classList.remove('open');
          el.querySelector('.faq-item__q').setAttribute('aria-expanded','false');
        });
        if (!isOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded','true');
        }
      });
    });
    /* Compliance bar */
    (function(){
      const bar = document.getElementById('complianceBar');
      const cl  = document.getElementById('complianceClose');
      if (!bar) return;
      if (sessionStorage.getItem('barDismissed')) { bar.classList.add('hidden'); }
      cl && cl.addEventListener('click', () => {
        bar.classList.add('hidden');
        sessionStorage.setItem('barDismissed','1');
      });
    })();
    /* Topbar scroll */
    const tb = document.getElementById('topbar');
    window.addEventListener('scroll', () => tb && tb.classList.toggle('scrolled', window.scrollY > 60), { passive: true });
    /* Hamburger */
    const hbg = document.getElementById('hamburger');
    const mnv = document.getElementById('mobileNav');
    const mov = document.getElementById('mobileOverlay');
    const mcl = document.getElementById('mobileNavClose');
    function openMNav(){ hbg.setAttribute('aria-expanded','true'); mnv.classList.add('open'); mnv.setAttribute('aria-hidden','false'); mov.classList.add('show'); document.body.style.overflow='hidden'; }
    function closeMNav(){ hbg.setAttribute('aria-expanded','false'); mnv.classList.remove('open'); mnv.setAttribute('aria-hidden','true'); mov.classList.remove('show'); document.body.style.overflow=''; }
    hbg && hbg.addEventListener('click', () => mnv.classList.contains('open') ? closeMNav() : openMNav());
    mcl && mcl.addEventListener('click', closeMNav);
    mov && mov.addEventListener('click', closeMNav);
  </script>

  <div class="cookie-banner" id="cookieBanner" role="dialog" aria-label="Cookie notice" aria-describedby="cookieBannerText">
    <div class="cookie-banner__inner">
      <p class="cookie-banner__text" id="cookieBannerText">We use browser storage to run this site and Google Analytics cookies to measure visits. We do not use advertising cookies. See our <a href="/cookie-policy/">Cookie Policy</a>.</p>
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
for (const genre of GENRES) {
  const dir = path.join(__dirname, genre.slug);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), buildGenrePage(genre), 'utf8');
  console.log(`  ✓  /${genre.slug}/  (${ALL_POSTERS.filter(p => p.categories.includes(genre.slug)).length} games)`);
}
console.log('\nDone. Created 5 genre hub pages.');

