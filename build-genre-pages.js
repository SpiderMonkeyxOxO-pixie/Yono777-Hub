/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   YONO777HUB â€” build-genre-pages.js
   Generates 5 genre hub pages:
     fantasy/index.html, action/index.html, mystery/index.html
     sports/index.html, lifestyle/index.html
   Run: node build-genre-pages.js
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */

const fs   = require('fs');
const path = require('path');

/* â”€â”€ Load game data â”€â”€ */
const tmpFile = path.join(__dirname, '_tmp_data_build2.js');
const dataCode = fs.readFileSync(path.join(__dirname, 'game/data.js'), 'utf8');
fs.writeFileSync(tmpFile,
  dataCode + '\nmodule.exports = { ALL_POSTERS, DESCRIPTIONS };'
);
const { ALL_POSTERS, DESCRIPTIONS } = require(tmpFile);
fs.unlinkSync(tmpFile);

function toSlug(n) {
  return n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
function escHtml(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

/* â”€â”€ Genre definitions â”€â”€ */
const GENRES = [
  {
    slug: 'fantasy',
    label: 'Fantasy',
    title: '17 Fantasy &amp; Mythology Games â€” 2026 Reviews | Yono777Hub',
    description: '17 fantasy &amp; mythology games reviewed and PEGI-rated by Yono777Hub â€” from Greek Olympus to Javanese legend. Editorial scores, content guidance, full reviews.',
    intro: `Fantasy gaming at its finest draws from the oldest human traditions â€” mythology, legend, and the sacred. At Yono777Hub, our Fantasy collection curates the most ambitious mythology-based and world-building games across every tradition: Greek, Norse, Egyptian, Javanese, Chinese, and beyond.

Each title in our Fantasy collection is selected for its commitment to genuine world-building, mythological authenticity, and narrative ambition. These are not generic fantasy adventures â€” they are games that treat their source traditions with scholarly respect and creative flair, delivering experiences that feel both ancient and alive.

From the divine chaos of Gates of Olympus to the Javanese warrior mythology of Gates of Gatotkaca, from the Norse maritime legend of Power of the Kraken to the Egyptian court intrigue of Gorgeous Cleopatra, our Fantasy reviews give you the full editorial picture: gameplay design, visual quality, mythological accuracy, PEGI rating, and an honest assessment of whether the game earns its ambitions.`,
    schemaDescription: 'A curated collection of editorial reviews for fantasy games on Yono777Hub â€” mythology-rich epics, divine world games, and legendary creature adventures across Greek, Norse, Egyptian, Javanese, Chinese, and other world traditions.',
  },
  {
    slug: 'action',
    label: 'Action',
    title: '23 Action Games Reviewed &amp; PEGI-Rated | Yono777Hub',
    description: '23 action games reviewed by Yono777Hub â€” military dramas, martial arts epics, and crime thrillers, rated for authenticity, dramatic purpose, and PEGI guidance.',
    intro: `Action gaming earns its name when the action serves a story. Yono777Hub's Action collection selects games where the gameplay sequences are not spectacle for their own sake but the dramatic expression of character, stakes, and consequence.

Our editorial approach to action reviews goes deeper than a combat system analysis. We assess whether the action sequences are designed with purpose, whether the game's dramatic investment earns the violence it depicts, and whether the player comes away feeling the weight of what they have experienced.

The Action collection spans an extraordinary range: military dramas built with real special-forces consultation (Onslaught), martial arts epics derived from documented historical fighting traditions (Realm of Honor), crime thrillers with genuine moral complexity (CrashX, Yakuza Honor), and creature adventures crafted with scientific rigour (Jurassic Kingdom, The Pride Lands). What they share is the conviction that action, at its best, is an argument â€” not a product.`,
    schemaDescription: 'Editorial reviews of action games on Yono777Hub â€” military dramas, martial arts epics, crime thrillers, vehicle action, and creature adventures, reviewed for gameplay authenticity and dramatic purpose.',
  },
  {
    slug: 'mystery',
    label: 'Mystery',
    title: 'Mystery &amp; Horror Game Reviews â€” Psychological, Supernatural &amp; Noir | Yono777Hub',
    description: 'Yono777Hub\'s Mystery & Horror game reviews â€” atmospheric horror, supernatural thrillers, and psychological noir. In-depth editorial analysis, PEGI 18 content guidance.',
    intro: `Horror and mystery meet at the point where the known world becomes unreliable. Yono777Hub's Mystery collection brings together atmospheric horror, supernatural thrillers, psychological noir, and archaeological dread â€” curated for players who want games that disturb, unsettle, and haunt long after the final level.

Our Mystery reviews take horror seriously as an artistic form. We assess dread over shock, atmosphere over spectacle, and thematic depth over surface scares. The finest entries in our Mystery collection â€” Darkness, Franken, Nightfall Hunting, Tower â€” are works of genuine formal ambition that earn their PEGI 18 ratings through the weight of their ideas, not just their content.

The collection ranges from the procedural biosafety thriller of Infected Zone to the ancient horror of Mummy and Cursed Crypt, from the supernatural noir of Limbo Rider to the concept thriller architecture of Tower. These are games designed to make you feel genuinely afraid â€” not of monsters, but of what the monsters represent.`,
    schemaDescription: 'Editorial reviews of mystery and horror games on Yono777Hub â€” psychological horror, supernatural thrillers, archaeological horror, noir, and existential dread, reviewed for atmosphere, thematic depth, and content rating.',
  },
  {
    slug: 'sports',
    label: 'Sports',
    title: 'Sports Game Reviews â€” Drama, Authenticity &amp; Athletic Storytelling | Yono777Hub',
    description: 'Yono777Hub\'s Sports game reviews â€” horse racing, motorsport, football, aviation, and more. Editorial picks focused on athletic authenticity and genuine dramatic storytelling.',
    intro: `The finest sports games are not simulations â€” they are character studies that happen to take place in sporting arenas. Yono777Hub's Sports collection selects games where athletic competition is the lens through which genuinely human stories are told: stories of obsession, failure, comeback, and the specific courage that sport requires.

Our editorial approach to sports reviews prioritises authenticity and dramatic purpose. We work with titles that use real-world reference, consult actual athletes and sports specialists, and treat their sporting worlds with the same documentary rigour that the best non-fiction sports writing brings to its subjects.

From the compressed tension of Penalty Shootout (ninety seconds expanded into a complete human portrait) to the fourteen months of real aerial reference behind Aviator's flight sequences, from the documentary honesty of Horse Race's racing world to the kinetic underground circuit authenticity of CrashX, our Sports collection covers the full range of what sports gaming can achieve when it takes its subjects seriously.`,
    schemaDescription: 'Editorial reviews of sports games on Yono777Hub â€” horse racing, football, aviation, motorsport, fishing adventure, and athletic drama, reviewed for sporting authenticity and narrative quality.',
  },
  {
    slug: 'lifestyle',
    label: 'Lifestyle',
    title: '11 Lifestyle &amp; Music Games, Reviewed (2026) | Yono777Hub',
    description: '11 lifestyle &amp; music games reviewed by Yono777Hub â€” comedy, culture, and character-driven stories rated for warmth, authenticity, and PEGI age guidance.',
    intro: `Lifestyle gaming explores how people live â€” how they find joy, make music, share food, build friendship, and navigate the ordinary and extraordinary moments of human experience. Yono777Hub's Lifestyle collection curates the games that do this with genuine warmth, cultural specificity, and creative ambition.

These are not simple casual games. Hip Hop Panda is a media-ecology satire constructed around genuinely extraordinary hip-hop music. Oh My Girls is a coming-of-age musical game of rare emotional specificity. Money Mania is a precisely observed comedy about the way money distorts moral reasoning. Fruits is a three-year visual journey through the cultural and cosmological significance of botanical life. The common thread is that all of them take their subjects â€” and their players â€” seriously.

Our Lifestyle reviews assess cultural authenticity, the quality of original music where applicable, comedy design, emotional honesty, and whether the game earns its warmth through genuine observation or merely assumes it.`,
    schemaDescription: 'Editorial reviews of lifestyle and music games on Yono777Hub â€” comedy adventures, music dramas, food-centred narratives, cultural celebrations, and slice-of-life storytelling, reviewed for cultural authenticity and warmth.',
  },
];

/* â”€â”€ Genre FAQ per genre â”€â”€ */
const GENRE_FAQS = {
  fantasy: [
    { q: 'What kinds of fantasy games does Yono777Hub review?', a: 'Our Fantasy collection focuses on mythology-based games and world-building epics. We review titles that draw from documented historical traditions â€” Greek, Norse, Egyptian, Javanese, Chinese, and others â€” alongside original fantasy worlds built with comparable ambition and depth.' },
    { q: 'Are the mythology elements in Yono777Hub Fantasy games accurate?', a: 'Mythology accuracy is a central part of our Fantasy game reviews. We assess whether games treat their source traditions with scholarly respect and clearly distinguish between historically informed world-building and creative invention. Our editorial reviews note where games align with or diverge from documented mythological sources.' },
    { q: 'What PEGI ratings do Fantasy games on Yono777Hub carry?', a: 'Most Fantasy titles carry PEGI 16 ratings for fantasy violence, supernatural content, and mature thematic material. A small number of mythology games dealing with intense supernatural horror or graphic content carry PEGI 18. Each game page includes a detailed content rating and specific guidance.' },
    { q: 'Which Fantasy games should I play first on Yono777Hub?', a: 'We recommend starting with Gates of Olympus (Greek mythology epic), Gates of Gatotkaca (Javanese mythology), Power of the Kraken (Norse maritime legend), or Dragon Hatch (original dragon fantasy with Eastern and Western influences). All four are reviewed in full on their individual game pages.' },
  ],
  action: [
    { q: 'What types of Action games does Yono777Hub specialise in reviewing?', a: 'Our Action collection spans military drama, martial arts epics, crime thriller, vehicle-based action, supernatural action, and creature adventure. We prioritise games with strong narrative foundations â€” where the action sequences serve a story rather than existing purely as spectacle.' },
    { q: 'Are Action games on Yono777Hub suitable for all players?', a: 'Action titles range from PEGI 7 adventure games to PEGI 18 military dramas. Each game page includes a detailed content rating covering combat intensity, thematic complexity, and specific content advisories. Most of our Action collection carries PEGI 16 for action combat and intense sequences.' },
    { q: 'How does Yono777Hub rate action game quality?', a: 'Our editorial ratings for Action games assess combat design quality, gameplay authenticity (including real-world consultation where relevant), narrative coherence, pacing, and whether the action sequences carry genuine dramatic purpose. A high rating means the game earns its action through story and character investment.' },
    { q: 'Which Action games are most highly rated on Yono777Hub?', a: 'Our most acclaimed Action titles include Onslaught (special forces military drama, built with real consultation), Realm of Honor (warrior code drama with historically derived combat), Jurassic Kingdom (palaeontologically accurate creature adventure), and Yakuza Honor (Tokyo crime drama with Scorsese-level character depth).' },
  ],
  mystery: [
    { q: 'How does Yono777Hub distinguish Mystery from Horror games?', a: 'We treat mystery and horror as a continuous spectrum. Mystery games centre on investigation, deduction, and revelation; horror games centre on dread, fear, and the uncanny. Many of our strongest titles combine both â€” which we describe as dark mystery. The distinction matters less than the quality of the unsettling.' },
    { q: 'Do Mystery game reviews on Yono777Hub contain spoilers?', a: 'All our reviews are written with strict spoiler discipline. We describe premise, atmosphere, and tone without revealing plot resolutions, twist endings, or mystery solutions. Our editorial policy is to give you enough to make an informed decision without compromising your play experience.' },
    { q: 'How intense is the horror content in Yono777Hub Mystery games?', a: 'Horror intensity varies considerably. Each game page includes specific horror-intensity descriptions alongside general PEGI ratings â€” ranging from atmospheric suspense and cerebral dread through to intense psychological horror and content not suitable for sensitive players. All PEGI 18 titles are explicitly noted.' },
    { q: 'Which Mystery games are most highly rated on Yono777Hub?', a: 'Our most acclaimed Mystery titles include Darkness (available-light psychological horror, masterwork of atmospheric dread), Nightfall Hunting (Finnish forest supernatural thriller of extraordinary formal discipline), Tower (concept thriller that builds to a conclusion of staggering philosophical implication), and Franken (philosophically serious Shelley adaptation in a bioethics setting).' },
  ],
  sports: [
    { q: 'Does Yono777Hub review sports simulations or narrative sports games?', a: 'Our Sports collection includes both narrative-driven sports games and titles inspired by real sporting events and real athletes. We clearly distinguish between the two in each review, including notes on authenticity and creative licence for games based on documented sporting history.' },
    { q: 'What sporting disciplines are covered in the Yono777Hub Sports collection?', a: 'Our Sports collection covers horse racing, thoroughbred competition, World Cup football, underground motorsport, supersonic aviation, open-ocean fishing adventure, hunting, competitive rodeo, kangaroo-based outback action, and a biomechanically precise penalty shootout drama. We actively seek underrepresented sporting traditions.' },
    { q: 'How does Yono777Hub assess sports game authenticity?', a: 'Our Sports reviews evaluate the technical accuracy of athletic depiction, the authenticity of sporting culture portrayed, real-world consultation credits (athletes, coaches, sports scientists), emotional impact, and for games based on real events, the degree of historical fidelity and where creative licence has been taken.' },
    { q: 'Which Sports games are most acclaimed on Yono777Hub?', a: 'Standout titles include Penalty Shootout (World Cup penalty drama that turns 90 seconds into a complete human portrait), Aviator (supersonic test-pilot drama with 14 months of real aerial reference), Horse Race (thoroughbred underdog story of genuine emotional depth), and CrashX (underground motorsport infiltration thriller compared to Michael Mann\'s Heat).' },
  ],
  lifestyle: [
    { q: 'What does Lifestyle mean in the Yono777Hub context?', a: 'Our Lifestyle collection encompasses music games, comedy adventures, food-centred narratives, cultural celebrations, biographical dramas, and slice-of-life stories. These are games that explore how people live, celebrate, create, and find meaning â€” with genuine warmth, cultural specificity, and creative ambition.' },
    { q: 'Are Lifestyle games on Yono777Hub suitable for all ages?', a: 'Most Lifestyle titles carry PEGI 7 ratings and are suitable for general audiences, though some deal with mature relationship themes and carry higher ratings. Individual game pages include detailed content ratings. The Lifestyle collection is generally our most family-accessible genre.' },
    { q: 'What makes Lifestyle games worth playing?', a: 'The finest Lifestyle games offer genuine windows into worlds and ways of living most players would never otherwise encounter. Hip Hop Panda is a media-ecology comedy with extraordinary original music. Fruits is a three-year visual journey through botanical cosmology. Idol Rush is an unflinching music competition drama with live-recorded performances throughout. These games enrich as much as they entertain.' },
    { q: 'Which Lifestyle games are most acclaimed on Yono777Hub?', a: 'Our most celebrated Lifestyle titles include Hip Hop Panda (infectiously funny global media satire with genuinely extraordinary original music), Oh My Girls (emotionally precise coming-of-age music game), Idol Rush (documentary-honest music competition drama), and Fruits (meditative visual journey through the cultural significance of botanical life across six ecosystems).' },
  ],
};

/* â”€â”€ Build a genre page â”€â”€ */
function buildGenrePage(genre) {
  const games = ALL_POSTERS.filter(p => p.categories.includes(genre.slug));
  const faqs  = GENRE_FAQS[genre.slug] || [];
  const pageUrl = `https://yono777hub.com/${genre.slug}/`;

  const schemaCollectionPage = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': pageUrl,
    name: genre.title.replace(/&amp;/g, '&').replace(/&mdash;/g, 'â€”'),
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
    const desc = DESCRIPTIONS[p.name] || '';
    const snippet = desc.length > 100 ? desc.slice(0, 100).replace(/\s\S*$/, '') + 'â€¦' : desc;
    return `
        <a class="genre-game-card" href="/game/${slug}/" title="${escHtml(p.name)}">
          <div class="genre-game-card__img-wrap">
            <img
              src="/Movie poster/thumb/${escHtml(p.file)}"
              alt="${escHtml(p.name)} â€” Game cover art"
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

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/style.css" />
</head>
<body>

  <a class="skip-link" href="#genre-content">Skip to ${escHtml(genre.label)} games</a>

  <div class="compliance-bar" id="complianceBar" role="note">
    <div class="compliance-bar__inner">
      <svg class="compliance-bar__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
      <p class="compliance-bar__text">
        <strong>Content Notice:</strong> Some games carry <strong>PEGI 18</strong> ratings for mature content. Player discretion is advised.
        <a href="/content-guidelines">Content Guidelines &rarr;</a>
      </p>
      <button class="compliance-bar__close" id="complianceClose" aria-label="Dismiss notice"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
    </div>
  </div>

  <header class="topbar" id="topbar" role="banner">
    <div class="topbar__inner">
      <a href="/" class="brand" aria-label="Yono777Hub â€” Home">YONO<span class="num">777</span>HUB</a>
      <nav class="topbar__nav" role="navigation" aria-label="Primary navigation">
        <a href="/trending">Trending</a>
        <a href="/fantasy/" ${genre.slug === 'fantasy' ? 'aria-current="page"' : ''}>Fantasy</a>
        <a href="/action/" ${genre.slug === 'action' ? 'aria-current="page"' : ''}>Action</a>
        <a href="/mystery/" ${genre.slug === 'mystery' ? 'aria-current="page"' : ''}>Mystery</a>
        <a href="/sports/" ${genre.slug === 'sports' ? 'aria-current="page"' : ''}>Sports</a>
        <a href="/lifestyle/" ${genre.slug === 'lifestyle' ? 'aria-current="page"' : ''}>Lifestyle</a>
        <a href="/faq">FAQ</a>
        <a href="/contact">Contact</a>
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
      <a href="/" class="brand brand--sm">YONO<span class="num">777</span>HUB</a>
      <button class="mobile-nav__close" id="mobileNavClose" aria-label="Close navigation">&times;</button>
    </div>
    <ul class="mobile-nav__links">
      <li><a href="/">Home</a></li>
      <li><a href="/trending">Trending</a></li>
      <li><a href="/fantasy/">Fantasy</a></li>
      <li><a href="/action/">Action &amp; Adventure</a></li>
      <li><a href="/mystery/">Mystery &amp; Horror</a></li>
      <li><a href="/sports/">Sports &amp; Drama</a></li>
      <li><a href="/lifestyle/">Music &amp; Lifestyle</a></li>
      <li class="sep"></li>
      <li><a href="/faq">FAQ</a></li>
      <li><a href="/contact">Contact Us</a></li>
      <li><a href="/content-guidelines">Content Guidelines</a></li>
    </ul>
    <div class="mobile-nav__foot">
      <a href="/yono777_SCHFQRY8DAS.apk" download="yono777_SCHFQRY8DAS.apk" class="btn btn--primary" style="width:100%;justify-content:center;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Download App</a>
    </div>
  </nav>

  <!-- Genre Hero -->
  <section class="page-hero" role="banner" aria-labelledby="genre-heading">
    <div class="page-hero__content">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="/">Home</a>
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
        <a href="/" class="brand brand--sm">YONO<span class="num">777</span>HUB</a>
        <p class="footer__brand-desc">A premium game review and discovery platform. 56+ games reviewed across Fantasy, Action, Sports, Mystery, and Lifestyle genres.</p>
      </div>
      <div class="footer__col">
        <h3>Platform</h3>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/faq">FAQ</a></li>
          <li><a href="/contact">Contact Us</a></li>
          <li><a href="/responsible-play">Responsible Gaming</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <h3>Browse Games</h3>
        <ul>
          <li><a href="/trending">Trending</a></li>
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
          <li><a href="/privacy-policy">Privacy Policy</a></li>
          <li><a href="/terms">Terms of Use</a></li>
          <li><a href="/cookie-policy">Cookie Policy</a></li>
          <li><a href="/sitemap.xml" rel="nofollow">Sitemap</a></li>
        </ul>
      </div>
    </div>
    <div class="footer__bottom">
      <p class="footer__copy">
        <small>&copy; <time datetime="2026">2026</time> Yono777Hub. All reviews are editorial opinion. Some titles carry PEGI 16+ or PEGI 18 ratings.</small>
      </p>
      <nav class="footer__legal-links" aria-label="Legal links">
        <a href="/privacy-policy">Privacy</a>
        <a href="/terms">Terms</a>
        <a href="/responsible-play">Responsible Gaming</a>
        <a href="/contact">Contact</a>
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

  <div class="cookie-banner" id="cookieBanner" role="dialog" aria-label="Cookie consent" aria-describedby="cookieBannerText">
    <div class="cookie-banner__inner">
      <p class="cookie-banner__text" id="cookieBannerText">We use minimal browser storage to operate this site. No tracking or advertising cookies are used. See our <a href="/cookie-policy">Cookie Policy</a>.</p>
      <div class="cookie-banner__actions">
        <a href="/cookie-policy" class="btn btn--secondary" style="font-size:0.82rem;padding:0.5rem 1rem;">Cookie Policy</a>
        <button id="cookieAccept" class="btn btn--primary" style="font-size:0.82rem;padding:0.5rem 1.2rem;">Accept &amp; Continue</button>
      </div>
    </div>
  </div>
  <script>(function(){if(!localStorage.getItem('cookieConsent')){var b=document.getElementById('cookieBanner');setTimeout(function(){b.classList.add('visible');},800);document.getElementById('cookieAccept').addEventListener('click',function(){localStorage.setItem('cookieConsent','accepted');b.classList.remove('visible');});}})();</script>
</body>
</html>`;
}

/* â”€â”€ Run â”€â”€ */
for (const genre of GENRES) {
  const dir = path.join(__dirname, genre.slug);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), buildGenrePage(genre), 'utf8');
  console.log(`  âœ“  /${genre.slug}/  (${ALL_POSTERS.filter(p => p.categories.includes(genre.slug)).length} games)`);
}
console.log('\nDone. Created 5 genre hub pages.');

