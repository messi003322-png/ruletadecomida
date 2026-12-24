'use strict';
const fs = require('fs');
const path = require('path');
const DIST = path.join(__dirname, '..', 'dist');

/* ─────────────────────────────────────────────────────────────
   Ruleta de Comida — Diseño 2026
   Limpio · Ordenado · Atractivo · Mobile-first
   ───────────────────────────────────────────────────────────── */
const CSS = `<style id="rf-total-redesign">
:root{
  --ink:#1a1f1c;
  --muted:#5c6b62;
  --soft:#8a9a90;
  --bg:#f4f2ee;
  --surface:#ffffff;
  --line:#e5e2db;
  --line-strong:#d4d0c8;
  --accent:#e85d04;
  --accent-dark:#c44d00;
  --accent-soft:#fff0e6;
  --green:#1b6b4a;
  --green-soft:#e8f5ef;
  --shadow:0 4px 24px rgba(26,31,28,.06);
  --shadow-lg:0 12px 40px rgba(26,31,28,.09);
  --radius:20px;
  --radius-sm:12px;
  --radius-pill:999px;
  --font:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
}
*,*::before,*::after{box-sizing:border-box}
html{
  background:var(--bg)!important;
  scroll-behavior:smooth;
  scroll-padding-top:88px;
  -webkit-text-size-adjust:100%;
}
body{
  margin:0!important;
  background:var(--bg)!important;
  color:var(--ink)!important;
  font-family:var(--font)!important;
  font-size:16px!important;
  line-height:1.65!important;
  -webkit-font-smoothing:antialiased;
  -moz-osx-font-smoothing:grayscale;
  overflow-x:hidden;
}
body::before,body::after{display:none!important}

/* ── Header ── */
header{
  position:sticky!important;
  top:0!important;
  z-index:100!important;
  background:rgba(255,255,255,.88)!important;
  border-bottom:1px solid var(--line)!important;
  box-shadow:0 1px 0 rgba(26,31,28,.03)!important;
  backdrop-filter:blur(16px) saturate(1.2)!important;
  -webkit-backdrop-filter:blur(16px) saturate(1.2)!important;
}
header .mx-auto{
  max-width:1200px!important;
  min-height:64px!important;
  padding:8px 20px!important;
  display:flex!important;
  align-items:center!important;
  justify-content:space-between!important;
  gap:12px!important;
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
  min-height:38px!important;
  padding:7px 14px!important;
  border-radius:var(--radius-pill)!important;
  color:var(--muted)!important;
  font-size:.875rem!important;
  font-weight:600!important;
  text-decoration:none!important;
  transition:background .18s,color .18s!important;
  white-space:nowrap!important;
}
header nav a:hover{
  background:var(--surface)!important;
  color:var(--ink)!important;
}
header nav a:last-child,
header a.bg-brand,
header .bg-orange-500,
header a.rounded-full:last-child{
  background:var(--accent)!important;
  color:#fff!important;
  font-weight:700!important;
  box-shadow:0 2px 8px rgba(232,93,4,.25)!important;
}
header nav a:last-child:hover{
  background:var(--accent-dark)!important;
  color:#fff!important;
}

/* ── Typography ── */
h1,h2,h3,h4{
  color:var(--ink)!important;
  letter-spacing:-.035em!important;
  line-height:1.12!important;
  font-weight:800!important;
}
h1{font-weight:900!important;letter-spacing:-.045em!important}
p{color:var(--muted)!important;line-height:1.7!important}
a{touch-action:manipulation}
button,input,select,textarea{font:inherit}
button{cursor:pointer;touch-action:manipulation}
button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{
  outline:3px solid rgba(232,93,4,.3)!important;
  outline-offset:2px!important;
}

/* ── Home layout ── */
#view-home{
  max-width:1200px!important;
  margin:0 auto!important;
  padding:20px 20px 72px!important;
}
#view-home>section:first-child{
  position:relative!important;
  isolation:isolate!important;
  max-width:100%!important;
  margin:8px auto 28px!important;
  padding:clamp(28px,4.5vw,52px)!important;
  border:1px solid var(--line)!important;
  border-radius:28px!important;
  background:var(--surface)!important;
  box-shadow:var(--shadow)!important;
  overflow:hidden!important;
}
#view-home>section:first-child::before,
#view-home>section:first-child::after{display:none!important}
#view-home h1{
  max-width:720px!important;
  margin:0 0 16px!important;
  font-size:clamp(2.4rem,5.2vw,4.2rem)!important;
  line-height:1.02!important;
}
#view-home h1 strong,
#view-home h1 span,
#view-home h1 [class*=orange],
#view-home h1 [class*=brand]{
  color:var(--accent)!important;
  -webkit-text-fill-color:var(--accent)!important;
  background:none!important;
}
#view-home h2{
  font-size:clamp(1.45rem,2.8vw,2rem)!important;
  letter-spacing:-.03em!important;
}
#view-home section{scroll-margin-top:92px}

/* ── Ruleta card ── */
#ruleta{
  max-width:1000px!important;
  margin:0 auto 32px!important;
  padding:clamp(20px,3vw,32px)!important;
  border:1px solid var(--line)!important;
  border-radius:24px!important;
  background:var(--surface)!important;
  box-shadow:var(--shadow)!important;
  filter:none!important;
}
#ruleta h2,#ruleta h3{text-align:center!important;margin-bottom:12px!important}
#ruleta #wheel{
  display:block!important;
  max-width:100%!important;
  border-radius:50%!important;
  background:#fff!important;
  box-shadow:
    0 0 0 6px #fff,
    0 0 0 7px var(--line-strong),
    0 16px 40px rgba(26,31,28,.12)!important;
}
#spinBtn,
button#spinBtn,
a#spinBtn{
  display:inline-flex!important;
  align-items:center!important;
  justify-content:center!important;
  gap:8px!important;
  min-width:200px!important;
  min-height:54px!important;
  padding:14px 28px!important;
  border:0!important;
  border-radius:14px!important;
  background:var(--accent)!important;
  color:#fff!important;
  font-size:1.05rem!important;
  font-weight:800!important;
  letter-spacing:-.01em!important;
  box-shadow:0 6px 20px rgba(232,93,4,.28)!important;
  transition:transform .18s,background .18s,box-shadow .18s!important;
}
#spinBtn:hover{
  background:var(--accent-dark)!important;
  transform:translateY(-2px)!important;
  box-shadow:0 10px 28px rgba(232,93,4,.32)!important;
}
#spinBtn:active{transform:translateY(0)!important}
#spinBtn:disabled{opacity:.7!important;cursor:wait!important;transform:none!important}

/* ── Result ── */
#result{
  display:none!important;
  margin:20px auto 0!important;
  max-width:640px!important;
  padding:22px!important;
  border:1px solid #f0d9c8!important;
  border-radius:18px!important;
  background:linear-gradient(145deg,#fff8f3,#fff)!important;
  box-shadow:var(--shadow)!important;
  filter:none!important;
  text-align:center!important;
}
#result.rf-result-visible{
  display:block!important;
  animation:rfIn .32s ease-out both;
}
#resultName{
  display:block!important;
  margin:6px 0!important;
  color:var(--accent-dark)!important;
  font-size:clamp(1.6rem,3.8vw,2.35rem)!important;
  font-weight:900!important;
  line-height:1.1!important;
  letter-spacing:-.04em!important;
}
#resultBadge{
  display:inline-flex!important;
  padding:5px 12px!important;
  border-radius:var(--radius-pill)!important;
  background:var(--accent-soft)!important;
  color:var(--accent)!important;
  font-size:.72rem!important;
  font-weight:800!important;
  text-transform:uppercase!important;
  letter-spacing:.06em!important;
}
#resultDesc{margin:8px auto!important;max-width:520px!important}
#resultTags{display:flex!important;justify-content:center!important;gap:8px!important;flex-wrap:wrap!important}
#resultTags span{
  padding:6px 12px!important;
  border-radius:var(--radius-pill)!important;
  background:#f5f3ef!important;
  color:var(--muted)!important;
  font-weight:650!important;
  font-size:.85rem!important;
}

/* ── Explore / cards ── */
#home-explore{
  max-width:1100px!important;
  margin:28px auto!important;
  padding:12px 0 24px!important;
}
#home-explore a,
.seo-card,
.rf-guide-step,
.card,
.seo-hub-grid>*{
  border:1px solid var(--line)!important;
  border-radius:16px!important;
  background:var(--surface)!important;
  box-shadow:var(--shadow)!important;
  transition:border-color .18s,box-shadow .18s,transform .18s!important;
}
#home-explore a:hover,
.seo-card:hover{
  border-color:#e0c4b0!important;
  box-shadow:var(--shadow-lg)!important;
  transform:translateY(-2px)!important;
}

/* ── Guide picker ── */
#rfSeparatedGuidePicker{
  max-width:1080px!important;
  margin:28px auto 48px!important;
  padding:0 4px 12px!important;
}
.rf-guide-step{
  padding:22px!important;
  margin:14px 0!important;
}
.rf-guide-step-title{
  font-size:1.05rem!important;
  font-weight:750!important;
  color:var(--ink)!important;
}
.rf-guide-option{
  min-height:40px!important;
  border:1px solid var(--line)!important;
  border-radius:10px!important;
  background:var(--surface)!important;
  color:var(--muted)!important;
  padding:9px 14px!important;
  font-weight:650!important;
  transition:background .15s,border-color .15s,color .15s!important;
}
.rf-guide-option:hover,
.rf-guide-option.is-active{
  background:var(--accent-soft)!important;
  border-color:#f0c4a0!important;
  color:var(--accent-dark)!important;
}
.rf-guide-city-search{
  min-height:46px!important;
  border:1px solid var(--line)!important;
  border-radius:12px!important;
  background:var(--surface)!important;
}

/* ── SEO hub ── */
.seo-hub{
  max-width:1120px!important;
  margin:0 auto!important;
  padding:40px 20px!important;
}
.seo-hub-grid{gap:14px!important}
.seo-card{
  padding:20px!important;
  color:var(--ink)!important;
  text-decoration:none!important;
}

/* ── Footer ── */
.rf-final-footer{
  margin-top:56px!important;
  background:#1a2420!important;
  color:#fff!important;
  border-radius:24px 24px 0 0!important;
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
  from{opacity:0;transform:translateY(10px) scale(.985)}
  to{opacity:1;transform:translateY(0) scale(1)}
}

/* ── Desktop refinements ── */
@media(min-width:768px){
  #view-home>section:first-child{
    display:flex!important;
    align-items:center!important;
    justify-content:space-between!important;
    gap:36px!important;
  }
  #home-explore{
    display:grid!important;
    grid-template-columns:repeat(3,minmax(0,1fr))!important;
    gap:14px!important;
  }
  .seo-hub-grid{
    display:grid!important;
    grid-template-columns:repeat(3,minmax(0,1fr))!important;
  }
}

/* ── Mobile ── */
@media(max-width:767px){
  html{scroll-padding-top:72px}
  body{font-size:15px!important}
  header .mx-auto{
    min-height:58px!important;
    padding:6px 12px!important;
  }
  header nav{
    gap:1px!important;
    padding:2px!important;
    max-width:100%!important;
    overflow-x:auto!important;
    scrollbar-width:none!important;
  }
  header nav::-webkit-scrollbar{display:none}
  header nav a{
    min-height:34px!important;
    padding:6px 10px!important;
    font-size:.78rem!important;
  }
  #view-home{
    width:100%!important;
    max-width:640px!important;
    padding:12px 14px 48px!important;
  }
  #view-home>section:first-child{
    display:block!important;
    margin:0 0 20px!important;
    padding:24px 18px!important;
    border-radius:20px!important;
  }
  #view-home h1{
    font-size:clamp(2.1rem,9.5vw,3rem)!important;
    max-width:14ch!important;
  }
  #ruleta{
    padding:16px!important;
    border-radius:18px!important;
    margin-bottom:24px!important;
  }
  #ruleta .relative.w-full{max-width:min(84vw,320px)!important}
  #ruleta #wheel{
    width:min(70vw,280px)!important;
    height:auto!important;
    aspect-ratio:1!important;
  }
  #spinBtn{
    width:100%!important;
    max-width:300px!important;
    min-width:0!important;
    min-height:50px!important;
  }
  #result{padding:16px!important}
  #home-explore{
    display:grid!important;
    grid-template-columns:repeat(2,minmax(0,1fr))!important;
    gap:10px!important;
    margin:16px auto!important;
  }
  #home-explore>a{
    min-width:0!important;
    padding:14px!important;
    border-radius:14px!important;
    font-size:.88rem!important;
  }
  #rfSeparatedGuidePicker{
    margin:20px auto 36px!important;
    padding:0!important;
  }
  .rf-guide-step{
    padding:16px!important;
    border-radius:14px!important;
    margin:10px 0!important;
  }
  .rf-guide-option{
    min-height:36px!important;
    padding:8px 10px!important;
    font-size:.8rem!important;
  }
  .seo-hub{padding:28px 14px!important}
  .seo-hub-grid{
    display:grid!important;
    grid-template-columns:repeat(2,minmax(0,1fr))!important;
    gap:10px!important;
  }
  .seo-card{
    padding:14px!important;
    border-radius:14px!important;
    font-size:.88rem!important;
  }
  .rf-final-footer{border-radius:20px 20px 0 0!important}
}

@media(max-width:390px){
  header nav a{padding:5px 8px!important;font-size:.72rem!important}
  #view-home{padding-left:10px!important;padding-right:10px!important}
  #ruleta #wheel{width:min(66vw,240px)!important}
}

@media(prefers-reduced-motion:reduce){
  *,*::before,*::after{
    scroll-behavior:auto!important;
    animation-duration:.01ms!important;
    transition-duration:.01ms!important;
  }
}
</style>`;

const SCRIPT = `<script id="rf-roulette-result-reliable">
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
    html = html.replace(/<style id="rf-total-redesign">[\s\S]*?<\/style>/i, '');
    html = html.replace(/<style id="rf-clean-layout">[\s\S]*?<\/style>/i, '');
    html = html.replace(/<style id="rf-home-visual-refresh">[\s\S]*?<\/style>/i, '');
    html = html.replace(/<script id="rf-roulette-result-reliable">[\s\S]*?<\/script>/i, '');
    html = html.replace(/<\/head\s*>/i, CSS + '\n</head>');
    if (path.relative(DIST, file).replace(/\\/g, '/') === 'index.html') {
      html = html.replace(/<\/body\s*>/i, SCRIPT + '\n</body>');
    }
    fs.writeFileSync(file, html, 'utf8');
    pages++;
  });
  console.log('[total-redesign] Diseño limpio 2026 aplicado a ' + pages + ' páginas.');
}

if (require.main === module) run();
module.exports = { run };
