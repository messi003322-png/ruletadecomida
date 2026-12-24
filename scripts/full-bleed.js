'use strict';
/**
 * Full-bleed estilo "Seguimos dándole vueltas":
 * sin gris alrededor, contenido relleno, ruleta entera.
 */
const fs = require('fs');
const path = require('path');
const DIST = path.join(__dirname, '..', 'dist');

const CSS = `<style id="rf-full-bleed">
/* Fondo blanco total — anula capas grises previas */
html, body{
  width:100%!important;
  max-width:100%!important;
  margin:0!important;
  padding:0!important;
  overflow-x:hidden!important;
  background:#ffffff!important;
}
body{
  background:#fff!important;
  min-height:100vh!important;
}
:root{
  --rf-bg:#ffffff!important;
  --bg:#ffffff!important;
  --canvas:#ffffff!important;
  --paper:#ffffff!important;
}

/* Contenedores al 100% */
main,
#view-home,
.seo-hub,
.rf-guide-picker{
  width:100%!important;
  max-width:100%!important;
  margin:0!important;
  padding-left:0!important;
  padding-right:0!important;
  box-sizing:border-box!important;
  background:transparent!important;
}
#view-home{
  padding-top:0!important;
  padding-bottom:32px!important;
}

/* HERO: ocupa todo el ancho como rf-decision-cta */
#view-home > section:first-child{
  width:100%!important;
  max-width:100%!important;
  margin:0!important;
  padding:28px 18px 32px!important;
  border:none!important;
  border-radius:0!important;
  box-shadow:none!important;
  background:linear-gradient(165deg,#fff8f2 0%,#ffffff 45%,#fff5ee 100%)!important;
  overflow:visible!important;
}
#view-home > section:first-child::before,
#view-home > section:first-child::after{
  display:none!important;
}
#view-home h1{
  max-width:100%!important;
  margin-left:0!important;
  margin-right:0!important;
}

/* RULETA: ancha, sin card, sin recorte */
#ruleta{
  width:100%!important;
  max-width:100%!important;
  margin:0!important;
  padding:12px 12px 28px!important;
  border:none!important;
  border-radius:0!important;
  box-shadow:none!important;
  background:transparent!important;
  overflow:visible!important;
  filter:none!important;
}
#ruleta *{
  overflow:visible!important;
}
#ruleta .relative.w-full,
#ruleta [class*="max-w"]{
  max-width:min(94vw,380px)!important;
  width:min(94vw,380px)!important;
  margin:0 auto!important;
  overflow:visible!important;
}
#ruleta #wheel,
canvas#wheel{
  display:block!important;
  width:min(90vw,360px)!important;
  max-width:min(90vw,360px)!important;
  height:auto!important;
  aspect-ratio:1 / 1!important;
  margin:8px auto 12px!important;
  border-radius:50%!important;
  overflow:visible!important;
  box-shadow:
    0 0 0 5px #fff,
    0 0 0 7px #e8e4de,
    0 14px 36px rgba(15,20,18,.12)!important;
}

/* Secciones internas con padding lateral suave */
#home-explore,
#rfSeparatedGuidePicker,
.seo-hub,
.rf-decision-cta,
#rf-decision-cta{
  width:100%!important;
  max-width:100%!important;
  box-sizing:border-box!important;
  padding-left:14px!important;
  padding-right:14px!important;
}

/* Decision CTA ya está bien: reforzar que ocupe ancho */
.rf-decision-cta,
#rf-decision-cta{
  margin-left:0!important;
  margin-right:0!important;
}
.rf-decision-cta-inner{
  width:100%!important;
  max-width:100%!important;
  margin:0!important;
  border-radius:20px!important;
}

header{
  width:100%!important;
  background:#fff!important;
}
header .mx-auto{
  max-width:100%!important;
  width:100%!important;
  padding-left:14px!important;
  padding-right:14px!important;
}

.rf-final-footer{
  width:100%!important;
  max-width:100%!important;
  border-radius:0!important;
  margin-top:24px!important;
}

/* Quitar márgenes de cards flotantes en mobile */
@media(max-width:767px){
  #view-home > section:first-child{
    padding:22px 14px 20px!important;
  }
  #ruleta{
    padding:8px 8px 24px!important;
  }
  #ruleta #wheel,
  canvas#wheel{
    width:min(86vw,320px)!important;
    max-width:min(86vw,320px)!important;
  }
  #ruleta .relative.w-full{
    max-width:min(86vw,320px)!important;
  }
  #spinBtn{
    width:100%!important;
    max-width:100%!important;
  }
  /* Menos aire gris arriba del todo */
  body > div:first-of-type,
  .top-bar,
  [class*="meal-bar"]{
    margin:0!important;
  }
}

@media(min-width:900px){
  #view-home > section:first-child{
    display:flex!important;
    align-items:center!important;
    justify-content:space-between!important;
    gap:40px!important;
    padding:40px 48px!important;
  }
  #ruleta #wheel,
  canvas#wheel{
    width:400px!important;
    max-width:400px!important;
  }
  #ruleta .relative.w-full{
    max-width:420px!important;
  }
  main,#view-home{
    padding-left:0!important;
    padding-right:0!important;
  }
  #home-explore,
  #rfSeparatedGuidePicker,
  .seo-hub{
    max-width:1120px!important;
    margin-left:auto!important;
    margin-right:auto!important;
    padding-left:24px!important;
    padding-right:24px!important;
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
    // Inyectar al FINAL del head para ganar a otras capas CSS
    if (/<\/head>/i.test(html)) {
      html = html.replace(/<\/head>/i, CSS + '\n</head>');
      fs.writeFileSync(file, html, 'utf8');
      n++;
    }
  });
  console.log('[full-bleed] Estilo relleno sin gris en ' + n + ' paginas.');
}

if (require.main === module) run();
module.exports = { run };
