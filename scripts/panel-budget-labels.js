'use strict';
const fs = require('fs');
const path = require('path');
const INDEX = path.join(__dirname, '..', 'dist', 'index.html');

const SCRIPT = [
  '<script id="rf-panel-budget-labels">',
  '(function(){',
  'function budgetLabel(b){',
  '  b=String(b||"").trim();',
  '  if(b==="€"||b==="1"||/^bajo$/i.test(b)) return "Bajo";',
  '  if(b==="€€"||b==="2"||/^medio$/i.test(b)) return "Medio";',
  '  if(b==="€€€"||b==="3"||/^alto$/i.test(b)) return "Alto";',
  '  if(/€€€/.test(b)) return "Alto";',
  '  if(/€€/.test(b)) return "Medio";',
  '  if(/€/.test(b)) return "Bajo";',
  '  return b;',
  '}',
  'function cleanActions(){',
  '  ["btnMaps","btnGlovo"].forEach(function(id){',
  '    var el=document.getElementById(id); if(el) el.remove();',
  '  });',
  '  document.querySelectorAll("a,button").forEach(function(n){',
  '    var t=(n.textContent||"").replace(/\s+/g," ").trim();',
  '    if(/Ver restaurantes|Pedir a domicilio|Glovo|cerca de ti|Ver cerca/i.test(t)) n.remove();',
  '  });',
  '}',
  'function fixTags(){',
  '  var tags=document.getElementById("resultTags");',
  '  if(!tags) return;',
  '  tags.querySelectorAll("span").forEach(function(s){',
  '    var t=(s.textContent||"").trim();',
  '    if(/^€+$/.test(t) || t==="€" || t==="€€" || t==="€€€"){',
  '      s.textContent=budgetLabel(t);',
  '    }',
  '  });',
  '}',
  'function boot(){',
  '  cleanActions(); fixTags();',
  '  var tags=document.getElementById("resultTags");',
  '  if(tags&&window.MutationObserver){',
  '    new MutationObserver(function(){fixTags();cleanActions();}).observe(tags,{childList:true,subtree:true,characterData:true});',
  '  }',
  '  setInterval(function(){cleanActions();fixTags();},600);',
  '}',
  // Parchear enhanceResult si existe en el upgrade',
  'var _orig;',
  'Object.defineProperty(window,"__rfBudgetLabel",{value:budgetLabel});',
  'if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();',
  'window.addEventListener("load",boot);',
  '})();',
  '</script>'
].join('');

function run() {
  if (!fs.existsSync(INDEX)) return;
  var html = fs.readFileSync(INDEX, 'utf8');
  html = html.replace(/<script id="rf-panel-budget-labels">[\s\S]*?<\/script>\s*/gi, '');
  if (/<\/body>/i.test(html)) html = html.replace(/<\/body>/i, SCRIPT + '\n</body>');
  fs.writeFileSync(INDEX, html, 'utf8');
  console.log('[panel-budget] Bajo/Medio/Alto + sin Maps/Glovo');
}

if (require.main === module) run();
module.exports = { run };
