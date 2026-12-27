'use strict';
/**
 * Header simple:
 * [logo] Ruleta de Comida  |  [Girar]
 * Sin boton menu (hamburguesa)
 * Homepage: sin accesos rapidos
 */
const fs = require('fs');
const path = require('path');
const DIST = path.join(__dirname, '..', 'dist');

const CSS = [
  '<style id="rf-header-app-style">',
  '#rf-momentos-equilibrados{display:none!important}',
  'header.sticky,header.rf-old-header{display:none!important}',
  '.rf-app-header{position:sticky!important;top:0!important;z-index:300!important;width:100%!important;background:#fff!important;border-bottom:1px solid #eee9e2!important;box-shadow:0 1px 0 rgba(0,0,0,.03)!important}',
  '.rf-app-header-inner{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:10px!important;max-width:1200px!important;margin:0 auto!important;padding:10px 14px!important}',
  '.rf-app-brand{display:flex!important;align-items:center!important;gap:10px!important;text-decoration:none!important;min-width:0!important;flex:1!important}',
  '.rf-app-brand img{width:42px!important;height:42px!important;border-radius:50%!important;object-fit:cover!important;flex-shrink:0!important;box-shadow:0 2px 8px rgba(0,0,0,.08)!important}',
  '.rf-app-brand-name{font-size:1.05rem!important;font-weight:800!important;color:#151a17!important;letter-spacing:-.03em!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;line-height:1.15!important}',
  '.rf-app-actions{display:flex!important;align-items:center!important;gap:8px!important;flex-shrink:0!important}',
  '.rf-app-girar{display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:40px!important;padding:8px 18px!important;border:0!important;border-radius:999px!important;background:linear-gradient(135deg,#ff4d12,#ff6a2b)!important;color:#fff!important;font-size:.95rem!important;font-weight:800!important;text-decoration:none!important;box-shadow:0 6px 16px rgba(255,77,18,.28)!important;cursor:pointer!important}',
  '.rf-app-girar:hover{filter:brightness(1.05)!important;color:#fff!important}',
  '.rf-app-quick{display:flex!important;align-items:center!important;gap:8px!important;flex-wrap:nowrap!important;overflow-x:auto!important;scrollbar-width:none!important;max-width:1200px!important;margin:0 auto!important;padding:8px 14px 12px!important;background:#fff!important;border-bottom:1px solid #f0ebe4!important}',
  '.rf-app-quick::-webkit-scrollbar{display:none}',
  '.rf-app-quick-label{flex-shrink:0!important;font-size:.82rem!important;font-weight:600!important;color:#8a928c!important;white-space:nowrap!important}',
  '.rf-app-quick a{flex-shrink:0!important;display:inline-flex!important;align-items:center!important;gap:6px!important;min-height:34px!important;padding:6px 12px!important;border:1px solid #ebe6df!important;border-radius:999px!important;background:#fff!important;color:#2a322e!important;font-size:.82rem!important;font-weight:650!important;text-decoration:none!important;white-space:nowrap!important}',
  '.rf-app-quick a:hover{border-color:#ffc4a8!important;background:#fff6f1!important;color:#d93d00!important}',
  'body.rf-home .rf-app-quick,html.rf-home .rf-app-quick{display:none!important}',
  'header.sticky .mx-auto > nav,header.sticky nav{display:none!important}',
  '@media(min-width:900px){.rf-app-header-inner{padding:12px 24px!important}.rf-app-quick{padding:10px 24px 14px!important}.rf-app-brand-name{font-size:1.12rem!important}}',
  '</style>'
].join('\n');

function buildHeaderHtml(isHome) {
  var quick = '';
  if (!isHome) {
    quick = [
      '<div class="rf-app-quick" aria-label="Accesos rapidos">',
      '<span class="rf-app-quick-label">Accesos rapidos:</span>',
      '<a href="/desayuno/">Desayunar</a>',
      '<a href="/almuerzo/">Almorzar</a>',
      '<a href="/merienda/">Merendar</a>',
      '<a href="/cena/">Cenar</a>',
      '</div>'
    ].join('');
  }
  return [
    '<div class="rf-app-header" id="rfAppHeader">',
    '<div class="rf-app-header-inner">',
    '<a class="rf-app-brand" href="/">',
    '<img src="/logo.png" alt="Ruleta de Comida" width="42" height="42" decoding="async">',
    '<span class="rf-app-brand-name">Ruleta de Comida</span>',
    '</a>',
    '<div class="rf-app-actions">',
    '<a class="rf-app-girar" href="/#ruleta" id="rfAppGirar">Girar</a>',
    '</div>',
    '</div>',
    quick,
    '</div>'
  ].join('');
}

const SCRIPT = [
  '<script id="rf-header-app-script">',
  '(function(){',
  'function wire(){',
  'var girar=document.getElementById("rfAppGirar");',
  'if(girar){girar.addEventListener("click",function(e){',
  'var target=document.getElementById("ruleta")||document.getElementById("spinBtn");',
  'if(target){e.preventDefault();target.scrollIntoView({behavior:"smooth",block:"center"});',
  'var spin=document.getElementById("spinBtn");if(spin) setTimeout(function(){spin.focus();},400);}',
  '});}',
  '}',
  'if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",wire); else wire();',
  '})();',
  '</script>'
].join('');

function walk(dir, cb) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, cb);
    else if (e.name.toLowerCase().endsWith('.html')) cb(p);
  }
}

function isHomepage(file) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  return rel === 'index.html' || rel === './index.html';
}

function stripOld(html) {
  html = html.replace(/<style id="rf-header-app-style">[\s\S]*?<\/style>/i, '');
  html = html.replace(/<script id="rf-header-app-script">[\s\S]*?<\/script>/i, '');
  html = html.replace(/<div class="rf-app-header"[\s\S]*?(?:<\/nav>)?\s*/i, '');
  html = html.replace(/<div class="rf-app-drawer-backdrop"[\s\S]*?<\/nav>\s*/i, '');
  return html;
}

function run() {
  if (!fs.existsSync(DIST)) throw new Error('No existe dist/');
  let n = 0;
  walk(DIST, function (file) {
    let html = fs.readFileSync(file, 'utf8');
    html = stripOld(html);

    const home = isHomepage(file);
    if (home) {
      if (/<html[^>]*class="/i.test(html)) {
        html = html.replace(/<html([^>]*)class="([^"]*)"/i, '<html$1class="$2 rf-home"');
      } else {
        html = html.replace(/<html/i, '<html class="rf-home"');
      }
      if (/<body[^>]*class="/i.test(html)) {
        html = html.replace(/<body([^>]*)class="([^"]*)"/i, '<body$1class="$2 rf-home"');
      } else {
        html = html.replace(/<body/i, '<body class="rf-home"');
      }
    }

    if (/<\/head>/i.test(html)) {
      html = html.replace(/<\/head>/i, CSS + '\n</head>');
    }

    const headerHtml = buildHeaderHtml(home);
    if (!html.includes('id="rfAppHeader"') && /<body[^>]*>/i.test(html)) {
      html = html.replace(/<body[^>]*>/i, function (m) { return m + '\n' + headerHtml; });
    }

    if (/<\/body>/i.test(html) && html.indexOf('rf-header-app-script') === -1) {
      html = html.replace(/<\/body>/i, SCRIPT + '\n</body>');
    }

    fs.writeFileSync(file, html, 'utf8');
    n++;
  });
  console.log('[header-app-style] Header simple (logo + nombre + Girar, sin menu) en ' + n + ' paginas.');
}

if (require.main === module) run();
module.exports = { run };
