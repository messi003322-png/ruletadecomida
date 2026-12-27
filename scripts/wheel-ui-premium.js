'use strict';
/**
 * Mejora visual real sobre la UI que ya existe en produccion:
 * - .rf-meal-filters = Momento del dia
 * - .rf-extra-filters = Preferencias
 * + estilo ruleta + boton Girar
 */
const fs = require('fs');
const path = require('path');
const INDEX = path.join(__dirname, '..', 'dist', 'index.html');

const CSS = [
  '<style id="rf-wheel-ui-premium">',
  '/* === Ruleta === */',
  '#ruleta{display:flex!important;flex-direction:column!important;align-items:center!important;width:100%!important;padding:4px 12px 16px!important}',
  '#ruleta canvas,canvas#wheel,canvas.wheel{',
  '  display:block!important;margin:0 auto!important;',
  '  max-width:min(92vw,340px)!important;height:auto!important;',
  '  border-radius:50%!important;',
  '  box-shadow:0 14px 42px rgba(0,0,0,.14),0 0 0 10px #fff,0 0 0 12px rgba(255,77,18,.14)!important;',
  '}',
  '.rf-wheel-stage{position:relative!important;display:flex!important;justify-content:center!important;align-items:center!important;width:100%!important;max-width:360px!important;margin:4px auto 10px!important;padding:20px 0 6px!important}',
  '.rf-wheel-pointer{position:absolute!important;top:2px!important;left:50%!important;transform:translateX(-50%)!important;z-index:5!important;width:0!important;height:0!important;border-left:13px solid transparent!important;border-right:13px solid transparent!important;border-top:20px solid #1c1917!important;filter:drop-shadow(0 2px 3px rgba(0,0,0,.18))!important}',

  '/* === Contenedor de filtros === */',
  '.rf-meal-filters, .rf-extra-filters, #rfFilterHost{',
  '  width:100%!important;max-width:420px!important;margin:0 auto 12px!important;padding:14px 12px!important;',
  '  background:#fff!important;border:1px solid #f0ebe4!important;border-radius:18px!important;',
  '  box-shadow:0 4px 16px rgba(0,0,0,.04)!important;',
  '  display:flex!important;flex-wrap:wrap!important;justify-content:center!important;gap:8px!important;',
  '  position:relative!important;',
  '}',
  /* Titulos de seccion via ::before */,
  '.rf-meal-filters::before{',
  '  content:"🕐  Momento del día";',
  '  display:block!important;width:100%!important;text-align:center!important;',
  '  font-size:.72rem!important;font-weight:800!important;letter-spacing:.08em!important;',
  '  text-transform:uppercase!important;color:#a8a29e!important;margin:0 0 6px!important;',
  '}',
  '.rf-extra-filters::before{',
  '  content:"✨  Preferencias";',
  '  display:block!important;width:100%!important;text-align:center!important;',
  '  font-size:.72rem!important;font-weight:800!important;letter-spacing:.08em!important;',
  '  text-transform:uppercase!important;color:#a8a29e!important;margin:0 0 6px!important;',
  '}',

  '/* Chips */',
  '.rf-meal-filters button, .rf-extra-filters button, .rf-chip{',
  '  appearance:none!important;border:1.5px solid #e7e5e4!important;background:#fff!important;',
  '  color:#292524!important;border-radius:999px!important;padding:9px 14px!important;',
  '  font-size:.88rem!important;font-weight:700!important;cursor:pointer!important;',
  '  line-height:1.2!important;transition:all .15s ease!important;min-height:40px!important;',
  '}',
  '.rf-meal-filters button:hover, .rf-extra-filters button:hover{',
  '  border-color:#ffc4a8!important;background:#fff7f2!important;',
  '}',
  /* Momento activo: naranja solido */',
  '.rf-meal-filters button[aria-pressed="true"],',
  '.rf-meal-filters button.is-on,',
  '.rf-meal-filters button.is-active,',
  '.rf-meal-filters button.active,',
  '.rf-meal-filters button.selected{',
  '  background:linear-gradient(135deg,#ff4d12,#ff7a2e)!important;color:#fff!important;',
  '  border-color:transparent!important;box-shadow:0 6px 16px rgba(255,77,18,.28)!important;',
  '}',
  /* Preferencias activas: negro */',
  '.rf-extra-filters button[aria-pressed="true"],',
  '.rf-extra-filters button.is-on,',
  '.rf-extra-filters button.is-active,',
  '.rf-extra-filters button.active,',
  '.rf-extra-filters button.selected{',
  '  background:#1c1917!important;color:#fff!important;',
  '  border-color:#1c1917!important;box-shadow:none!important;',
  '}',

  '/* Hint debajo */',
  '.rf-meal-filters + p, .rf-extra-filters + p, #rfSpinHint, p.rf-spin-hint{',
  '  text-align:center!important;font-size:.82rem!important;color:#78716c!important;margin:4px 0 8px!important;',
  '}',

  '/* Boton Girar */',
  '#spinBtn{',
  '  display:flex!important;align-items:center!important;justify-content:center!important;',
  '  width:100%!important;max-width:320px!important;min-height:54px!important;',
  '  margin:8px auto 10px!important;padding:14px 24px!important;',
  '  border:0!important;border-radius:999px!important;',
  '  background:linear-gradient(135deg,#ff4d12 0%,#ff7a2e 100%)!important;',
  '  color:#fff!important;font-size:1.08rem!important;font-weight:900!important;',
  '  letter-spacing:-.01em!important;cursor:pointer!important;',
  '  box-shadow:0 12px 28px rgba(255,77,18,.32)!important;',
  '}',
  '#spinBtn:hover{filter:brightness(1.05)!important}',
  '#spinBtn:active{transform:scale(.98)!important}',
  '#spinBtn[disabled]{opacity:.65!important;cursor:wait!important}',
  '</style>'
].join('\n');

const SCRIPT = [
  '<script id="rf-wheel-ui-premium-js">',
  '(function(){',
  'function wrapCanvas(){',
  '  var canvas=document.querySelector("#ruleta canvas, canvas#wheel, canvas");',
  '  if(!canvas||canvas.closest(".rf-wheel-stage")) return;',
  '  var stage=document.createElement("div");',
  '  stage.className="rf-wheel-stage";',
  '  var pointer=document.createElement("div");',
  '  pointer.className="rf-wheel-pointer";',
  '  pointer.setAttribute("aria-hidden","true");',
  '  var parent=canvas.parentNode;',
  '  parent.insertBefore(stage, canvas);',
  '  stage.appendChild(pointer);',
  '  stage.appendChild(canvas);',
  '}',
  'function markActiveClasses(){',
  '  // Si el sistema original usa estilos inline/borde, copiar a clase is-on',
  '  document.querySelectorAll(".rf-meal-filters button, .rf-extra-filters button").forEach(function(b){',
  '    var st=window.getComputedStyle(b);',
  '    var bg=st.backgroundColor||"";',
  '    var border=st.borderColor||"";',
  '    var pressed=b.getAttribute("aria-pressed")==="true";',
  '    // naranja / oscuro approx',
  '    var looksOn=pressed || /rgb\(255,\s*(7[0-9]|[89][0-9]|1[0-2][0-9])/.test(bg) || b.classList.contains("active") || b.classList.contains("selected");',
  '    if(looksOn) b.classList.add("is-on");',
  '  });',
  '}',
  'function styleSpin(){',
  '  var btn=document.getElementById("spinBtn");',
  '  if(btn){',
  '    var t=(btn.textContent||"").trim();',
  '    if(!/Girar la ruleta/i.test(t)) btn.textContent="Girar la ruleta";',
  '  }',
  '}',
  'function boot(){ wrapCanvas(); markActiveClasses(); styleSpin(); }',
  'if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",boot); else boot();',
  'window.addEventListener("load",boot);',
  'setInterval(function(){markActiveClasses();styleSpin();},1000);',
  '})();',
  '</script>'
].join('');

function run() {
  if (!fs.existsSync(INDEX)) {
    console.warn('[wheel-ui] No dist/index.html');
    return;
  }
  var html = fs.readFileSync(INDEX, 'utf8');
  html = html.replace(/<style id="rf-wheel-ui-premium">[\s\S]*?<\/style>\s*/gi, '');
  html = html.replace(/<script id="rf-wheel-ui-premium-js">[\s\S]*?<\/script>\s*/gi, '');
  if (/<\/head>/i.test(html)) html = html.replace(/<\/head>/i, CSS + '\n</head>');
  if (/<\/body>/i.test(html)) html = html.replace(/<\/body>/i, SCRIPT + '\n</body>');
  fs.writeFileSync(INDEX, html, 'utf8');
  console.log('[wheel-ui] CSS sobre .rf-meal-filters + .rf-extra-filters');
}

if (require.main === module) run();
module.exports = { run };
