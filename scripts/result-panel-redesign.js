'use strict';
const fs = require('fs');
const path = require('path');
const INDEX = path.join(__dirname, '..', 'dist', 'index.html');

const CSS = [
  '<style id="rf-result-panel-css">',
  '#rf-result-slot{width:100%!important;display:flex!important;justify-content:center!important;padding:8px 16px 4px!important;order:5!important}',
  '#result.rf-result-card{display:none;margin:0 auto!important;width:100%!important;max-width:400px!important}',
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
  '#ruleta{display:flex!important;flex-direction:column!important;align-items:center!important;width:100%!important}',
  /* FAQ y SEO mas abajo */',
  '#rf-seo-content,#rf-home-faq{order:50!important;margin-top:2.5rem!important}',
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
  '</div></div></div></div>'
].join('');

const SCRIPT = [
  '<script id="rf-result-panel-script">',
  '(function(){',
  'var IDS=["resultBadge","resultName","resultDesc","resultTags","resultActions","btnMaps","btnGlovo","btnWa","spinAgain","shareBtn"];',
  'function insideCard(el){return !!(el&&el.closest&&el.closest("#result.rf-result-card"));}',
  'function purgeOld(){',
  '  document.querySelectorAll("#result").forEach(function(n){if(!n.classList.contains("rf-result-card"))n.remove();});',
  '  IDS.forEach(function(id){',
  '    document.querySelectorAll("#"+id).forEach(function(n){if(!insideCard(n))n.remove();});',
  '  });',
  '  document.querySelectorAll("a,button").forEach(function(n){',
  '    if(insideCard(n))return;',
  '    var t=(n.textContent||"").replace(/\s+/g," ").trim();',
  '    if(/Ver restaurantes|Pedir a domicilio en Glovo|Compartir resultado|^Otra vez$|^Compartir$/.test(t))n.remove();',
  '  });',
  '}',
  'function placeSlot(){',
  '  var slot=document.getElementById("rf-result-slot");',
  '  if(!slot)return;',
  '  // Colocar JUSTO debajo del boton Girar (mas arriba, antes del FAQ)',
  '  var spin=document.getElementById("spinBtn");',
  '  var ruleta=document.getElementById("ruleta");',
  '  if(spin&&spin.parentNode){',
  '    // insertar despues del boton o de su contenedor inmediato',
  '    var anchor=spin.parentNode;',
  '    // si el boton esta dentro de un bloque estrecho, subir al contenedor de ruleta',
  '    if(ruleta&&ruleta.contains(spin)){',
  '      // poner el slot como ultimo hijo de ruleta (debajo de girar/filtros) pero dentro de ruleta',
  '      if(slot.parentNode!==ruleta||ruleta.lastElementChild!==slot){',
  '        ruleta.appendChild(slot);',
  '      }',
  '    } else if(anchor){',
  '      if(spin.nextSibling) anchor.insertBefore(slot, spin.nextSibling);',
  '      else anchor.appendChild(slot);',
  '    }',
  '  } else if(ruleta&&ruleta.parentNode){',
  '    ruleta.parentNode.insertBefore(slot, ruleta.nextSibling);',
  '  }',
  '  // FAQ y SEO siempre al final del main',
  '  var main=document.querySelector("main")||document.body;',
  '  var faq=document.getElementById("rf-home-faq");',
  '  var seo=document.getElementById("rf-seo-content");',
  '  if(seo) main.appendChild(seo);',
  '  if(faq) main.appendChild(faq);',
  '}',
  'function scrollToResult(){',
  '  var result=document.getElementById("result");',
  '  if(!result||result.classList.contains("hidden"))return;',
  '  setTimeout(function(){result.scrollIntoView({behavior:"smooth",block:"center");},100);',
  '}',
  'var EMOJIS={desayuno:"🥐",comida:"🍲",almuerzo:"🍲",merienda:"🍪",cena:"🌙"};',
  'function syncEmoji(){',
  '  var b=document.getElementById("resultBadge");',
  '  var e=document.querySelector("#result.rf-result-card .rf-result-emoji");',
  '  if(!b||!e)return;',
  '  var m=String(b.textContent||"").toLowerCase();',
  '  var emoji="🍽️";',
  '  for(var k in EMOJIS){if(m.indexOf(k)!==-1){emoji=EMOJIS[k];break;}}',
  '  e.textContent=emoji;',
  '}',
  'function boot(){',
  '  purgeOld();placeSlot();syncEmoji();',
  '  var b=document.getElementById("resultBadge");',
  '  if(b&&window.MutationObserver){',
  '    new MutationObserver(function(){syncEmoji();scrollToResult();}).observe(b,{childList:true,characterData:true,subtree:true});',
  '  }',
  '  var result=document.getElementById("result");',
  '  if(result&&window.MutationObserver){',
  '    new MutationObserver(function(){',
  '      if(result&&!result.classList.contains("hidden")) scrollToResult();',
  '    }).observe(result,{attributes:true,attributeFilter:["class","style"]});',
  '  }',
  '  var again=document.getElementById("spinAgain");',
  '  var spin=document.getElementById("spinBtn");',
  '  if(again&&spin)again.addEventListener("click",function(){spin.click();});',
  '  setInterval(purgeOld,1000);',
  '}',
  'if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();',
  'window.addEventListener("load",function(){purgeOld();placeSlot();});',
  '})();',
  '</script>'
].join('');

function stripOldResult(html) {
  html = html.replace(/<div id="rf-result-slot"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*/gi, '');
  html = html.replace(/<style id="rf-result-panel-css">[\s\S]*?<\/style>\s*/gi, '');
  html = html.replace(/<script id="rf-result-panel-script">[\s\S]*?<\/script>\s*/gi, '');
  for (let i = 0; i < 6; i++) {
    const before = html;
    html = html.replace(/<div[^>]*\bid=["']result["'][^>]*>[\s\S]*?<\/div>/i, '');
    if (html === before) break;
  }
  html = html.replace(/<a[^>]*\bid=["']btnMaps["'][^>]*>[\s\S]*?<\/a>/gi, '');
  html = html.replace(/<a[^>]*\bid=["']btnGlovo["'][^>]*>[\s\S]*?<\/a>/gi, '');
  html = html.replace(/<a[^>]*\bid=["']btnWa["'][^>]*>[\s\S]*?<\/a>/gi, '');
  html = html.replace(/<button[^>]*\bid=["']spinAgain["'][^>]*>[\s\S]*?<\/button>/gi, '');
  html = html.replace(/<button[^>]*\bid=["']shareBtn["'][^>]*>[\s\S]*?<\/button>/gi, '');
  html = html.replace(/<div[^>]*\bid=["']resultActions["'][^>]*>[\s\S]*?<\/div>/gi, '');
  html = html.replace(/<span[^>]*\bid=["']resultBadge["'][^>]*>[\s\S]*?<\/span>/gi, '');
  html = html.replace(/<p[^>]*\bid=["']resultName["'][^>]*>[\s\S]*?<\/p>/gi, '');
  html = html.replace(/<p[^>]*\bid=["']resultDesc["'][^>]*>[\s\S]*?<\/p>/gi, '');
  html = html.replace(/<div[^>]*\bid=["']resultTags["'][^>]*>[\s\S]*?<\/div>/gi, '');
  html = html.replace(/Ver restaurantes abiertos ahora/gi, '');
  html = html.replace(/Pedir a domicilio en Glovo/gi, '');
  html = html.replace(/Compartir resultado/gi, '');
  return html;
}

function run() {
  if (!fs.existsSync(INDEX)) {
    console.warn('[result-panel] No dist/index.html');
    return;
  }
  let html = fs.readFileSync(INDEX, 'utf8');
  html = stripOldResult(html);

  // Insertar el panel DENTRO de #ruleta si existe (mas arriba); si no, antes del FAQ
  if (/id=["']ruleta["']/i.test(html)) {
    // al final del bloque ruleta es dificil; insertar justo antes de SEO/FAQ
    if (/id=["']rf-seo-content["']/i.test(html)) {
      html = html.replace(/(<(?:article|section)[^>]*id=["']rf-seo-content["'])/i, NEW_PANEL + '\n$1');
    } else if (/id=["']rf-home-faq["']/i.test(html)) {
      html = html.replace(/(<section[^>]*id=["']rf-home-faq["'])/i, NEW_PANEL + '\n$1');
    } else if (/<\/main>/i.test(html)) {
      html = html.replace(/<\/main>/i, NEW_PANEL + '\n</main>');
    } else {
      html = html.replace(/<\/body>/i, NEW_PANEL + '\n</body>');
    }
  } else if (/id=["']rf-home-faq["']/i.test(html)) {
    html = html.replace(/(<section[^>]*id=["']rf-home-faq["'])/i, NEW_PANEL + '\n$1');
  } else {
    html = html.replace(/<\/body>/i, NEW_PANEL + '\n</body>');
  }

  if (/<\/head>/i.test(html)) html = html.replace(/<\/head>/i, CSS + '\n</head>');
  if (/<\/body>/i.test(html)) html = html.replace(/<\/body>/i, SCRIPT + '\n</body>');

  fs.writeFileSync(INDEX, html, 'utf8');
  console.log('[result-panel] Panel arriba (tras Girar); FAQ abajo');
}

if (require.main === module) run();
module.exports = { run };
