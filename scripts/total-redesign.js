'use strict';
const fs = require('fs');
const path = require('path');
const DIST = path.join(__dirname, '..', 'dist');

/* ─────────────────────────────────────────────────────────────
   Ruleta de Comida — Fix layout + diseño limpio
   Corrige el grid roto en móvil y mejora el aspecto general
   ───────────────────────────────────────────────────────────── */
const CSS = `<style id=\"rf-total-redesign\">
:root{
  --ink:#1a1f1c;
  --muted:#5c6b62;
  --bg:#f7f5f2;
  --surface:#ffffff;
  --line:#e8e4de;
  --line-strong:#d6d1c9;
  --accent:#e85d04;
  --accent-dark:#c44d00;
  --accent-soft:#fff0e6;
  --shadow:0 4px 20px rgba(26,31,28,.06);
  --shadow-lg:0 10px 36px rgba(26,31,28,.1);
  --radius:18px;
  --radius-sm:12px;
  --radius-pill:999px;
  --font:Inter,ui-sans-serif,system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;
}
*,*::before,*::after{box-sizing:border-box}
html{
  background:var(--bg)!important;
  scroll-behavior:smooth;
  scroll-padding-top:88px;
}
body{
  margin:0!important;
  background:var(--bg)!important;
  color:var(--ink)!important;
  font-family:var(--font)!important;
  font-size:16px!important;
  line-height:1.65!important;
  -webkit-font-smoothing:antialiased;
  overflow-x:hidden!important;
}
body::before,body::after{display:none!important}

/* Header */
header{
  position:sticky!important;
  top:0!important;
  z-index:100!important;
  background:rgba(255,255,255,.92)!important;
  border-bottom:1px solid var(--line)!important;
  box-shadow:none!important;
  backdrop-filter:blur(14px)!important;
  -webkit-backdrop-filter:blur(14px)!important;
}
header .mx-auto{
  max-width:1200px!important;
  min-height:60px!important;
  padding:8px 16px!important;
}
header nav{
  display:flex!important;
  align-items:center!important;
  gap:2px!important;
  padding:3px!important;
  border:1px solid var(--line)!important;
  border-radius:var(--radius-pill)!important;
  background:var(--bg)!important;
}
header nav a{
  display:inline-flex!important;
  align-items:center!important;
  justify-content:center!important;
  min-height:36px!important;
  padding:6px 12px!important;
  border-radius:var(--radius-pill)!important;
  color:var(--muted)!important;
  font-size:.85rem!important;
  font-weight:600!important;
  text-decoration:none!important;
  white-space:nowrap!important;
  transition:background .15s,color .15s!important;
}
header nav a:hover{background:var(--surface)!important;color:var(--ink)!important}
header nav a:last-child,
header a.bg-brand,
header .bg-orange-500,
header a.rounded-full:last-child{
  background:var(--accent)!important;
  color:#fff!important;
  font-weight:700!important;
  box-shadow:0 2px 8px rgba(232,93,4,.22)!important;
}
header nav a:last-child:hover{background:var(--accent-dark)!important;color:#fff!important}

/* Typography */
h1,h2,h3,h4{
  color:var(--ink)!important;
  letter-spacing:-.03em!important;
  line-height:1.15!important;
  font-weight:800!important;
}
h1{font-weight:900!important}
p{color:var(--muted)!important;line-height:1.7!important}
a,button{touch-action:manipulation}
button{cursor:pointer}
button:focus-visible,a:focus-visible,input:focus-visible{
  outline:3px solid rgba(232,93,4,.28)!important;
  outline-offset:2px!important;
}

/* Home */
#view-home{
  max-width:1200px!important;
  margin:0 auto!important;
  padding:16px 16px 64px!important;
  display:block!important;
  width:100%!important;
}
#view-home>section:first-child{
  position:relative!important;
  max-width:100%!important;
  margin:8px auto 24px!important;
  padding:clamp(24px,4vw,48px)!important;
  border:1px solid var(--line)!important;
  border-radius:24px!important;
  background:var(--surface)!important;
  box-shadow:var(--shadow)!important;
  overflow:hidden!important;
  display:block!important;
}
#view-home>section:first-child::before,
#view-home>section:first-child::after{display:none!important}
#view-home h1{
  max-width:720px!important;
  margin:0 0 14px!important;
  font-size:clamp(2.2rem,5vw,3.8rem)!important;
  line-height:1.05!important;
}
#view-home h1 strong,
#view-home h1 span,
#view-home h1 [class*=orange],
#view-home h1 [class*=brand]{
  color:var(--accent)!important;
  -webkit-text-fill-color:var(--accent)!important;
  background:none!important;
}
#view-home h2{font-size:clamp(1.4rem,2.6vw,1.9rem)!important}
#view-home section{scroll-margin-top:88px}

/* Ruleta */
#ruleta{
  max-width:960px!important;
  margin:0 auto 28px!important;
  padding:clamp(16px,3vw,28px)!important;
  border:1px solid var(--line)!important;
  border-radius:22px!important;
  background:var(--surface)!important;
  box-shadow:var(--shadow)!important;
  filter:none!important;
  display:block!important;
  width:100%!important;
}
#ruleta h2,#ruleta h3{text-align:center!important}
#ruleta #wheel{
  display:block!important;
  max-width:100%!important;
  border-radius:50%!important;
  background:#fff!important;
  box-shadow:0 0 0 5px #fff,0 0 0 6px var(--line-strong),0 12px 32px rgba(26,31,28,.1)!important;
}
#spinBtn,button#spinBtn,a#spinBtn{
  display:inline-flex!important;
  align-items:center!important;
  justify-content:center!important;
  gap:8px!important;
  min-width:180px!important;
  min-height:52px!important;
  padding:12px 24px!important;
  border:0!important;
  border-radius:14px!important;
  background:var(--accent)!important;
  color:#fff!important;
  font-size:1.02rem!important;
  font-weight:800!important;
  box-shadow:0 6px 18px rgba(232,93,4,.25)!important;
  transition:transform .15s,background .15s!important;
}
#spinBtn:hover{background:var(--accent-dark)!important;transform:translateY(-1px)!important}
#spinBtn:disabled{opacity:.7!important;cursor:wait!important;transform:none!important}

/* Result */
#result{
  display:none!important;
  margin:18px auto 0!important;
  max-width:600px!important;
  padding:20px!important;
  border:1px solid #f0d9c8!important;
  border-radius:16px!important;
  background:linear-gradient(145deg,#fff8f3,#fff)!important;
  text-align:center!important;
}
#result.rf-result-visible{display:block!important;animation:rfIn .3s ease-out both}
#resultName{
  display:block!important;
  margin:6px 0!important;
  color:var(--accent-dark)!important;
  font-size:clamp(1.5rem,3.5vw,2.2rem)!important;
  font-weight:900!important;
  line-height:1.1!important;
}
#resultBadge{
  display:inline-flex!important;
  padding:4px 10px!important;
  border-radius:var(--radius-pill)!important;
  background:var(--accent-soft)!important;
  color:var(--accent)!important;
  font-size:.7rem!important;
  font-weight:800!important;
  text-transform:uppercase!important;
  letter-spacing:.05em!important;
}

/* ═══════════════════════════════════════════
   FIX CRÍTICO: #home-explore NO debe ser grid
   El grid va en el contenedor de tarjetas interno
   ═══════════════════════════════════════════ */
#home-explore{
  display:block!important;
  max-width:1100px!important;
  width:100%!important;
  margin:24px auto!important;
  padding:24px 0!important;
  grid-template-columns:none!important;
}
#home-explore > *{
  max-width:100%!important;
  width:100%!important;
}
#home-explore .mx-auto,
#home-explore [class*=\"max-w\"]{
  max-width:100%!important;
  width:100%!important;
}
#home-explore .max-w-2xl{
  max-width:100%!important;
  width:100%!important;
}
/* Grid de tarjetas interno */
#home-explore .grid,
#home-explore [class*=\"grid-cols\"]{
  display:grid!important;
  grid-template-columns:repeat(2,minmax(0,1fr))!important;
  gap:12px!important;
  width:100%!important;
  max-width:100%!important;
}
@media(min-width:640px){
  #home-explore .grid,
  #home-explore [class*=\"grid-cols\"]{
    grid-template-columns:repeat(2,minmax(0,1fr))!important;
  }
}
@media(min-width:1024px){
  #home-explore .grid,
  #home-explore [class*=\"grid-cols\"]{
    grid-template-columns:repeat(3,minmax(0,1fr))!important;
  }
}

/* Tarjetas */
#home-explore a,
.seo-card,
.rf-guide-step,
.card{
  border:1px solid var(--line)!important;
  border-radius:16px!important;
  background:var(--surface)!important;
  box-shadow:var(--shadow)!important;
  transition:border-color .15s,box-shadow .15s,transform .15s!important;
  min-width:0!important;
  width:100%!important;
  overflow:hidden!important;
  word-break:normal!important;
  overflow-wrap:break-word!important;
  white-space:normal!important;
  writing-mode:horizontal-tb!important;
}
#home-explore a:hover,
.seo-card:hover{
  border-color:#e0c4b0!important;
  box-shadow:var(--shadow-lg)!important;
  transform:translateY(-2px)!important;
}
#home-explore a p,
#home-explore a span,
#home-explore a strong,
.seo-card p,
.seo-card span{
  white-space:normal!important;
  word-break:normal!important;
  overflow-wrap:break-word!important;
}

/* Guide picker */
#rfSeparatedGuidePicker{
  display:block!important;
  max-width:1080px!important;
  width:100%!important;
  margin:24px auto 40px!important;
  padding:0 4px!important;
  grid-template-columns:none!important;
}
.rf-guide-step{
  padding:18px!important;
  margin:12px 0!important;
  border:1px solid var(--line)!important;
  border-radius:16px!important;
  background:var(--surface)!important;
  width:100%!important;
  max-width:100%!important;
}
.rf-guide-step-title{font-size:1.05rem!important;font-weight:750!important;color:var(--ink)!important}
.rf-guide-option{
  min-height:40px!important;
  border:1px solid var(--line)!important;
  border-radius:10px!important;
  background:var(--surface)!important;
  color:var(--muted)!important;
  padding:8px 12px!important;
  font-weight:650!important;
}
.rf-guide-option:hover,
.rf-guide-option.is-active{
  background:var(--accent-soft)!important;
  border-color:#f0c4a0!important;
  color:var(--accent-dark)!important;
}
.rf-guide-city-search{
  min-height:44px!important;
  border:1px solid var(--line)!important;
  border-radius:12px!important;
  background:var(--surface)!important;
  width:100%!important;
}

/* SEO hub */
.seo-hub{
  display:block!important;
  max-width:1120px!important;
  width:100%!important;
  margin:0 auto!important;
  padding:36px 16px!important;
  grid-template-columns:none!important;
}
.seo-hub-grid{
  display:grid!important;
  grid-template-columns:repeat(2,minmax(0,1fr))!important;
  gap:12px!important;
  width:100%!important;
}
@media(min-width:768px){
  .seo-hub-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important}
}
.seo-card{
  padding:16px!important;
  color:var(--ink)!important;
  text-decoration:none!important;
  min-width:0!important;
}

/* Footer */
.rf-final-footer{
  margin-top:48px!important;
  background:#1a2420!important;
  color:#fff!important;
  border-radius:20px 20px 0 0!important;
}
.rf-final-footer p,
.rf-final-footer a{color:rgba(255,255,255,.72)!important}
.rf-final-footer a:hover{color:#ffb380!important}

input,select,textarea{
  max-width:100%;
  border-color:var(--line)!important;
  border-radius:11px!important;
  background:var(--surface)!important;
}

@keyframes rfIn{
  from{opacity:0;transform:translateY(8px)}
  to{opacity:1;transform:translateY(0)}
}

/* Desktop hero side-by-side */
@media(min-width:900px){
  #view-home>section:first-child{
    display:flex!important;
    align-items:center!important;
    justify-content:space-between!important;
    gap:32px!important;
  }
}

/* Mobile */
@media(max-width:767px){
  html{scroll-padding-top:70px}
  body{font-size:15px!important}
  header .mx-auto{min-height:56px!important;padding:6px 10px!important}
  header nav{
    gap:1px!important;
    padding:2px!important;
    max-width:100%!important;
    overflow-x:auto!important;
    scrollbar-width:none!important;
  }
  header nav::-webkit-scrollbar{display:none}
  header nav a{
    min-height:32px!important;
    padding:5px 9px!important;
    font-size:.76rem!important;
  }
  #view-home{
    padding:10px 12px 40px!important;
    max-width:100%!important;
    width:100%!important;
  }
  #view-home>section:first-child{
    display:block!important;
    margin:0 0 16px!important;
    padding:22px 16px!important;
    border-radius:18px!important;
  }
  #view-home h1{
    font-size:clamp(1.9rem,8.5vw,2.7rem)!important;
  }
  #ruleta{
    padding:14px!important;
    border-radius:16px!important;
    margin-bottom:20px!important;
  }
  #ruleta .relative.w-full{max-width:min(86vw,300px)!important}
  #ruleta #wheel{
    width:min(72vw,280px)!important;
    height:auto!important;
    aspect-ratio:1!important;
  }
  #spinBtn{
    width:100%!important;
    max-width:280px!important;
    min-width:0!important;
    min-height:48px!important;
  }
  #home-explore{
    display:block!important;
    padding:16px 0!important;
    margin:16px auto!important;
    max-width:100%!important;
  }
  #home-explore .grid,
  #home-explore [class*=\"grid-cols\"]{
    grid-template-columns:1fr 1fr!important;
    gap:10px!important;
  }
  #home-explore a{
    padding:14px!important;
    border-radius:14px!important;
    font-size:.9rem!important;
  }
  #rfSeparatedGuidePicker{
    margin:16px auto 28px!important;
  }
  .rf-guide-step{
    padding:14px!important;
    border-radius:14px!important;
  }
  .seo-hub{padding:24px 12px!important}
  .seo-hub-grid{
    grid-template-columns:1fr 1fr!important;
    gap:10px!important;
  }
  .seo-card{padding:12px!important;border-radius:12px!important;font-size:.88rem!important}
  .rf-final-footer{border-radius:16px 16px 0 0!important}
}

@media(max-width:400px){
  #home-explore .grid,
  #home-explore [class*=\"grid-cols\"],
  .seo-hub-grid{
    grid-template-columns:1fr!important;
  }
  header nav a{padding:5px 7px!important;font-size:.72rem!important}
}

@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{
    scroll-behavior:auto!important;
    animation-duration:.01ms!important;
    transition-duration:.01ms!important;
  }
}
</style>`;

const SCRIPT = `<script id=\"rf-roulette-result-reliable\">
(function(){
  function showResult(){
    var el=document.getElementById('result');
    if(el){el.classList.add('rf-result-visible');el.style.display='block';}
  }
  document.addEventListener('DOMContentLoaded',function(){
    var btn=document.getElementById('spinBtn');
    if(btn)btn.addEventListener('click',function(){setTimeout(showResult,2200);});
  });
})();
</script>`;

function walk(dir, cb) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, cb);
    else if (/\.html$/i.test(e.name)) cb(p);
  }
}

function run() {
  if (!fs.existsSync(DIST)) throw new Error('No existe dist/. Ejecuta el build antes del rediseño.');
  let pages = 0;
  walk(DIST, (file) => {
    let html = fs.readFileSync(file, 'utf8');
    html = html.replace(/<style id=\"rf-total-redesign\">[\\s\\S]*?<\\/style>/i, '');
    html = html.replace(/<style id=\"rf-clean-layout\">[\\s\\S]*?<\\/style>/i, '');
    html = html.replace(/<style id=\"rf-home-visual-refresh\">[\\s\\S]*?<\\/style>/i, '');
    html = html.replace(/<script id=\"rf-roulette-result-reliable\">[\\s\\S]*?<\\/script>/i, '');
    html = html.replace(/<\\/head\\s*>/i, CSS + '\\n</head>');
    if (path.relative(DIST, file).replace(/\\\\/g, '/') === 'index.html') {
      html = html.replace(/<\\/body\\s*>/i, SCRIPT + '\\n</body>');
    }
    fs.writeFileSync(file, html, 'utf8');
    pages++;
  });
  console.log('[total-redesign] Layout móvil arreglado + diseño limpio en ' + pages + ' páginas.');
}

if (require.main === module) run();
module.exports = { run };
