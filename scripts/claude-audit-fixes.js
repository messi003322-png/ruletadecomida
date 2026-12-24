'use strict';
const fs = require('fs');
const path = require('path');
const DIST = path.join(__dirname, '..', 'dist');

const TEXT_REPLACEMENTS = [
  [/D\u00f3nde comer Madrid/g, 'D\u00f3nde comer en Madrid'],
  [/d\u00f3nde comer Madrid/g, 'd\u00f3nde comer en Madrid'],
  [/donde comer Madrid/g, 'donde comer en Madrid'],
  [/D\u00f3nde comer Barcelona/g, 'D\u00f3nde comer en Barcelona'],
  [/D\u00f3nde comer Valencia/g, 'D\u00f3nde comer en Valencia'],
  [/D\u00f3nde comer Sevilla/g, 'D\u00f3nde comer en Sevilla'],
  [/D\u00f3nde comer M\u00e1laga/g, 'D\u00f3nde comer en M\u00e1laga'],
  [/D\u00f3nde comer Bilbao/g, 'D\u00f3nde comer en Bilbao'],
  [/D\u00f3nde comer Zaragoza/g, 'D\u00f3nde comer en Zaragoza'],
  [/ingredientes principales de Madrid/g, 'ingredientes y producto de temporada'],
  [/ingredientes principales de ([A-Z\u00c1\u00c9\u00cd\u00d3\u00da\u00d1][a-z\u00e1\u00e9\u00ed\u00f3\u00fa\u00f1]+)/g, 'ingredientes y producto t\u00edpico de $1'],
  [/ciudad con ciudad que come tarde/g, 'ciudad donde se cena m\u00e1s tarde'],
  [/Buscar restaurantes en Google Maps/g, ''],
  [/Sin listas interminables ni bloques repetidos\.?/g, ''],
  [/Comidas Por Ciudad: cu\u00e1ndo elegirla y c\u00f3mo decidir/g, 'Comidas por ciudad: gu\u00edas para decidir qu\u00e9 comer'],
  [/si te apetece comidas por ciudad hoy/g, 'qu\u00e9 te apetece comer hoy seg\u00fan la ciudad'],
  [/Comidas Por Ciudad en /g, 'Ideas de comida en '],
  [/Comidas Por Ciudad/g, 'Comidas por ciudad'],
  [/establecimiento especializado en Madrid/g, 'opciones para comer en Madrid'],
  [/Champinones/g, 'Champi\u00f1ones'],
  [/champinones/g, 'champi\u00f1ones'],
  [/Salmon(?![a-z])/g, 'Salm\u00f3n'],
  [/salmon(?![a-z])/g, 'salm\u00f3n'],
  [/Sarten(?![a-z])/g, 'Sart\u00e9n'],
  [/sarten(?![a-z])/g, 'sart\u00e9n'],
  [/Limon(?![a-z])/g, 'Lim\u00f3n'],
  [/limon(?![a-z])/g, 'lim\u00f3n'],
  [/Que cenar/g, 'Qu\u00e9 cenar'],
  [/que cenar hoy/g, 'qu\u00e9 cenar hoy']
];

const CITIES = ['madrid','barcelona','valencia','sevilla','malaga','bilbao','zaragoza','murcia','palma','las-palmas','alicante','cordoba','valladolid','vigo','gijon','hospitalet','vitoria','a-coruna','granada','elche'];

function walk(dir, cb) {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, cb);
    else if (/\.html$/i.test(e.name)) cb(p);
  }
}
function ensureDir(d) { fs.mkdirSync(d, { recursive: true }); }
function relPath(file) { return path.relative(DIST, file).replace(/\\/g, '/'); }

function applyTextFixes(html) {
  let out = html;
  for (const [re, rep] of TEXT_REPLACEMENTS) out = out.replace(re, rep);
  return out;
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

function isThinDeepPage(rel) {
  const parts = rel.replace(/\/index\.html$/i, '').split('/').filter(Boolean);
  const moments = ['desayuno','almuerzo','merienda','cena','brunch','media-manana','noche'];
  const first = parts[0] || '';
  const isCity = moments.some(moment => fs.existsSync(path.join(DIST, first, moment, 'index.html')));
  // City + food hubs and city + moment + food pages stay out of the index
  // until they have Search Console traffic evidence and verified local value.
  if (isCity && parts.length >= 2 && (
    (parts.length >= 3 && moments.includes(parts[1])) ||
    (parts.length === 2 && !moments.includes(parts[1]))
  )) return true;
  if (/^ruleta-de-[a-z0-9-]+\/?index\.html$/i.test(rel)) return true;
  return false;
}

function writeQueCenarHoy() {
  const dir = path.join(DIST, 'que-cenar-hoy');
  ensureDir(dir);
  const html = `<!DOCTYPE html>\n<html lang="es"><head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>\u00bfQu\u00e9 cenar hoy? Ideas r\u00e1pidas, baratas y f\u00e1ciles | Ruleta de Comida</title>\n<meta name="description" content="\u00bfNo sabes qu\u00e9 cenar hoy? Ideas concretas en minutos: r\u00e1pidas, baratas, ligeras o sin cocinar. Gira la ruleta o elige seg\u00fan tiempo y presupuesto.">\n<link rel="canonical" href="https://www.ruletadecomida.es/que-cenar-hoy/">\n<meta property="og:title" content="\u00bfQu\u00e9 cenar hoy?">\n<meta property="og:image" content="https://www.ruletadecomida.es/logo.png">\n</head><body>\n<main style="max-width:720px;margin:0 auto;padding:24px 16px 64px;font-family:system-ui,sans-serif;line-height:1.65;color:#1a1f1c">\n<p><a href="/" style="color:#d93d00;font-weight:700;text-decoration:none">\u2190 Ruleta de Comida</a></p>\n<h1 style="font-size:clamp(1.8rem,5vw,2.6rem);line-height:1.1">\u00bfQu\u00e9 cenar hoy?</h1>\n<p style="color:#5a6b62">Si no sabes qu\u00e9 preparar esta noche, aqu\u00ed tienes ideas concretas para decidir sin perder media hora.</p>\n<p style="margin:20px 0"><a href="/#ruleta" style="display:inline-flex;background:linear-gradient(135deg,#ff4d12,#ff7a3c);color:#fff;font-weight:800;padding:14px 22px;border-radius:14px;text-decoration:none">Girar la ruleta de comida</a></p>\n<h2>6 ideas para cenar hoy</h2>\n<ol>\n<li><strong>Tortilla francesa</strong> con ensalada \u2014 10 minutos.</li>\n<li><strong>Pasta al pesto</strong> o con tomate \u2014 15 minutos.</li>\n<li><strong>Wrap de pollo o verduras</strong> \u2014 ideal para uno.</li>\n<li><strong>Arroz salteado con huevo</strong> \u2014 aprovecha arroz de nevera.</li>\n<li><strong>Ensalada de garbanzos</strong> \u2014 sin fuego, 8 minutos.</li>\n<li><strong>Quesadillas</strong> de queso y verduras \u2014 12 minutos.</li>\n</ol>\n<h2>Elige seg\u00fan tu situaci\u00f3n</h2>\n<ul>\n<li><strong>Menos de 15 minutos:</strong> huevos, wraps, legumbres, tostadas.</li>\n<li><strong>Presupuesto ajustado:</strong> pasta, arroz, huevos, legumbres de bote.</li>\n<li><strong>Para una persona:</strong> raciones peque\u00f1as.</li>\n<li><strong>Sin ganas de cocinar:</strong> gira la ruleta o monta un plato fr\u00edo.</li>\n<li><strong>M\u00e1s ligero:</strong> ensalada completa o pescado a la plancha.</li>\n</ul>\n<h2>Tres preguntas antes de decidir</h2>\n<ol><li>\u00bfCu\u00e1ntos minutos tienes?</li><li>\u00bfCu\u00e1nto quieres gastar?</li><li>\u00bfLigero o contundente?</li></ol>\n<p style="margin:24px 0"><a href="/#ruleta" style="display:inline-flex;background:#1a1f1c;color:#fff;font-weight:700;padding:12px 20px;border-radius:12px;text-decoration:none">Decidir mi cena con la ruleta</a></p>\n<ul>\n<li><a href="/cena/">Ideas para cenar</a></li>\n<li><a href="/madrid/">Qu\u00e9 cenar en Madrid</a></li>\n<li><a href="/barcelona/">Qu\u00e9 cenar en Barcelona</a></li>\n</ul>\n</main></body></html>`;
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
}

function writeComidasPorCiudad() {
  const dir = path.join(DIST, 'comidas-por-ciudad');
  ensureDir(dir);
  const links = [['Madrid','/madrid/'],['Barcelona','/barcelona/'],['Valencia','/valencia/'],['Sevilla','/sevilla/'],['M\u00e1laga','/malaga/'],['Bilbao','/bilbao/'],['Zaragoza','/zaragoza/'],['Alicante','/alicante/']];
  const lis = links.map(([n,h]) => '<li style="margin:8px 0"><a href="'+h+'" style="color:#d93d00;font-weight:650">Ideas de comida en '+n+'</a></li>').join('\n');
  const html = `<!DOCTYPE html>\n<html lang="es"><head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Comidas por ciudad en Espa\u00f1a | Ruleta de Comida</title>\n<meta name="description" content="Gu\u00edas de comida por ciudad: Madrid, Barcelona, Valencia, Sevilla y m\u00e1s.">\n<link rel="canonical" href="https://www.ruletadecomida.es/comidas-por-ciudad/">\n</head><body>\n<main style="max-width:720px;margin:0 auto;padding:24px 16px 64px;font-family:system-ui,sans-serif;line-height:1.65">\n<p><a href="/" style="color:#d93d00;font-weight:700;text-decoration:none">\u2190 Ruleta de Comida</a></p>\n<h1>Comidas por ciudad</h1>\n<p style="color:#5a6b62">Elige tu ciudad para ver ideas seg\u00fan el momento del d\u00eda.</p>\n<p><a href="/#ruleta" style="display:inline-flex;background:linear-gradient(135deg,#ff4d12,#ff7a3c);color:#fff;font-weight:800;padding:12px 20px;border-radius:12px;text-decoration:none">Girar la ruleta</a></p>\n<h2>Ciudades principales</h2>\n<ul>${lis}</ul>\n</main></body></html>`;
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
}

function writeLegalPages() {
  const pages = [
    { slug: 'aviso-legal', title: 'Aviso legal', body: '<h1>Aviso legal</h1><p>Este sitio web, <strong>ruletadecomida.es</strong>, ofrece una herramienta gratuita de orientaci\u00f3n para decidir qu\u00e9 comer. Los contenidos son informativos.</p><p>Para contactar usa la p\u00e1gina de <a href="/contacto/">contacto</a>.</p><p>Las marcas de terceros pertenecen a sus titulares.</p>' },
    { slug: 'privacidad', title: 'Pol\u00edtica de privacidad', body: '<h1>Pol\u00edtica de privacidad</h1><p>Ruleta de Comida puede usar herramientas de medici\u00f3n, anuncios o servicios de terceros con cookies.</p><h2>Datos</h2><ul><li>Datos t\u00e9cnicos de navegaci\u00f3n.</li><li>Datos que env\u00edes por contacto.</li></ul><h2>Finalidad</h2><p>Mejorar el servicio y, si aplica, publicidad.</p><p>Puedes ejercer derechos escribiendo desde <a href="/contacto/">contacto</a>.</p>' },
    { slug: 'cookies', title: 'Pol\u00edtica de cookies', body: '<h1>Pol\u00edtica de cookies</h1><p>Cookies t\u00e9cnicas, de anal\u00edtica y de publicidad (si hay anuncios).</p><p>Puedes gestionarlas en tu navegador. Ver tambi\u00e9n <a href="/privacidad/">privacidad</a>.</p>' },
    { slug: 'contacto', title: 'Contacto', body: '<h1>Contacto</h1><p>Sugerencias, errores o colaboraciones sobre Ruleta de Comida: usa este canal indicando el asunto.</p><p>No atendemos pedidos de comida ni reservas.</p><p><a href="/">Volver al inicio</a></p>' }
  ];
  for (const p of pages) {
    const dir = path.join(DIST, p.slug);
    ensureDir(dir);
    const html = `<!DOCTYPE html>\n<html lang="es"><head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${p.title} | Ruleta de Comida</title>\n<link rel="canonical" href="https://www.ruletadecomida.es/${p.slug}/">\n</head><body>\n<main style="max-width:720px;margin:0 auto;padding:24px 16px 64px;font-family:system-ui,sans-serif;line-height:1.65">\n<p><a href="/" style="color:#d93d00;font-weight:700;text-decoration:none">\u2190 Inicio</a></p>\n${p.body}\n<hr style="margin:32px 0;border:none;border-top:1px solid #e8e4de">\n<p style="font-size:.9rem"><a href="/aviso-legal/">Aviso legal</a> \u00b7 <a href="/privacidad/">Privacidad</a> \u00b7 <a href="/cookies/">Cookies</a> \u00b7 <a href="/contacto/">Contacto</a></p>\n</main></body></html>`;
    fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
  }
}

function patchFooterLegal(html) {
  if (html.includes('/aviso-legal/')) return html;
  const legal = '<nav aria-label="Legal" style="display:flex;flex-wrap:wrap;gap:10px 14px;justify-content:center;padding:16px;font-size:.85rem"><a href="/aviso-legal/">Aviso legal</a><a href="/privacidad/">Privacidad</a><a href="/cookies/">Cookies</a><a href="/contacto/">Contacto</a></nav>';
  if (/<\/body>/i.test(html)) return html.replace(/<\/body>/i, legal + '\n</body>');
  return html;
}

function fixWhatsAppAndShare(html) {
  return html
    .replace(/me ha salido Pizza/gi, 'estoy eligiendo cena con Ruleta de Comida')
    .replace(/me ha salido ([A-Za-z\u00c1\u00c9\u00cd\u00d3\u00da\u00e1\u00e9\u00ed\u00f3\u00fa\u00f1\u00d1 ]+)/gi, 'estoy usando Ruleta de Comida para decidir qu\u00e9 comer');
}

function fixAntojosLinks(html, rel) {
  const m = rel.match(/^(madrid|barcelona|valencia|sevilla|malaga|bilbao|zaragoza)\//i);
  if (!m) return html;
  const city = m[1].toLowerCase();
  return html.replace(/href="\/madrid\/?"/g, 'href="/' + city + '/"');
}

function run() {
  if (!fs.existsSync(DIST)) throw new Error('No existe dist/');
  let textFixed = 0, noindexed = 0;
  walk(DIST, (file) => {
    let html = fs.readFileSync(file, 'utf8');
    const rel = relPath(file);
    const before = html;
    html = applyTextFixes(html);
    html = fixWhatsAppAndShare(html);
    html = fixAntojosLinks(html, rel);
    if (isThinDeepPage(rel)) { html = injectNoIndex(html); noindexed++; }
    if (rel === 'index.html' || (rel.endsWith('/index.html') && rel.split('/').length <= 2)) {
      html = patchFooterLegal(html);
    }
    if (html !== before) { fs.writeFileSync(file, html, 'utf8'); textFixed++; }
  });
  fs.rmSync(path.join(DIST, 'que-cenar-hoy'), { recursive: true, force: true });
  writeComidasPorCiudad();
  writeLegalPages();

  console.log('[claude-audit-fixes] fixed=', textFixed, 'noindex=', noindexed);
}

if (require.main === module) run();
module.exports = { run };
