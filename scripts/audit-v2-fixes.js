'use strict';
/**
 * Audit v2 — errores urgentes SEO + textos + portada
 */
const fs = require('fs');
const path = require('path');
const DIST = path.join(__dirname, '..', 'dist');

const CITIES = [
  'madrid','barcelona','valencia','sevilla','malaga','bilbao','zaragoza',
  'murcia','palma','las-palmas','alicante','cordoba','valladolid','vigo',
  'gijon','granada','elche','oviedo','santander','pamplona','logrono'
];

const REPLACEMENTS = [
  [/encontrar los en /gi, 'encontrar opciones en '],
  [/encontrar los de /gi, 'encontrar opciones de '],
  [/D\u00f3nde comer Madrid/g, 'D\u00f3nde comer en Madrid'],
  [/d\u00f3nde comer Madrid/g, 'd\u00f3nde comer en Madrid'],
  [/donde comer Madrid/g, 'donde comer en Madrid'],
  [/D\u00f3nde comer Sevilla/g, 'D\u00f3nde comer en Sevilla'],
  [/D\u00f3nde comer Barcelona/g, 'D\u00f3nde comer en Barcelona'],
  [/D\u00f3nde comer Valencia/g, 'D\u00f3nde comer en Valencia'],
  [/Que Cenar Hoy/g, 'Qu\u00e9 cenar hoy'],
  [/Que cenar hoy/g, 'Qu\u00e9 cenar hoy'],
  [/\bAlmorzar\b/g, 'Comida'],
  [/\balmorzar\b/g, 'comida'],
  [/\bAlmuerzo\b/g, 'Comida'],
  [/\balmuerzo\b/g, 'comida'],
  // keep URL paths intact — fix only visible labels after path rewrites carefully
];

function walk(dir, cb) {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, cb);
    else if (/\.html$/i.test(e.name)) cb(p);
  }
}

function relPath(file) {
  return path.relative(DIST, file).replace(/\\/g, '/');
}

function injectNoIndex(html) {
  if (/name=["']robots["']/i.test(html)) {
    return html.replace(/<meta[^>]+name=["']robots["'][^>]*>/i, '<meta name="robots" content="noindex,follow">');
  }
  if (/<\/head>/i.test(html)) {
    return html.replace(/<\/head>/i, '<meta name="robots" content="noindex,follow">\n</head>');
  }
  return html;
}

function isCityFoodClone(rel) {
  const parts = rel.replace(/\/index\.html$/i, '').split('/').filter(Boolean);
  if (parts.length < 2) return false;
  if (!CITIES.includes(parts[0])) return false;
  const moments = new Set(['desayuno','almuerzo','comida','merienda','cena','brunch']);
  // /madrid/pizza/ or /madrid/cena/pizza/
  if (parts.length === 2 && !moments.has(parts[1])) return true;
  if (parts.length >= 3) return true;
  return false;
}

function fixCrossCityLinks(html, rel) {
  const m = rel.match(/^([a-z0-9-]+)\//);
  if (!m || !CITIES.includes(m[1])) return html;
  const city = m[1];
  let out = html;
  // Any hardcoded /madrid/ on a non-madrid city page → current city
  if (city !== 'madrid') {
    out = out.replace(/href=\"\/madrid\/?\"/g, 'href="/' + city + '/"');
    out = out.replace(/href=\"\/madrid\/([^\"]*)\"/g, function(_, rest) {
      return 'href="/' + city + '/' + rest + '"';
    });
  }
  // "Qu\u00e9 cenar en Madrid" text on other cities when it's a nav label to wrong place
  return out;
}

function fixSpinLinksOnCityFood(html) {
  // Spin buttons that dump to home without context → home ruleta anchor
  return html
    .replace(/href=\"\/?\"(\s[^>]*class=\"[^\"]*spin)/gi, 'href="/#ruleta"$1')
    .replace(/href=\"\/\"(\s*>\s*Girar)/gi, 'href="/#ruleta"$1');
}

function cleanHomepage(html) {
  let out = html;
  // Hide secondary recommender blocks that compete with the wheel
  out = out.replace(
    /<section[^>]*id=\"rf-decision-helper\"[\s\S]*?<\/section>/i,
    '<!-- rf-decision-helper removed: competes with ruleta -->'
  );
  out = out.replace(
    /<div[^>]*id=\"rfBudgetTimePeople\"[\s\S]*?<\/div>/i,
    '<!-- budget/time/people helper removed -->'
  );
  // Soft-hide empty hub links if pages are thin
  out = out.replace(/href=\"\/cena-rapida\/?\"/g, 'href="/cena/"');
  out = out.replace(/href=\"\/guia-completa\/?\"/g, 'href="/comidas-por-ciudad/"');
  out = out.replace(/href=\"\/que-cenar-hoy\/?\"/g, 'href="/cena/"');
  // Label consistency on home chips
  out = out.replace(/>\s*Almorzar\s*</g, '>Comida<');
  out = out.replace(/>\s*Almuerzo\s*</g, '>Comida<');
  out = out.replace(/>\s*\u00c1lmuerzo\s*</g, '>Comida<');
  return out;
}

function applyReplacements(html) {
  let out = html;
  for (const [re, rep] of REPLACEMENTS) {
    // Don't break URL paths containing almuerzo
    if (String(re).includes('almuerzo') || String(re).includes('Almuerzo') || String(re).includes('Almorzar')) {
      // only replace in visible text nodes approximately: between tags
      out = out.replace(/>([^<]*)</g, function(full, text) {
        return '>' + text.replace(re, rep) + '<';
      });
    } else {
      out = out.replace(re, rep);
    }
  }
  return out;
}

function run() {
  if (!fs.existsSync(DIST)) throw new Error('No existe dist/');
  let fixed = 0;
  let noidx = 0;

  walk(DIST, (file) => {
    let html = fs.readFileSync(file, 'utf8');
    const rel = relPath(file);
    const before = html;

    html = applyReplacements(html);
    html = fixCrossCityLinks(html, rel);
    html = fixSpinLinksOnCityFood(html);

    if (isCityFoodClone(rel)) {
      html = injectNoIndex(html);
      noidx++;
    }

    if (rel === 'index.html') {
      html = cleanHomepage(html);
    }

    if (html !== before) {
      fs.writeFileSync(file, html, 'utf8');
      fixed++;
    }
  });

  console.log('[audit-v2] files fixed=', fixed, 'city-food noindex=', noidx);
}

if (require.main === module) run();
module.exports = { run };
