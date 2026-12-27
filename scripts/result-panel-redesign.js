'use strict';
/**
 * Redesign del panel de resultado al girar la ruleta.
 * Mantiene IDs que usa el JS de la ruleta: result, resultBadge, resultName,
 * resultDesc, resultTags, btnMaps, btnGlovo, btnWa, spinAgain.
 */
const fs = require('fs');
const path = require('path');
const INDEX = path.join(__dirname, '..', 'dist', 'index.html');

const CSS = [
  '<style id="rf-result-panel-css">',
  '#result.rf-result-card{margin-top:1.5rem!important;width:100%!important;max-width:420px!important;margin-left:auto!important;margin-right:auto!important}',
  '#result.rf-result-card .rf-result-inner{border-radius:28px!important;border:1px solid rgba(255,120,40,.18)!important;background:linear-gradient(180deg,#fff 0%,#fff8f2 100%)!important;box-shadow:0 18px 48px rgba(232,93,4,.12),0 2px 0 rgba(255,255,255,.8) inset!important;overflow:hidden!important;padding:0!important}',
  '#result.rf-result-card .rf-result-top{height:6px!important;background:linear-gradient(90deg,#ff4d12,#ff9a3c,#ffb347)!important}',
  '#result.rf-result-card .rf-result-body{padding:22px 22px 20px!important;text-align:center!important}',
  '#result.rf-result-card .rf-result-emoji{font-size:2.4rem!important;line-height:1!important;margin:0 0 8px!important}',
  '#result.rf-result-card #resultBadge{display:inline-flex!important;margin:0 auto 10px!important;padding:6px 12px!important;border-radius:999px!important;background:#fff3ea!important;color:#c2410c!important;font-size:11px!important;font-weight:800!important;letter-spacing:.06em!important;text-transform:uppercase!important}',
  '#result.rf-result-card #resultName{margin:0 0 8px!important;font-size:clamp(1.45rem,5vw,1.85rem)!important;font-weight:900!important;letter-spacing:-.03em!important;color:#1c1917!important;line-height:1.15!important}',
  '#result.rf-result-card #resultDesc{margin:0 auto 14px!important;max-width:32ch!important;font-size:.95rem!important;line-height:1.55!important;color:#57534e!important}',
  '#result.rf-result-card #resultTags{display:flex!important;justify-content:center!important;flex-wrap:wrap!important;gap:8px!important;margin:0 0 18px!important}',
  '#result.rf-result-card #resultTags span{display:inline-flex!important;align-items:center!important;gap:4px!important;padding:6px 12px!important;border-radius:999px!important;background:#f5f5f4!important;color:#44403c!important;font-size:.78rem!important;font-weight:700!important}',
  '#result.rf-result-card #resultActions{display:flex!important;flex-direction:column!important;gap:10px!important;width:100%!important}',
  '#result.rf-result-card #resultActions a,#result.rf-result-card #spinAgain{display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;min-height:46px!important;padding:12px 16px!important;border-radius:999px!important;font-size:.92rem!important;font-weight:800!important;text-decoration:none!important;cursor:pointer!important;transition:transform .15s ease,filter .15s ease!important}',
  '#result.rf-result-card #spinAgain{background:linear-gradient(135deg,#ff4d12,#ff7a2e)!important;color:#fff!important;border:0!important;box-shadow:0 10px 24px rgba(255,77,18,.28)!important;width:100%!important}',
  '#result.rf-result-card #spinAgain:hover{filter:brightness(1.05)!important;transform:translateY(-1px)!important}',
  '#result.rf-result-card #btnMaps{background:#1c1917!important;color:#fff!important;border:0!important}',
  '#result.rf-result-card #btnGlovo{background:#fff!important;color:#1c1917!important;border:1.5px solid #e7e5e4!important}',
  '#result.rf-result-card #btnWa{background:#fff!important;color:#1c1917!important;border:1.5px solid #e7e5e4!important}',
  '#result.rf-result-card #btnMaps:hover,#result.rf-result-card #btnGlovo:hover,#result.rf-result-card #btnWa:hover{transform:translateY(-1px)!important}',
  '#result.rf-result-card .rf-result-hint{margin:14px 0 0!important;font-size:.78rem!important;color:#a8a29e!important}',
  '@media(max-width:480px){#result.rf-result-card .rf-result-body{padding:18px 16px 16px!important}}',
  '</style>'
].join('\n');

const NEW_PANEL = [
  '<div id="result" class="rf-result-card mt-8 hidden w-full max-w-md fade-up">',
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
  '<a id="btnMaps" target="_blank" rel="noopener">Ver cerca de ti</a>',
  '<a id="btnGlovo" target="_blank" rel="noopener">Pedir a domicilio</a>',
  '<a id="btnWa" target="_blank" rel="noopener">Compartir idea</a>',
  '</div>',
  '<p class="rf-result-hint">Si no te convence, vuelve a girar. La decision es tuya.</p>',
  '</div>',
  '</div>',
  '</div>'
].join('');

const ENHANCE_SCRIPT = [
  '<script id="rf-result-panel-script">',
  '(function(){',
  'var EMOJIS={desayuno:"🥐",comida:"🍲",almuerzo:"🍲",merienda:"🍪",cena:"🌙"};',
  'function pickEmoji(meal){',
  'var k=String(meal||"").toLowerCase();',
  'for(var key in EMOJIS){if(k.indexOf(key)!==-1) return EMOJIS[key];}',
  'return "🍽️";',
  '}',
  'function enhance(){',
  'var badge=document.getElementById("resultBadge");',
  'var emoji=document.querySelector("#result .rf-result-emoji");',
  'if(!badge||!emoji) return;',
  'var obs=new MutationObserver(function(){',
  'emoji.textContent=pickEmoji(badge.textContent);',
  '});',
  'obs.observe(badge,{childList:true,characterData:true,subtree:true});',
  '}',
  'if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",enhance); else enhance();',
  '})();',
  '</script>'
].join('');

function run() {
  if (!fs.existsSync(INDEX)) {
    console.warn('[result-panel] No existe dist/index.html');
    return;
  }
  let html = fs.readFileSync(INDEX, 'utf8');

  html = html.replace(/<style id="rf-result-panel-css">[\s\S]*?<\/style>\s*/i, '');
  html = html.replace(/<script id="rf-result-panel-script">[\s\S]*?<\/script>\s*/i, '');

  // Replace existing result block
  const replaced = html.replace(
    /<div id="result"[\s\S]*?<\/div>\s*(?=<\/?div|<(?:button|section|footer|script)|$)/i,
    NEW_PANEL + '\n'
  );

  if (replaced === html) {
    // Fallback: insert before spin area end if not found with nested divs
    html = html.replace(
      /<div id="result"[\s\S]*?id="spinAgain"[\s\S]*?<\/button>[\s\S]*?<\/div>[\s\S]*?<\/div>[\s\S]*?<\/div>/i,
      NEW_PANEL
    );
  } else {
    html = replaced;
  }

  // If still no our panel class, force replace by id start
  if (!html.includes('rf-result-card')) {
    html = html.replace(/<div id="result"[\s\S]{0,4000}?id="spinAgain"[\s\S]{0,800}?<\/div>/i, NEW_PANEL);
  }

  if (/<\/head>/i.test(html)) {
    html = html.replace(/<\/head>/i, CSS + '\n</head>');
  }
  if (/<\/body>/i.test(html) && !html.includes('rf-result-panel-script')) {
    html = html.replace(/<\/body>/i, ENHANCE_SCRIPT + '\n</body>');
  }

  fs.writeFileSync(INDEX, html, 'utf8');
  console.log('[result-panel] Panel de resultado rediseñado (card limpia + acciones claras).');
}

if (require.main === module) run();
module.exports = { run };
