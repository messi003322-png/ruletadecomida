'use strict';
const fs = require('fs');
const path = require('path');
const DIST = path.join(__dirname, '..', 'dist');

const FONT_LINK =
  '<link rel="preconnect" href="https://fonts.googleapis.com">' +
  '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
  '<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,400&family=Fraunces:opsz,wght@9..144,600;9..144,700;9..144,800&display=swap" rel="stylesheet">';

const CSS = fs.readFileSync(path.join(__dirname, 'rebuild-design.css'), 'utf8');

const SCRIPT = '<script id="rf-rebuild-result">(function(){function show(){var el=document.getElementById("result");if(el){el.classList.add("rf-result-visible");el.style.display="block";}}document.addEventListener("DOMContentLoaded",function(){var btn=document.getElementById("spinBtn");if(btn)btn.addEventListener("click",function(){setTimeout(show,2200);});});})();</script>';

const VIEWPORT = '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">';

function walk(dir, cb) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, cb);
    else if (/\.html$/i.test(e.name)) cb(p);
  }
}

function run() {
  if (!fs.existsSync(DIST)) throw new Error('No existe dist/');
  let n = 0;
  walk(DIST, (file) => {
    let html = fs.readFileSync(file, 'utf8');
    html = html.replace(/<style id="rf-rebuild-2026">[\s\S]*?<\/style>/i, '');
    html = html.replace(/<style id="rf-full-bleed">[\s\S]*?<\/style>/i, '');
    html = html.replace(/<script id="rf-rebuild-result">[\s\S]*?<\/script>/i, '');
    html = html.replace(/<link href="https:\/\/fonts\.googleapis\.com\/css2\?family=DM\+Sans[^"]*" rel="stylesheet">/i, '');
    if (/<meta[^>]+name=["']viewport["'][^>]*>/i.test(html)) {
      html = html.replace(/<meta[^>]+name=["']viewport["'][^>]*>/i, VIEWPORT);
    }
    if (/<\/head>/i.test(html)) {
      html = html.replace(/<\/head>/i, FONT_LINK + '\n' + CSS + '\n</head>');
    }
    const rel = path.relative(DIST, file).replace(/\\/g, '/');
    if (rel === 'index.html' && /<\/body>/i.test(html)) {
      html = html.replace(/<\/body>/i, SCRIPT + '\n</body>');
    }
    fs.writeFileSync(file, html, 'utf8');
    n++;
  });
  console.log('[rebuild-2026] Diseño nuevo aplicado a ' + n + ' páginas.');
}

if (require.main === module) run();
module.exports = { run };
