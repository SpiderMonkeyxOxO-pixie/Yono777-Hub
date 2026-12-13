/* ═══════════════════════════════════════════════════════════════
   YONO777HUB — build-sitemap.js
   Generates sitemap.xml covering all indexable pages.
   Run: node build-sitemap.js
═══════════════════════════════════════════════════════════════ */

const fs   = require('fs');
const path = require('path');

const tmpFile = path.join(__dirname, '_tmp_data_sitemap.js');
const dataCode = fs.readFileSync(path.join(__dirname, 'game/data.js'), 'utf8');
fs.writeFileSync(tmpFile, dataCode + '\nmodule.exports = { ALL_POSTERS };');
const { ALL_POSTERS } = require(tmpFile);
fs.unlinkSync(tmpFile);

function toSlug(n) {
  return n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

const TODAY = new Date().toISOString().slice(0, 10);

const urls = [
  /* Core pages */
  { loc: 'https://yono777hub.com/homepage/',           priority: '1.0', changefreq: 'weekly'  },
  { loc: 'https://yono777hub.com/trending/',           priority: '0.9', changefreq: 'weekly'  },

  /* Genre hub pages */
  { loc: 'https://yono777hub.com/fantasy/',           priority: '0.9', changefreq: 'weekly'  },
  { loc: 'https://yono777hub.com/action/',            priority: '0.9', changefreq: 'weekly'  },
  { loc: 'https://yono777hub.com/mystery/',           priority: '0.9', changefreq: 'weekly'  },
  { loc: 'https://yono777hub.com/sports/',            priority: '0.9', changefreq: 'weekly'  },
  { loc: 'https://yono777hub.com/lifestyle/',         priority: '0.9', changefreq: 'weekly'  },

  /* Editorial / support pages */
  { loc: 'https://yono777hub.com/faq/',                priority: '0.7', changefreq: 'monthly' },
  { loc: 'https://yono777hub.com/contact/',            priority: '0.6', changefreq: 'monthly' },
  { loc: 'https://yono777hub.com/content-guidelines/', priority: '0.5', changefreq: 'monthly' },
  { loc: 'https://yono777hub.com/download/',           priority: '0.6', changefreq: 'monthly' },
  { loc: 'https://yono777hub.com/responsible-play/',   priority: '0.5', changefreq: 'monthly' },
  { loc: 'https://yono777hub.com/privacy-policy/',     priority: '0.3', changefreq: 'yearly'  },
  { loc: 'https://yono777hub.com/terms/',              priority: '0.3', changefreq: 'yearly'  },
  { loc: 'https://yono777hub.com/cookie-policy/',      priority: '0.3', changefreq: 'yearly'  },

  /* 56 individual game review pages */
  ...ALL_POSTERS.map(p => ({
    loc:        `https://yono777hub.com/game/${toSlug(p.name)}/`,
    priority:   '0.8',
    changefreq: 'monthly',
  })),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), xml, 'utf8');
console.log(`Sitemap written: ${urls.length} URLs`);
