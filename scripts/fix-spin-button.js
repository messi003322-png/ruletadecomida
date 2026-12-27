'use strict';
/**
 * El runtime original hace:
 *   document.getElementById('spinLabel').textContent = 'Girando…'
 * Si #spinLabel no existe, TypeError y la ruleta no gira.
 * Este script:
 * 1) Asegura un <span id="spinLabel"> dentro de #spinBtn
 * 2) Parchea el HTML del script original con checks null-safe
 * 3) Runtime de seguridad por si acaso
 */
const fs = require('fs');
const path = require('path');
const INDEX = path.join(__dirname, '..', 'dist', 'index.html');

function ensureSpinLabelInHtml(html) {
  // Si el boton existe sin spinLabel dentro, inyectarlo
  if (/id=["']spinLabel["']/.test(html)) return html;

  // <button ... id="spinBtn" ...>TEXTO</button>
  html = html.replace(
    /(<button[^>]*\bid=["']spinBtn["'][^>]*>)([\s\S]*?)(<\/button>)/i,
    function (_m, open, inner, close) {
      var text = String(inner).replace(/<[^>]+>/g, '').trim() || 'Girar la ruleta';
      return open + '<span id="spinLabel">' + text + '</span>' + close;
    }
  );
  return html;
}

function patchDoSpinNullSafe(html) {
  // document.getElementById('spinLabel').textContent = ...
  // -> var __sl=document.getElementById('spinLabel'); if(__sl) __sl.textContent = ...
  html = html.replace(
    /document\.getElementById\(['"]spinLabel['"]\)\.textContent\s*=\s*/g,
    "(function(el){if(el)el.textContent="
  );
  // This is incomplete - better simpler replace
  return html;
}

function simpleNullSafe(html) {
  // Replace exact patterns from doSpin
  html = html.split(
    "document.getElementById('spinLabel').textContent = 'Girando…'"
  ).join(
    "var __rfSL=document.getElementById('spinLabel');if(__rfSL)__rfSL.textContent='Girando…'"
  );
  html = html.split(
    'document.getElementById("spinLabel").textContent = "Girando…"'
  ).join(
    'var __rfSL=document.getElementById("spinLabel");if(__rfSL)__rfSL.textContent="Girando…"'
  );
  html = html.split(
    "document.getElementById('spinLabel').textContent = 'Girar ruleta'"
  ).join(
    "var __rfSL2=document.getElementById('spinLabel');if(__rfSL2)__rfSL2.textContent='Girar ruleta'"
  );
  html = html.split(
    'document.getElementById("spinLabel").textContent = "Girar ruleta"'
  ).join(
    'var __rfSL2=document.getElementById("spinLabel");if(__rfSL2)__rfSL2.textContent="Girar ruleta"'
  );
  return html;
}

const RUNTIME = [
  '<script id="rf-fix-spin-button">',
  '(function(){',
  'function ensureLabel(){',
  '  var btn=document.getElementById("spinBtn");',
  '  if(!btn) return;',
  '  var lab=document.getElementById("spinLabel");',
  '  if(!lab){',
  '    lab=document.createElement("span");',
  '    lab.id="spinLabel";',
  '    var txt=(btn.textContent||"Girar la ruleta").trim()||"Girar la ruleta";',
  '    btn.textContent="";',
  '    lab.textContent=txt;',
  '    btn.appendChild(lab);',
  '  }',
  '}',
  'function forceEnable(){',
  '  var btn=document.getElementById("spinBtn");',
  '  if(btn && btn.disabled){',
  '    var r=window.__rfRoulette;',
  '    if(!r || !r.spinning) btn.disabled=false;',
  '  }',
  '}',
  'function wireFallback(){',
  '  var btn=document.getElementById("spinBtn");',
  '  if(!btn || btn.dataset.rfSpinFix) return;',
  '  btn.dataset.rfSpinFix="1";',
  '  btn.addEventListener("click",function(){',
  '    ensureLabel();',
  '    var r=window.__rfRoulette;',
  '    if(!r) return;',
  '    if(r.spinning) return;',
  '    // Si el handler original fallo, forzar spin tras un tick',
  '    setTimeout(function(){',
  '      if(r.spinning) return;',
  '      try{',
  '        if(typeof r.spin==="function"){',
  '          btn.disabled=true;',
  '          var lab=document.getElementById("spinLabel");',
  '          if(lab) lab.textContent="Girando…";',
  '          var prev=r.onComplete;',
  '          r.onComplete=function(dish){',
  '            try{ if(typeof prev==="function") prev(dish); }catch(e){}',
  '            btn.disabled=false;',
  '            var lab2=document.getElementById("spinLabel");',
  '            if(lab2) lab2.textContent="Girar la ruleta";',
  '          };',
  '          r.spin();',
  '        }',
  '      }catch(e){ btn.disabled=false; }',
  '    }, 50);',
  '  }, true);',
  '}',
  'function boot(){ ensureLabel(); wireFallback(); forceEnable(); }',
  'if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",boot); else boot();',
  'window.addEventListener("load",boot);',
  'setInterval(forceEnable, 2000);',
  '})();',
  '</script>'
].join('');

function run() {
  if (!fs.existsSync(INDEX)) return;
  var html = fs.readFileSync(INDEX, 'utf8');
  html = html.replace(/<script id="rf-fix-spin-button">[\s\S]*?<\/script>\s*/gi, '');
  html = ensureSpinLabelInHtml(html);
  html = simpleNullSafe(html);
  if (/<\/body>/i.test(html)) html = html.replace(/<\/body>/i, RUNTIME + '\n</body>');
  fs.writeFileSync(INDEX, html, 'utf8');
  console.log('[fix-spin] #spinLabel asegurado + doSpin null-safe + fallback');
}

if (require.main === module) run();
module.exports = { run };
