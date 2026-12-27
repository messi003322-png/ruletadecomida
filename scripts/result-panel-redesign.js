'use strict';
/**
 * Panel de resultado limpio DEBAJO de la ruleta (no al lado).
 * Elimina el markup antiguo y evita IDs duplicados.
 */
const fs = require('fs');
const path = require('path');
const INDEX = path.join(__dirname, '..', 'dist', 'index.html');

const CSS = [
  '<style id="rf-result-panel-css">',
  '/* Ocultar cualquier resto del panel antiguo fuera de nuestra card */',
  '#result:not(.rf-result-card){display:none!important}',
  '#ruleta > #result{display:none!important}',
  /* Nuestra card: debajo, centrada, ancho completo del contenido */',
  '#rf-result-slot{width:100%!important;display:flex!important;justify-content:center!important;padding:0 16px 8px!important;order:99!important}',
  '#result.rf-result-card{display:none;margin:1.25rem auto 0!important;width:100%!important;max-width:400px!important}',
  '#result.rf-result-card:not(.hidden){display:block!important}',
  '#result.rf-result-card .rf-result-inner{border-radius:28px!important;border:1px solid rgba(255,120,40,.18)!important;background:linear-gradient(180deg,#fff 0%,#fff8f2 100%)!important;box-shadow:0 18px 48px rgba(232,93,4,.12)!important;overflow:hidden!important}',
  '#result.rf-result-card .rf-result-top{height:6px!important;background:linear-gradient(90deg,#ff4d12,#ff9a3c,#ffb347)!important}',
  '#result.rf-result-card .rf-result-body{padding:22px 20px 18px!important;text-align:center!important}',
  '#result.rf-result-card .rf-result-emoji{font-size:2.4rem!important;line-height:1!important;margin:0 0 8px!important}',
  '#result.rf-result-card #resultBadge{display:inline-flex!important;margin:0 auto 10px!important;padding:6px 12px!important;border-radius:999px!important;background:#fff3ea!important;color:#c2410c!important;font-size:11px!important;font-weight:800!important;letter-spacing:.06em!important;text-transform:uppercase!important}',
  '#result.rf-result-card #resultName{margin:0 0 8px!important;font-size:clamp(1.45rem,5vw,1.85rem)!important;font-weight:900!important;letter-spacing:-.03em!important;color:#1c1917!important;line-height:1.15!important}',
  '#result.rf-result-card #resultDesc{margin:0 auto 14px!important;max-width:32ch!important;font-size:.95rem!important;line-height:1.55!important;color:#57534e!important}',
  '#result.rf-result-card #resultTags{display:flex!important;justify-content:center!important;flex-wrap:wrap!important;gap:8px!important;margin:0 0 18px!important}',
  '#result.rf-result-card #resultTags span{display:inline-flex!important;padding:6px 12px!important;border-radius:999px!important;background:#f5f5f4!important;color:#44403c!important;font-size:.78rem!important;font-weight:700!important}',
  '#result.rf-result-card #resultActions{display:flex!important;flex-direction:column!important;gap:10px!important;width:100%!important}',
  '#result.rf-result-card #resultActions a,#result.rf-result-card #spinAgain{display:flex!important;align-items:center!important;justify-content:center!important;min-height:46px!important;padding:12px 16px!important;border-radius:999px!important;font-size:.92rem!important;font-weight:800!important;text-decoration:none!important;cursor:pointer!important;border:0!important;width:100%!important}',
  '#result.rf-result-card #spinAgain{background:linear-gradient(135deg,#ff4d12,#ff7a2e)!important;color:#fff!important;box-shadow:0 10px 24px rgba(255,77,18,.28)!important}',
  '#result.rf-result-card #btnMaps{background:#1c1917!important;color:#fff!important}',
  '#result.rf-result-card #btnGlovo{background:#fff!important;color:#1c1917!important;border:1.5px solid #e7e5e4!important}',
  '#result.rf-result-card #btnWa{background:#fff!important;color:#1c1917!important;border:1.5px solid #e7e5e4!important}',
  '#result.rf-result-card .rf-result-hint{margin:14px 0 0!important;font-size:.78rem!important;color:#a8a29e!important}',
  /* En movil/desktop: forzar flujo vertical, nada al lado de la ruleta */',
  '#ruleta{display:flex!important;flex-direction:column!important;align-items:center!important;width:100%!important}',
  '@media(min-width:1024px){',
  '  .grid:has(#ruleta){display:flex!important;flex-direction:column!important;align-items:center!important}',
  '}',
  '</style>'
].join('\n');

const NEW_PANEL = [
  '<div id="rf-result-slot">',
  '<div id="result" class="rf-result-card hidden">',
  '<div class="rf-result-inner">',
  '<div class="rf-result-top"></div>',
  '<div class="rf-result-body">',
  '<div class="rf-result-emoji" aria-hidden="true">🍽️</div>',
  '<span id="resultBadge"></span>',
  '<p id="resultName"></p>',
  '<p id="resultDesc"></p>',
  '<div id="resultTags"></div>',
  '<div id="resultActions">',
  '<button type="button" id="spinAgain">Girar otra vez</button>',
  '<a id="btnMaps" href="#" target="_blank" rel="noopener">Ver cerca de ti</a>',
  '<a id="btnGlovo" href="#" target="_blank" rel="noopener">Pedir a domicilio</a>',
  '<a id="btnWa" href="#" target="_blank" rel="noopener">Compartir idea</a>',
  '</div>',
  '<p class="rf-result-hint">Si no te convence, vuelve a girar. La decision es tuya.</p>',
  '</div>',
  '</div>',
  '</div>',
  '</div>'
].join('');

const SCRIPT = [
  '<script id="rf-result-panel-script">',
  '(function(){',
  'var EMOJIS={desayuno:"🥐",comida:"🍲",almuerzo:"🍲",merienda:"🍪",cena:"🌙"};',
  'function emojiFor(m){m=String(m||"").toLowerCase();for(var k in EMOJIS){if(m.indexOf(k)!==-1)return EMOJIS[k];}return "🍽️";}',
  'function syncEmoji(){',
  '  var b=document.getElementById("resultBadge");',
  '  var e=document.querySelector("#result.rf-result-card .rf-result-emoji");',
  '  if(b&&e) e.textContent=emojiFor(b.textContent);',
  '}',
  'function placeSlot(){',
  '  var slot=document.getElementById("rf-result-slot");',
  '  var ruleta=document.getElementById("ruleta");',
  '  if(!slot) return;',
  '  // Sacar el panel fuera de #ruleta y ponerlo justo despues',
  '  if(ruleta && ruleta.contains(slot)){',
  '    ruleta.parentNode.insertBefore(slot, ruleta.nextSibling);',
  '  } else if(ruleta && slot.previousElementSibling!==ruleta){',
  '    ruleta.parentNode.insertBefore(slot, ruleta.nextSibling);',
  '  }',
  '}',
  'function killDuplicates(){',
  '  // Eliminar paneles #result que no sean el nuestro',
  '  document.querySelectorAll("#result").forEach(function(node){',
  '    if(!node.classList.contains("rf-result-card")) node.remove();',
  '  });',
  '  // Si hay varios rf-result-card, dejar solo el primero',
  '  var cards=document.querySelectorAll("#result.rf-result-card");',
  '  for(var i=1;i<cards.length;i++) cards[i].remove();',
  '}',
  'function boot(){killDuplicates();placeSlot();syncEmoji();',
  '  var b=document.getElementById("resultBadge");',
  '  if(b&&window.MutationObserver){new MutationObserver(syncEmoji).observe(b,{childList:true,characterData:true,subtree:true});}',
  '  var again=document.getElementById("spinAgain");',
  '  var spin=document.getElementById("spinBtn");',
  '  if(again&&spin){again.addEventListener("click",function(){spin.click();});}',
  '}',
  'if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",boot); else boot();',
  'window.addEventListener("load",function(){killDuplicates();placeSlot();});',
  '})();',
  '</script>'
].join('');

function run() {
  if (!fs.existsSync(INDEX)) {
    console.warn('[result-panel] No dist/index.html');
    return;
  }
  let html = fs.readFileSync(INDEX, 'utf8');

  html = html.replace(/<style id="rf-result-panel-css">[\s\S]*?<\/style>\s*/gi, '');
  html = html.replace(/<script id="rf-result-panel-script">[\s\S]*?<\/script>\s*/gi, '');
  html = html.replace(/<div id="rf-result-slot"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*/gi, '');

  // Quitar TODOS los bloques #result existentes (antiguos y nuevos)
  // Estrategia: iterar eliminando por id=result de forma greedy con balance aproximado
  let guard = 0;
  while (html.includes('id="result"') && guard < 8) {
    guard++;
    const before = html;
    html = html.replace(/<div[^>]*\bid=["']result["'][^>]*>[\s\S]*?<\/div>\s*/i, '');
    // If still nested leftovers with resultBadge outside our card, strip common old pattern
    if (html === before) {
      html = html.replace(/<div[^>]*\bid=["']result["'][\s\S]{0,5000}?id=["']spinAgain["'][\s\S]{0,1200}?<\/div>/i, '');
    }
    if (html === before) break;
  }

  // Insertar nuestro panel justo despues de #ruleta si existe, si no antes de FAQ/footer
  if (/id=["']ruleta["']/i.test(html)) {
    // Cerrar despues del bloque ruleta es dificil; insertar antes de FAQ o al final de main
    if (/id=["']rf-home-faq["']/i.test(html)) {
      html = html.replace(/(<section[^>]*id=["']rf-home-faq["'])/i, NEW_PANEL + '\n$1');
    } else if (/<\/main>/i.test(html)) {
      html = html.replace(/<\/main>/i, NEW_PANEL + '\n</main>');
    } else {
      html = html.replace(/<\/body>/i, NEW_PANEL + '\n</body>');
    }
  } else if (/<\/main>/i.test(html)) {
    html = html.replace(/<\/main>/i, NEW_PANEL + '\n</main>');
  } else {
    html = html.replace(/<\/body>/i, NEW_PANEL + '\n</body>');
  }

  if (/<\/head>/i.test(html)) {
    html = html.replace(/<\/head>/i, CSS + '\n</head>');
  }
  if (/<\/body>/i.test(html)) {
    html = html.replace(/<\/body>/i, SCRIPT + '\n</body>');
  }

  fs.writeFileSync(INDEX, html, 'utf8');
  console.log('[result-panel] Panel unico debajo de la ruleta (sin panel antiguo ni layout lateral).');
}

if (require.main === module) run();
module.exports = { run };
