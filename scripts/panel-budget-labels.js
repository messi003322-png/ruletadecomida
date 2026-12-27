'use strict';
const fs = require('fs');
const path = require('path');
const INDEX = path.join(__dirname, '..', 'dist', 'index.html');

const SCRIPT = [
  '<script id="rf-panel-budget-labels">',
  '(function(){',
  'function budgetLabel(raw){',
  '  var t=String(raw||"").replace(/[💶💵💰]/g,"").replace(/\s+/g,"").trim();',
  '  // contar simbolos euro',
  '  var euros=(t.match(/€/g)||[]).length;',
  '  if(euros>=3||/^alto$/i.test(t)) return "Alto";',
  '  if(euros===2||/^medio$/i.test(t)) return "Medio";',
  '  if(euros===1||/^bajo$/i.test(t)||t==="1") return "Bajo";',
  '  if(/€€€/.test(String(raw))) return "Alto";',
  '  if(/€€/.test(String(raw))) return "Medio";',
  '  if(/€/.test(String(raw))) return "Bajo";',
  '  return null;',
  '}',
  'function isBudgetText(t){',
  '  t=String(t||"");',
  '  return /€|💶|bajo|medio|alto/i.test(t) && !/min/i.test(t);',
  '}',
  'function cleanActions(){',
  '  ["btnMaps","btnGlovo"].forEach(function(id){var el=document.getElementById(id);if(el)el.remove();});',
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
  '    if(!isBudgetText(t)) return;',
  '    var label=budgetLabel(t);',
  '    if(label) s.textContent=label;',
  '  });',
  '  // por si el presupuesto esta en un nodo de texto suelto',
  '  tags.childNodes.forEach(function(node){',
  '    if(node.nodeType===3){',
  '      var t=node.textContent.trim();',
  '      var label=budgetLabel(t);',
  '      if(label) node.textContent=label;',
  '    }',
  '  });',
  '}',
  'function boot(){',
  '  cleanActions(); fixTags();',
  '  var tags=document.getElementById("resultTags");',
  '  var result=document.getElementById("result");',
  '  if(window.MutationObserver){',
  '    if(tags) new MutationObserver(function(){fixTags();}).observe(tags,{childList:true,subtree:true,characterData:true});',
  '    if(result) new MutationObserver(function(){fixTags();cleanActions();}).observe(result,{childList:true,subtree:true,attributes:true});',
  '  }',
  '  setInterval(function(){cleanActions();fixTags();},400);',
  '}',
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
  console.log('[panel-budget] Bajo/Medio/Alto forzado (detecta 💶 y €)');
}

if (require.main === module) run();
module.exports = { run };
