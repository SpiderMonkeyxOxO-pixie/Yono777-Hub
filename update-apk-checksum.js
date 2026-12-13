/* ═══════════════════════════════════════════════════════════════
   YONO777HUB — update-apk-checksum.js
   Computes the live SHA-256 + size of the published APK and writes
   it into download/index.html, so the checksum shown to users can
   never drift from the actual file again.
   Run this every time the APK is replaced, as part of the deploy
   step — e.g. right after copying the new .apk into place and
   before `node build-sitemap.js`.
   Run: node update-apk-checksum.js
═══════════════════════════════════════════════════════════════ */

const fs = require('fs');
const crypto = require('crypto');
const path = require('path');

const APK_FILENAME = 'yono777_SCHFQRY8DAS.apk';
const apkPath = path.join(__dirname, APK_FILENAME);
const downloadPagePath = path.join(__dirname, 'download', 'index.html');

if (!fs.existsSync(apkPath)) {
  console.error(`APK not found at ${apkPath}`);
  process.exit(1);
}

const buf = fs.readFileSync(apkPath);
const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
const sizeBytes = buf.length;
const sizeMb = (sizeBytes / (1024 * 1024)).toFixed(1);
const sizeFormatted = `${sizeMb} MB (${sizeBytes.toLocaleString('en-US')} bytes)`;
const today = new Date().toISOString().slice(0, 10);
const todayDisplay = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

let html = fs.readFileSync(downloadPagePath, 'utf8');

html = html.replace(
  /(<strong>File size<\/strong><\/td><td[^>]*>)[^<]*(<\/td>)/,
  `$1${sizeFormatted}$2`
);
html = html.replace(
  /(<strong>SHA-256 checksum<\/strong><\/td><td[^>]*>)[0-9a-f]+(<\/td>)/,
  `$1${sha256}$2`
);
html = html.replace(
  /Checksum last verified \d{1,2} \w{3} \d{4}/,
  `Checksum last verified ${todayDisplay}`
);

fs.writeFileSync(downloadPagePath, html, 'utf8');

console.log(`APK: ${APK_FILENAME}`);
console.log(`SHA-256: ${sha256}`);
console.log(`Size: ${sizeFormatted}`);
console.log(`download/index.html updated (verified date: ${todayDisplay}).`);
