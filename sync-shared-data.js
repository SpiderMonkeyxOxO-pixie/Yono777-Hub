/* ═══════════════════════════════════════════════════════════════
   YONO777HUB — sync-shared-data.js
   data.js and script.js are duplicated into every top-level content
   directory (no shared import mechanism in this static site), which is
   exactly the kind of setup that silently drifts if only the root copy
   gets edited. Run this after editing root data.js or script.js, and
   before committing, to keep every copy byte-identical to the root.
   Run: node sync-shared-data.js
═══════════════════════════════════════════════════════════════ */

const fs = require('fs');
const path = require('path');

const FILES = ['data.js', 'script.js'];
const DIRS = [
  'contact', 'content-guidelines', 'cookie-policy', 'faq', 'game',
  'homepage', 'privacy-policy', 'responsible-play', 'terms', 'trending',
];

let copied = 0;
for (const file of FILES) {
  const src = path.join(__dirname, file);
  if (!fs.existsSync(src)) continue;
  for (const dir of DIRS) {
    const destDir = path.join(__dirname, dir);
    if (!fs.existsSync(destDir)) continue;
    const dest = path.join(destDir, file);
    if (!fs.existsSync(dest)) continue; // only sync where a copy already exists
    fs.copyFileSync(src, dest);
    copied++;
  }
}

// game.js only has one extra copy, under game/
const gameJsSrc = path.join(__dirname, 'game.js');
const gameJsDest = path.join(__dirname, 'game', 'game.js');
if (fs.existsSync(gameJsSrc) && fs.existsSync(gameJsDest)) {
  fs.copyFileSync(gameJsSrc, gameJsDest);
  copied++;
}

console.log(`Synced ${copied} file copies from root.`);
