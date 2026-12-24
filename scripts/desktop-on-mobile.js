'use strict';
/**
 * Fuerza layout de escritorio tambien en movil:
 * - viewport fijo ~1100px
 * - desactiva media queries moviles de nuestro CSS
 * - hero en dos columnas siempre
 */
const fs = require('fs');
const path = require('path');
const DIST = path.join(__dirname, '..', 'dist');

const DESKTOP_CSS = `<style id="rf-desktop-on-mobile">
/* Forzar aspecto de escritorio en cualquier pantalla */
html{min-width:1100px!important}
body{min-width:1100px!important;font-size:16px!important}
#view-home{max-width:1200px!important;padding:20px 24px 64px!important}
#view-home>section:first-child{
  display:flex!important;
  align-items:center!important;
  justify-content:space-between!important;
  gap:32px!important;
  padding:40px 44px!important;
  border-radius:24px!important;
}
#view-home h1{font-size:clamp(2.4rem,4vw,3.8rem)!important;max-width:560px!important}
#ruleta{max-width:960px!important;padding:28px!important}
#ruleta .relative.w-full{max-width:340px!important}
#ruleta #wheel{width:340px!important;height:340px!important;max-width:340px!important}
#spinBtn{width:auto!important;min-width:200px!important;max-width:none!important}
#home-explore{display:block!important}
#home-explore .grid,#home-explore [class*="grid-cols"]{
  display:grid!important;
  grid-template-columns:repeat(3,minmax(0,1fr))!important;
  gap:14px!important;
}
.seo-hub-grid{
  display:grid!important;
  grid-template-columns:repeat(3,minmax(0,1fr))!important;
  gap:14px!important;
}
header .mx-auto{min-height:64px!important;padding:10px 20px!important}
header nav{overflow:visible!important}
header nav a{min-height:38px!important;padding:7px 14px!important;font-size:.88rem!important}
#rfSeparatedGuidePicker{display:block!important}
.rf-guide-step{padding:20px!important}
</style>`;

const DESKTOP_VIEWPORT = '<meta name="viewport" content="width=1100, initial-scale=0.35, maximum-scale=3, user-scalable=yes">';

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
    // Replace existing viewport
    if (/<meta[^>]+name=["']viewport["'][^>]*>/i.test(html)) {
      html = html.replace(/<meta[^>]+name=["']viewport["'][^>]*>/i, DESKTOP_VIEWPORT);
    } else if (/<head[^>]*>/i.test(html)) {
      html = html.replace(/<head[^>]*>/i, function(m) { return m + '\n' + DESKTOP_VIEWPORT; });
    }
    // Remove previous injection
    html = html.replace(/<style id="rf-desktop-on-mobile">[\s\S]*?<\/style>/i, '');
    // Inject desktop CSS
    if (/<\/head>/i.test(html)) {
      html = html.replace(/<\/head>/i, DESKTOP_CSS + '\n</head>');
    }
    fs.writeFileSync(file, html, 'utf8');
    n++;
  });
  console.log('[desktop-on-mobile] Vista escritorio forzada en ' + n + ' paginas.');
}

if (require.main === module) run();
module.exports = { run };
