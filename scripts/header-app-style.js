'use strict';
/**
 * Header estilo app:
 * [logo oficial] Ruleta de Comida  |  [Girar] [menu]
 * En homepage: sin barra de Accesos rápidos (versión simple)
 * En resto de páginas: con Accesos rápidos
 */
const fs = require('fs');
const path = require('path');
const DIST = path.join(__dirname, '..', 'dist');

const CSS = `<style id="rf-header-app-style">
/* Ocultar nav superior de momentos y header viejo */
#rf-momentos-equilibrados{display:none!important}
header.sticky,
header.rf-old-header{
  /* lo reemplazamos visualmente */
}

/* Nuevo header fijo */
.rf-app-header{
  position:sticky!important;
  top:0!important;
  z-index:300!important;
  width:100%!important;
  background:#fff!important;
  border-bottom:1px solid #eee9e2!important;
  box-shadow:0 1px 0 rgba(0,0,0,.03)!important;
}
.rf-app-header-inner{
  display:flex!important;
  align-items:center!important;
  justify-content:space-between!important;
  gap:10px!important;
  max-width:1200px!important;
  margin:0 auto!important;
  padding:10px 14px!important;
}
.rf-app-brand{
  display:flex!important;
  align-items:center!important;
  gap:10px!important;
  text-decoration:none!important;
  min-width:0!important;
  flex:1!important;
}
.rf-app-brand img{
  width:42px!important;
  height:42px!important;
  border-radius:50%!important;
  object-fit:cover!important;
  flex-shrink:0!important;
  box-shadow:0 2px 8px rgba(0,0,0,.08)!important;
}
.rf-app-brand-name{
  font-size:1.05rem!important;
  font-weight:800!important;
  color:#151a17!important;
  letter-spacing:-.03em!important;
  white-space:nowrap!important;
  overflow:hidden!important;
  text-overflow:ellipsis!important;
  line-height:1.15!important;
}
.rf-app-actions{
  display:flex!important;
  align-items:center!important;
  gap:8px!important;
  flex-shrink:0!important;
}
.rf-app-girar{
  display:inline-flex!important;
  align-items:center!important;
  justify-content:center!important;
  min-height:40px!important;
  padding:8px 18px!important;
  border:0!important;
  border-radius:999px!important;
  background:linear-gradient(135deg,#ff4d12,#ff6a2b)!important;
  color:#fff!important;
  font-size:.95rem!important;
  font-weight:800!important;
  text-decoration:none!important;
  box-shadow:0 6px 16px rgba(255,77,18,.28)!important;
  cursor:pointer!important;
}
.rf-app-girar:hover{filter:brightness(1.05)!important;color:#fff!important}
.rf-app-menu-btn{
  display:inline-flex!important;
  align-items:center!important;
  justify-content:center!important;
  width:40px!important;
  height:40px!important;
  border:1px solid #ebe6df!important;
  border-radius:999px!important;
  background:#fff!important;
  color:#1a1f1c!important;
  cursor:pointer!important;
  padding:0!important;
}
.rf-app-menu-btn svg{width:18px;height:18px}

/* Accesos rapidos debajo del header (ocultos en homepage) */
.rf-app-quick{
  display:flex!important;
  align-items:center!important;
  gap:8px!important;
  flex-wrap:nowrap!important;
  overflow-x:auto!important;
  scrollbar-width:none!important;
  max-width:1200px!important;
  margin:0 auto!important;
  padding:8px 14px 12px!important;
  background:#fff!important;
  border-bottom:1px solid #f0ebe4!important;
}
.rf-app-quick::-webkit-scrollbar{display:none}
.rf-app-quick-label{
  flex-shrink:0!important;
  font-size:.82rem!important;
  font-weight:600!important;
  color:#8a928c!important;
  white-space:nowrap!important;
}
.rf-app-quick a{
  flex-shrink:0!important;
  display:inline-flex!important;
  align-items:center!important;
  gap:6px!important;
  min-height:34px!important;
  padding:6px 12px!important;
  border:1px solid #ebe6df!important;
  border-radius:999px!important;
  background:#fff!important;
  color:#2a322e!important;
  font-size:.82rem!important;
  font-weight:650!important;
  text-decoration:none!important;
  white-space:nowrap!important;
}
.rf-app-quick a:hover{
  border-color:#ffc4a8!important;
  background:#fff6f1!important;
  color:#d93d00!important;
}
/* Homepage: sin accesos rápidos */
body.rf-home .rf-app-quick,
html.rf-home .rf-app-quick{
  display:none!important;
}

/* Drawer menu */
.rf-app-drawer-backdrop{
  display:none;
  position:fixed;
  inset:0;
  background:rgba(0,0,0,.35);
  z-index:400;
}
.rf-app-drawer-backdrop.is-open{display:block}
.rf-app-drawer{
  position:fixed;
  top:0;
  right:0;
  width:min(320px,88vw);
  height:100%;
  background:#fff;
  z-index:410;
  transform:translateX(105%);
  transition:transform .25s ease;
  padding:20px 18px;
  box-shadow:-8px 0 30px rgba(0,0,0,.12);
  overflow-y:auto;
}
.rf-app-drawer.is-open{transform:translateX(0)}
.rf-app-drawer a{
  display:block;
  padding:12px 10px;
  border-radius:12px;
  color:#1a1f1c;
  font-weight:650;
  text-decoration:none;
  margin-bottom:4px;
}
.rf-app-drawer a:hover{background:#f7f5f2}
.rf-app-drawer-title{
  font-size:.75rem;
  font-weight:700;
  letter-spacing:.06em;
  text-transform:uppercase;
  color:#8a928c;
  margin:16px 0 8px;
}

/* Ocultar elementos viejos del header original sin romper layout */
header.sticky .mx-auto > nav,
header.sticky nav{
  display:none!important;
}
header.sticky{
  /* dejamos el header original oculto visualmente; el nuevo lo sustituye */
  display:none!important;
}

@media(min-width:900px){
  .rf-app-header-inner{padding:12px 24px!important}
  .rf-app-quick{padding:10px 24px 14px!important}
  .rf-app-brand-name{font-size:1.12rem!important}
}
</style>`;

function buildHeaderHtml(isHome) {
  const quick = isHome ? '' : `\n  <div class="rf-app-quick" aria-label="Accesos rápidos">\n    <span class="rf-app-quick-label">Accesos rápidos:</span>\n    <a href="/desayuno/">☕ Desayunar</a>\n    <a href="/almuerzo/">🍽️ Almorzar</a>\n    <a href="/merienda/">🧁 Merendar</a>\n    <a href="/cena/">🌙 Cenar</a>\n  </div>`;
  return `\n<div class="rf-app-header" id="rfAppHeader">\n  <div class="rf-app-header-inner">\n    <a class="rf-app-brand" href="/">\n      <img src="/logo.png" alt="Ruleta de Comida" width="42" height="42" decoding="async">\n      <span class="rf-app-brand-name">Ruleta de Comida</span>\n    </a>\n    <div class="rf-app-actions">\n      <a class="rf-app-girar" href="/#ruleta" id="rfAppGirar">Girar</a>\n      <button type="button" class="rf-app-menu-btn" id="rfAppMenuBtn" aria-label="Abrir menú">\n        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">\n          <path d="M4 7h16M4 12h16M4 17h16"/>\n        </svg>\n      </button>\n    </div>\n  </div>${quick}\n</div>\n<div class="rf-app-drawer-backdrop" id="rfAppDrawerBackdrop"></div>\n<nav class="rf-app-drawer" id="rfAppDrawer" aria-label="Menú">\n  <div class="rf-app-drawer-title">Navegación</div>\n  <a href="/">Inicio</a>\n  <a href="/#ruleta">Girar ruleta</a>\n  <a href="/cena/">Qué cenar</a>\n  <div class="rf-app-drawer-title">Momentos</div>\n  <a href="/desayuno/">Desayunar</a>\n  <a href="/almuerzo/">Almorzar</a>\n  <a href="/merienda/">Merendar</a>\n  <a href="/cena/">Cenar</a>\n  <div class="rf-app-drawer-title">Ciudades</div>\n  <a href="/madrid/">Madrid</a>\n  <a href="/barcelona/">Barcelona</a>\n  <a href="/valencia/">Valencia</a>\n  <a href="/sevilla/">Sevilla</a>\n  <a href="/malaga/">Málaga</a>\n  <a href="/bilbao/">Bilbao</a>\n</nav>\n`;
}

const SCRIPT = `<script id="rf-header-app-script">
(function(){
  function wire(){
    var btn=document.getElementById('rfAppMenuBtn');
    var drawer=document.getElementById('rfAppDrawer');
    var back=document.getElementById('rfAppDrawerBackdrop');
    if(!btn||!drawer||!back) return;
    function open(){drawer.classList.add('is-open');back.classList.add('is-open');document.body.style.overflow='hidden';}
    function close(){drawer.classList.remove('is-open');back.classList.remove('is-open');document.body.style.overflow='';}
    btn.addEventListener('click',function(){
      if(drawer.classList.contains('is-open')) close(); else open();
    });
    back.addEventListener('click',close);
    drawer.querySelectorAll('a').forEach(function(a){a.addEventListener('click',close);});
    var girar=document.getElementById('rfAppGirar');
    if(girar){
      girar.addEventListener('click',function(e){
        var target=document.getElementById('ruleta')||document.getElementById('spinBtn');
        if(target){
          e.preventDefault();
          target.scrollIntoView({behavior:'smooth',block:'center'});
          var spin=document.getElementById('spinBtn');
          if(spin) setTimeout(function(){spin.focus();},400);
        }
      });
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',wire);
  else wire();
})();
</script>`;

function walk(dir, cb) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, cb);
    else if (/\.html$/i.test(e.name)) cb(p);
  }
}

function isHomepage(file) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  return rel === 'index.html' || rel === './index.html';
}

function run() {
  if (!fs.existsSync(DIST)) throw new Error('No existe dist/');
  let n = 0;
  walk(DIST, (file) => {
    let html = fs.readFileSync(file, 'utf8');
    html = html.replace(/<style id="rf-header-app-style">[\\s\\S]*?<\\/style>/i, '');
    html = html.replace(/<script id="rf-header-app-script">[\\s\\S]*?<\\/script>/i, '');
    html = html.replace(/<div class="rf-app-header"[\\s\\S]*?<\\/nav>\\s*/i, '');

    const home = isHomepage(file);
    if (home) {
      // Marcar body/html para CSS
      html = html.replace(/<html([^>]*)>/i, (m, attrs) => {
        if (/\\bclass=/.test(attrs)) return m.replace(/class=(["'])([^"']*)\\1/, (mm, q, c) => 'class=' + q + c + ' rf-home' + q);
        return '<html' + attrs + ' class="rf-home">';
      });
      html = html.replace(/<body([^>]*)>/i, (m, attrs) => {
        if (/\\bclass=/.test(attrs)) return m.replace(/class=(["'])([^"']*)\\1/, (mm, q, c) => 'class=' + q + c + ' rf-home' + q);
        return '<body' + attrs + ' class="rf-home">';
      });
    }

    if (/<\\/head>/i.test(html)) {
      html = html.replace(/<\\/head>/i, CSS + '\\n</head>');
    }

    const headerHtml = buildHeaderHtml(home);

    if (html.includes('id="rfAppHeader"')) {
      // already
    } else if (/<body[^>]*>/i.test(html)) {
      html = html.replace(/<body[^>]*>/i, (m) => m + '\\n' + headerHtml);
    }

    if (/<\\/body>/i.test(html) && !html.includes('rf-header-app-script')) {
      html = html.replace(/<\\/body>/i, SCRIPT + '\\n</body>');
    }

    fs.writeFileSync(file, html, 'utf8');
    n++;
  });
  console.log('[header-app-style] Header estilo app en ' + n + ' páginas (homepage simple sin accesos rápidos).');
}

if (require.main === module) run();
module.exports = { run };
