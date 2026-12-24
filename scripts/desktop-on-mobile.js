'use strict';
/** Desactivado: ya no forzamos viewport desktop. Responsive real. */
const fs = require('fs');
const path = require('path');
const DIST = path.join(__dirname, '..', 'dist');

function walk(dir, cb) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, cb);
    else if (/\.html$/i.test(e.name)) cb(p);
  }
}

function run() {
  if (!fs.existsSync(DIST)) return;
  let n = 0;
  walk(DIST, (file) => {
    let html = fs.readFileSync(file, 'utf8');
    const before = html;
    html = html.replace(/<style id="rf-desktop-on-mobile">[\s\S]*?<\/style>/i, '');
    html = html.replace(
      /<meta[^>]+name=["']viewport["'][^>]*>/i,
      '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">'
    );
    if (html !== before) {
      fs.writeFileSync(file, html, 'utf8');
      n++;
    }
  });
  console.log('[desktop-on-mobile] Viewport normal restaurado en ' + n + ' paginas (responsive real).');
}

if (require.main === module) run();
module.exports = { run };
