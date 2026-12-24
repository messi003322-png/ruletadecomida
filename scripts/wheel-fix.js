'use strict';
const fs = require('fs');
const path = require('path');
const DIST = path.join(__dirname, '..', 'dist');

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

  // 1) Limit dishes at constructor
  if (out.includes('function Roulette(canvas, dishes)') && out.includes('this.dishes = dishes;') && !out.includes('rfWheelCap')) {
    out = out.replace(
      /function Roulette\(canvas, dishes\)\s*\{\s*this\.canvas\s*=\s*canvas;\s*this\.ctx\s*=\s*canvas\.getContext\('2d'\);\s*this\.dishes\s*=\s*dishes;/, 
      "function Roulette(canvas, dishes) {\n    this.canvas = canvas;\n    this.ctx = canvas.getContext('2d');\n    var rfWheelCap = 12;\n    this.dishes = (dishes && dishes.length > rfWheelCap) ? dishes.slice().sort(function(){return Math.random()-0.5}).slice(0, rfWheelCap) : dishes;"
    );
    if (out.includes('rfWheelCap')) changed = true;
  }

  // 2) Better font + truncation based on segment count
  if (out.includes("radius / 15.5") && out.includes('raw.length > 14')) {
    const before = out;
    out = out.replace(
      /ctx\.font\s*=\s*'700 '\s*\+\s*Math\.max\(9,\s*radius\s*\/\s*15\.5\)\s*\+\s*'px "DM Sans", system-ui, sans-serif';\s*var raw\s*=\s*dishes\[i\]\.name;\s*var label\s*=\s*raw\.length\s*>\s*14\s*\?\s*raw\.slice\(0,\s*12\)\s*\+\s*'…'\s*:\s*raw;\s*ctx\.fillText\(label,\s*radius\s*-\s*14,\s*4\);/,
      "var fontSize = Math.max(11, Math.min(15, radius / Math.max(7, n * 0.5)));\n        ctx.font = '700 ' + fontSize + 'px \"DM Sans\", system-ui, sans-serif';\n        var raw = dishes[i].name;\n        var maxChars = n <= 8 ? 16 : (n <= 12 ? 13 : 10);\n        var label = raw.length > maxChars ? raw.slice(0, maxChars - 1) + '…' : raw;\n        ctx.fillText(label, radius - 12, 4);"
    );
    if (out !== before) changed = true;
  }

  // 3) When filters update dishes, also cap
  if (out.includes('.dishes =') && !out.includes('rfCapDishes')) {
    // soft runtime safety net
    if (!out.includes('rf-wheel-limit-12') && out.includes('id="wheel"')) {
      const inject = '<script id="rf-wheel-limit-12">(function(){function cap(a){if(!a||a.length<=12)return a;var c=a.slice();for(var i=c.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=c[i];c[i]=c[j];c[j]=t;}return c.slice(0,12);}var _R=window.Roulette;if(typeof _R==="function"){window.Roulette=function(canvas,dishes){return new _R(canvas,cap(dishes));};window.Roulette.prototype=_R.prototype;}document.addEventListener("click",function(){setTimeout(function(){try{var keys=Object.keys(window);for(var i=0;i<keys.length;i++){var o=window[keys[i]];if(o&&o.dishes&&o.dishes.length>12&&typeof o.draw==="function"){o.dishes=cap(o.dishes);o.draw();}}}catch(e){}},50);},true);})();</script>';
      if (/<\/body>/i.test(out)) {
        out = out.replace(/<\/body>/i, inject + '\n</body>');
        changed = true;
      }
    }
  }

  return { out: out, changed: changed };
}

function run() {
  if (!fs.existsSync(DIST)) throw new Error('No existe dist/');
  var n = 0;
  walk(DIST, function(file) {
    var html = fs.readFileSync(file, 'utf8');
    if (html.indexOf('Roulette') === -1 && html.indexOf('id="wheel"') === -1) return;
    var result = patchHtml(html);
    if (result.changed) {
      fs.writeFileSync(file, result.out, 'utf8');
      n++;
    }
  });
  console.log('[wheel-fix] Ruleta arreglada en ' + n + ' paginas: max 12 platos + texto legible.');
}

if (require.main === module) run();
module.exports = { run };
