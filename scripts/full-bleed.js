'use strict';
/**
 * Full-bleed layout: sin franja gris, ocupa toda la pantalla,
 * ruleta grande y sin recortes.
 */
const fs = require('fs');
const path = require('path');
const DIST = path.join(__dirname, '..', 'dist');

const CSS = `<style id="rf-full-bleed">
html,body{
  width:100%!important;
  max-width:100%!important;
  margin:0!important;
  padding:0!important;
  overflow-x:hidden!important;
  background:#ffffff!important;
}
body{
  background:#ffffff!important;
  min-height:100vh!important;
}
/* Eliminar fondos grises / canvas */
main, #view-home, .seo-hub, .rf-guide-picker,
#view-home > *, section{
  background-color:transparent!important;
}
/* Contenedores a ancho completo */
main,
#view-home,
.seo-hub,
.rf-guide-picker{
  width:100%!important;
  max-width:100%!important;
  margin-left:0!important;
  margin-right:0!important;
  padding-left:clamp(16px,3vw,48px)!important;
  padding-right:clamp(16px,3vw,48px)!important;
  box-sizing:border-box!important;
}
#view-home{
  padding-top:12px!important;
  padding-bottom:48px!important;
}
/* Hero a pantalla completa: sin card flotante con margen gris */
#view-home > section:first-child{
  width:100%!important;
  max-width:100%!important;
  margin:0 0 24px!important;
  padding:clamp(28px,5vw,64px) clamp(16px,4vw,56px)!important;
  border:none!important;
  border-radius:0!important;
  box-shadow:none!important;
  background:linear-gradient(135deg,#fff 0%,#fff8f3 55%,#fff 100%)!important;
  overflow:visible!important;
}
#view-home > section:first-child::before,
#view-home > section:first-child::after{
  display:none!important;
}
/* Ruleta: grande, centrada, sin cortes */
#ruleta{
  width:100%!important;
  max-width:100%!important;
  margin:0 auto 28px!important;
  padding:clamp(16px,3vw,32px)!important;
  border:none!important;
  border-radius:0!important;
  box-shadow:none!important;
  background:transparent!important;
  overflow:visible!important;
}
#ruleta .relative.w-full,
#ruleta [class*="max-w"]{
  max-width:min(92vw,420px)!important;
  width:min(92vw,420px)!important;
  margin-left:auto!important;
  margin-right:auto!important;
  overflow:visible!important;
}
#ruleta #wheel,
canvas#wheel{
  display:block!important;
  width:min(92vw,400px)!important;
  max-width:min(92vw,400px)!important;
  height:auto!important;
  aspect-ratio:1!important;
  margin:0 auto!important;
  overflow:visible!important;
  border-radius:50%!important;
  box-shadow:
    0 0 0 6px #fff,
    0 0 0 8px #e8e4de,
    0 12px 40px rgba(15,20,18,.12)!important;
}
/* Pointer de la ruleta no cortado */
#ruleta .pointer-events-none.absolute{
  overflow:visible!important;
  z-index:5!important;
}
/* Secciones internas con ancho util pero sin isla gris */
#home-explore,
#rfSeparatedGuidePicker{
  width:100%!important;
  max-width:1200px!important;
  margin-left:auto!important;
  margin-right:auto!important;
}
header{
  width:100%!important;
  background:#fff!important;
}
header .mx-auto{
  max-width:100%!important;
  width:100%!important;
  padding-left:clamp(16px,3vw,48px)!important;
  padding-right:clamp(16px,3vw,48px)!important;
}
.rf-final-footer{
  width:100%!important;
  max-width:100%!important;
  border-radius:0!important;
  margin-top:40px!important;
}
@media(min-width:900px){
  #view-home > section:first-child{
    display:flex!important;
    align-items:center!important;
    justify-content:space-between!important;
    gap:48px!important;
  }
  #ruleta #wheel,
  canvas#wheel{
    width:400px!important;
    max-width:400px!important;
  }
}
@media(max-width:767px){
  main,#view-home,.seo-hub{
    width:100%!important;
    max-width:100%!important;
    padding-left:14px!important;
    padding-right:14px!important;
  }
  #view-home > section:first-child{
    padding:24px 8px!important;
  }
  #ruleta #wheel,
  canvas#wheel{
    width:min(88vw,340px)!important;
    max-width:min(88vw,340px)!important;
  }
  #ruleta .relative.w-full{
    max-width:min(88vw,340px)!important;
  }
}
</style>`;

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
    html = html.replace(/<style id="rf-full-bleed">[\s\S]*?<\/style>/i, '');
    if (/<\/head>/i.test(html)) {
      html = html.replace(/<\/head>/i, CSS + '\n</head>');
      fs.writeFileSync(file, html, 'utf8');
      n++;
    }
  });
  console.log('[full-bleed] Layout pantalla completa en ' + n + ' paginas.');
}

if (require.main === module) run();
module.exports = { run };
