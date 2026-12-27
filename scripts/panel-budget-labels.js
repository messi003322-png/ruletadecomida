'use strict';
const fs = require('fs');
const path = require('path');
const INDEX = path.join(__dirname, '..', 'dist', 'index.html');

function patchBudgetInHtml(html) {
  // Parche 1: linea exacta del runtime de la ruleta
  // '<span ...>💶 ' + dish.budget + '</span>'
  html = html.replace(
    /💶 '\s*\+\s*dish\.budget\s*\+/g,
    "' + (function(b){b=String(b||'');var n=(b.match(/€/g)||[]).length;return n>=3?'Alto':(n===2?'Medio':'Bajo');})(dish.budget) + ' · ' + "
  );

  // Variante con comillas dobles
  html = html.replace(
    /💶 "\s*\+\s*dish\.budget\s*\+/g,
    '" + (function(b){b=String(b||"");var n=(b.match(/€/g)||[]).length;return n>=3?"Alto":(n===2?"Medio":"Bajo");})(dish.budget) + " · " + '
  );

  // Parche generico: cualquier concatenacion 💶 + budget
  html = html.replace(
    />💶 '\s*\+\s*([a-zA-Z0-9_.]+)\s*\+/g,
    ">' + (function(b){b=String(b||'');var n=(b.match(/€/g)||[]).length;return n>=3?'Alto':(n===2?'Medio':'Bajo');})($1) + ' · ' + "
  );

  return html;
}

const RUNTIME = [
  '<script id="rf-panel-budget-labels">',
  '(function(){',
  'function toLabel(raw){',
  '  var s=String(raw||"");',
  '  var only=s.split(" ").join("").split("💶").join("").split("💵").join("");',
  '  var n=0; for(var i=0;i<only.length;i++){ if(only.charAt(i)==="€") n++; }',
  '  if(n>=3) return "Alto";',
  '  if(n===2) return "Medio";',
  '  if(n>=1) return "Bajo";',
  '  if(/alto/i.test(s)) return "Alto";',
  '  if(/medio/i.test(s)) return "Medio";',
  '  if(/bajo/i.test(s)) return "Bajo";',
  '  return null;',
  '}',
  'function fix(){',
  '  var tags=document.getElementById("resultTags");',
  '  if(!tags) return;',
  '  var spans=tags.getElementsByTagName("span");',
  '  for(var i=0;i<spans.length;i++){',
  '    var t=spans[i].textContent || "";',
  '    if(t.indexOf("€")===-1 && t.indexOf("💶")===-1) continue;',
  '    var label=toLabel(t);',
  '    if(label) spans[i].textContent=label;',
  '  }',
  '}',
  'setInterval(fix, 200);',
  'if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",fix); else fix();',
  '})();',
  '</script>'
].join('');

function run() {
  if (!fs.existsSync(INDEX)) return;
  var html = fs.readFileSync(INDEX, 'utf8');
  html = html.replace(/<script id="rf-panel-budget-labels">[\s\S]*?<\/script>\s*/gi, '');
  html = patchBudgetInHtml(html);
  if (/<\/body>/i.test(html)) html = html.replace(/<\/body>/i, RUNTIME + '\n</body>');
  fs.writeFileSync(INDEX, html, 'utf8');
  console.log('[panel-budget] Parche origen + runtime Bajo/Medio/Alto');
}

if (require.main === module) run();
module.exports = { run };
