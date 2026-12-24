'use strict';
/**
 * Fix ruleta: demasiados platos = segmentos ilegibles.
 * - Limita a 12 platos en la rueda
 * - Fuente mas grande y truncado inteligente
 */
const fs = require('fs');
const path = require('path');
const DIST = path.join(__dirname, '..', 'dist');

const NEW_DRAW_CHUNK = "var fontSize = Math.max(11, Math.min(16, radius / Math.max(8, n * 0.55)));\n        ctx.font = '700 ' + fontSize + 'px \\"DM Sans\\", system-ui, sans-serif';\n        var raw = dishes[i].name;\n        var maxChars = n <= 8 ? 18 : (n <= 12 ? 14 : 10);\n        var label = raw.length > maxChars ? raw.slice(0, maxChars - 1) + '…' : raw;\n        ctx.fillText(label, radius - 12, 4);";

function walk(dir, cb) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, cb);
    else if (/\.html$/i.test(e.name)) cb(p);
  }
}

function patchHtml(html) {
  let out = html;
  let changed = false;

  if (out.includes('radius / 15.5') && out.includes('raw.length > 14')) {
    out = out.replace(
      /ctx\.font\s*=\s*'700 '\s*\+\s*Math\.max\(9,\s*radius\s*\/\s*15\.5\)\s*\+\s*'px "DM Sans", system-ui, sans-serif';\s*var raw\s*=\s*dishes\[i\]\.name;\s*var label\s*=\s*raw\.length\s*>\s*14\s*\?\s*raw\.slice\(0,\s*12\)\s*\+\s*'…'\s*:\s*raw;\s*ctx\.fillText\(label,\s*radius\s*-\s*14,\s*4\);/g,
      NEW_DRAW_CHUNK
    );
    if (out.includes('maxChars')) changed = true;
  }

  if (!out.includes('rf-wheel-limit-12') && out.includes('id="wheel"')) {
    const inject = [
      '<script id="rf-wheel-limit-12">',
      '(function(){',
      'function limitDishes(list){',
      '  if(!list||list.length<=12)return list;',
      '  var copy=list.slice();',
      '  for(var i=copy.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=copy[i];copy[i]=copy[j];copy[j]=t;}',
      '  return copy.slice(0,12);',
      '}',
      'function improveDraw(obj){',
      '  if(!obj||typeof obj.draw!=="function")return;',
      '  var orig=obj.draw.bind(obj);',
      '  obj.draw=function(){',
      '    if(this.dishes&&this.dishes.length>12)this.dishes=limitDishes(this.dishes);',
      '    return orig();',
      '  };',
      '  if(obj.dishes&&obj.dishes.length>12){obj.dishes=limitDishes(obj.dishes);try{obj.draw();}catch(e){}}',
      '}',
      'function patch(){',
      '  var canvas=document.getElementById("wheel");',
      '  if(!canvas)return;',
      '  var keys=Object.keys(window);',
      '  for(var k=0;k<keys.length;k++){',
      '    try{var obj=window[keys[k]];',
      '      if(obj&&obj.dishes&&Array.isArray(obj.dishes)&&typeof obj.draw==="function")improveDraw(obj);',
      '    }catch(e){}',
      '  }',
      '  // Also scan for objects on common names',
      '  ["wheel","Wheel","ruleta","Ruleta","app","App"].forEach(function(n){try{if(window[n])improveDraw(window[n]);}catch(e){}});',
      '}',
      'if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",patch);',
      'else patch();',
      'setTimeout(patch,400);',
      'setTimeout(patch,1200);',
      'setTimeout(patch,2500);',
      '})();',
      '</script>'
    ].join('\n');
    if (/<\/body>/i.test(out)) {
      out = out.replace(/<\/body>/i, inject + '\n</body>');
      changed = true;
    }
  }

  return { out: out, changed: changed };
}

function run() {
  if (!fs.existsSync(DIST)) throw new Error('No existe dist/');
  var n = 0;
  walk(DIST, function(file) {
    var html = fs.readFileSync(file, 'utf8');
    if (!html.includes('id="wheel"') && !html.includes('radius / 15.5')) return;
    var result = patchHtml(html);
    if (result.changed) {
      fs.writeFileSync(file, result.out, 'utf8');
      n++;
    }
  });
  console.log('[wheel-fix] Ruleta parcheada en ' + n + ' paginas (max 12 platos, tipografia legible).');
}

if (require.main === module) run();
module.exports = { run };
