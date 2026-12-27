'use strict';
const fs = require('fs');
const path = require('path');
const INDEX = path.join(__dirname, '..', 'dist', 'index.html');

// Etiquetas finales que verá el usuario
const LABEL = {
  low: 'Bajo 💶',
  mid: 'Medio 💶',
  high: 'Alto 💶'
};

const BUDGET_FN =
  "(function(b){b=String(b||'');var n=0;for(var i=0;i<b.length;i++){if(b.charAt(i)==='€')n++;}" +
  "return n>=3?'Alto 💶':(n===2?'Medio 💶':'Bajo 💶');})(dish.budget)";

function patchBudgetInHtml(html) {
  if (html.indexOf("💶 ' + dish.budget") !== -1) {
    html = html.split("💶 ' + dish.budget").join("' + " + BUDGET_FN);
  }
  if (html.indexOf('💶 " + dish.budget') !== -1) {
    html = html.split('💶 " + dish.budget').join('" + ' + BUDGET_FN);
  }
  html = html.replace(/💶\s*'\s*\+\s*dish\.budget/g, "' + " + BUDGET_FN);
  html = html.replace(/💶\s*"\s*\+\s*dish\.budget/g, '" + ' + BUDGET_FN);
  return html;
}

const RUNTIME = [
  '<script id="rf-panel-budget-labels">',
  '(function(){',
  'function toLabel(raw){',
  '  var s=String(raw||"");',
  '  if(/^\s*(Bajo|Medio|Alto)\s*💶\s*$/i.test(s)) return null;',
  '  var n=0;',
  '  for(var i=0;i<s.length;i++){ if(s.charAt(i)==="€") n++; }',
  '  if(n>=3 || /alto/i.test(s)) return "Alto 💶";',
  '  if(n===2 || /medio/i.test(s)) return "Medio 💶";',
  '  if(n>=1 || s.indexOf("💶")!==-1 || /bajo/i.test(s)) return "Bajo 💶";',
  '  return null;',
  '}',
  'function fix(){',
  '  var tags=document.getElementById("resultTags");',
  '  if(!tags) return;',
  '  var spans=tags.getElementsByTagName("span");',
  '  for(var i=0;i<spans.length;i++){',
  '    var t=spans[i].textContent||"";',
  '    if(t.indexOf("€")===-1 && t.indexOf("💶")===-1 && !/bajo|medio|alto/i.test(t)) continue;',
  '    var label=toLabel(t);',
  '    if(label) spans[i].textContent=label;',
  '  }',
  '}',
  'setInterval(fix,150);',
  'document.addEventListener("DOMContentLoaded",fix);',
  'window.addEventListener("load",fix);',
  '})();',
  '</script>'
].join('');

function run() {
  if (!fs.existsSync(INDEX)) return;
  var html = fs.readFileSync(INDEX, 'utf8');
  html = html.replace(/<script id="rf-panel-budget-labels">[\s\S]*?<\/script>\s*/gi, '');
  var before = html;
  html = patchBudgetInHtml(html);
  var patched = html !== before;
  if (/<\/body>/i.test(html)) html = html.replace(/<\/body>/i, RUNTIME + '\n</body>');
  fs.writeFileSync(INDEX, html, 'utf8');
  console.log('[panel-budget] Bajo 💶 / Medio 💶 / Alto 💶 (origen_patched=' + patched + ')');
}

if (require.main === module) run();
module.exports = { run };
