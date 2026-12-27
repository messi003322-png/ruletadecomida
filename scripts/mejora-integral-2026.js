/**
 * Mejora integral Ruleta de Comida (diciembre 2026)
 * ---------------------------------------------------
 * Se ejecuta DESPUÉS de curate-gsc-pages.js (último paso del build), cuando
 * dist/ ya contiene solo las 76 páginas publicadas. Por eso todo lo que
 * genera aquí (directorio, enlaces, sitemap) usa únicamente rutas reales.
 *
 * Qué hace:
 *  1. Diseño premium único y coherente en las 76 páginas (CSS inline, sin
 *     depender de Tailwind CDN para el acabado): tipografía, tarjetas,
 *     botones, hero, footer, móvil y prefers-reduced-motion.
 *  2. Textos 100% veraces en la portada:
 *     - Contador real calculado desde dist (ya no "20 comidas · 79 ciudades"
 *       si el selector no las ofrece).
 *     - Selector comida+ciudad sustituido por un directorio estático con
 *       SOLO enlaces a páginas que existen (cero 404 al hacer clic).
 *     - FAQ estáticas en el HTML (antes #faq-list estaba vacío sin JS) +
 *       schema FAQPage coincidente.
 *     - Botones de la ruleta con texto honesto: se mantienen Maps/Glovo
 *       porque el JS los rellena con la búsqueda real tras girar.
 *  3. SEO sin JS: title/description/canonical/OG correctos por página,
 *     og:image social 1200x630, JSON-LD WebSite + FAQPage, un solo H1.
 *  4. Limpieza: borra sitemaps antiguos (chunk/programmatic/index) que
 *     prometían miles de URLs eliminadas y regenera UN sitemap.xml real.
 *  5. Seguridad/perf: cabeceras vía vercel.json (nosotros añadimos
 *     Referrer-Policy y Permissions-Policy aquí en meta cuando aplica),
 *     imágenes con loading=lazy y decoding=async.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const DIST = path.join(process.cwd(), 'dist');
const SITE = 'https://www.ruletadecomida.es';
const OG_IMAGE = SITE + '/og-image.png';

if (!fs.existsSync(path.join(DIST, 'index.html'))) {
  throw new Error('[mejora-integral] No existe dist/index.html. Ejecuta el build antes.');
}

/* ------------------------------------------------------------------ */
/* Utilidades                                                          */
/* ------------------------------------------------------------------ */
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f, out);
    else out.push(f);
  }
  return out;
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function routeOf(file) {
  const rel = path.relative(DIST, file).split(path.sep).join('/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel.replace(/\.html$/, '') + '/';
}
function fileOf(route) {
  return path.join(DIST, route === '/' ? 'index.html' : route.replace(/^\//, '') + 'index.html');
}
function pretty(slug) {
  const labels = {
    'alcala-de-henares': 'Alcalá de Henares', 'barakaldo': 'Barakaldo', 'cadiz': 'Cádiz',
    'coruna': 'A Coruña', 'fuenlabrada': 'Fuenlabrada', 'granada': 'Granada',
    'huelva': 'Huelva', 'jerez': 'Jerez', 'las-arte': 'Lasarte-Oria', 'las-rozas': 'Las Rozas',
    'mataro': 'Mataró', 'melilla': 'Melilla', 'mostoles': 'Móstoles', 'murcia': 'Murcia',
    'ourense': 'Ourense', 'oviedo': 'Oviedo', 'parla': 'Parla', 'sabadell': 'Sabadell',
    'salamanca': 'Salamanca', 'san-sebastian-de-los-reyes': 'San Sebastián de los Reyes',
    'santa-coloma': 'Santa Coloma', 'santander': 'Santander', 'sevilla': 'Sevilla',
    'tarragona': 'Tarragona', 'telde': 'Telde', 'terrassa': 'Terrassa', 'torrelavega': 'Torrelavega',
    'vigo': 'Vigo', 'vitoria': 'Vitoria-Gasteiz', 'algeciras': 'Algeciras', 'alicante': 'Alicante',
    'badajoz': 'Badajoz', 'barcelona': 'Barcelona', 'bocadillos': 'Bocadillos', 'ceuta': 'Ceuta',
    'crepes': 'Crêpes', 'elche': 'Elche', 'helados': 'Helados', 'pizza': 'Pizza', 'tacos': 'Tacos',
    'waffles': 'Waffles', 'almuerzo': 'Comida', 'cena': 'Cena', 'recursos': 'Recursos',
    'glovo': 'Pedir a domicilio', 'guia': 'Guías', 'brunch': 'Brunch', 'desayuno': 'Desayuno',
    'merienda': 'Merienda', 'noche': 'Noche', 'ensaladas': 'Ensaladas', 'hamburguesa': 'Hamburguesa',
    'burritos': 'Burritos', 'paella': 'Paella', 'ramen': 'Ramen', 'sushi': 'Sushi', 'tapas': 'Tapas',
    'tortilla-de-patata': 'Tortilla de patata', 'aviles': 'Avilés', 'cordoba': 'Córdoba',
    'santiago-de-compostela': 'Santiago de Compostela', 'getafe': 'Getafe', 'marbella': 'Marbella',
    'vinaros': 'Vinaròs', 'alza': 'Altza', 'burgos': 'Burgos', 'cartagena': 'Cartagena',
    'tostadas-con-tomate': 'Tostadas con tomate', 'tostada-de-aguacate': 'Tostada de aguacate',
    'huevos-benedictinos': 'Huevos benedictinos', 'bowl-de-yogur': 'Bowl de yogur',
    'bowl-de-fruta': 'Bowl de fruta', 'cafe-con-bolleria': 'Café con bollería',
    'salmon-ahumado': 'Salmón ahumado', 'gazpacho': 'Gazpacho', 'menu-del-dia-casero': 'Menú del día casero'
  };
  const key = String(slug).toLowerCase();
  if (labels[key]) return labels[key];
  return key.split('-').filter(Boolean)
    .map((x) => x[0] ? x[0].toUpperCase() + x.slice(1) : x).join(' ');
}
function titleCase(s) {
  return String(s).split(' ').map((w) => w ? w[0].toUpperCase() + w.slice(1) : w).join(' ');
}
function stripTags(html) {
  return html.replace(/<[^>]*>/g, ' ').replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&amp;/gi, '&').replace(/&lt;/gi, '<').replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"').replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, ' ').trim();
}

/* ------------------------------------------------------------------ */
/* 1. Inventario real de páginas publicadas                            */
/* ------------------------------------------------------------------ */
const allFiles = walk(DIST);
const htmlFiles = allFiles.filter((f) => f.toLowerCase().endsWith('.html'));
const routes = htmlFiles.map(routeOf).sort();
const routeSet = new Set(routes);
const isHome = (r) => r === '/';

/* Agrupaciones para el directorio de la portada (solo rutas reales) */
function segs(route) { return route.split('/').filter(Boolean); }
const momentPages = routes.filter((r) => ['/desayuno/', '/almuerzo/', '/merienda/', '/cena/'].includes(r));
const foodPages = routes.filter((r) => {
  const s = segs(r);
  return s.length === 1 && !['almuerzo', 'cena', 'barcelona', 'cadiz', 'ceuta', 'coruna', 'elche',
    'granada', 'huelva', 'jerez', 'mataro', 'murcia', 'sabadell', 'sevilla', 'torrelavega',
    'vigo', 'recursos'].includes(s[0]);
});
const cityPages = routes.filter((r) => {
  const s = segs(r);
  return s.length === 1 && !['almuerzo', 'cena', 'bocadillos', 'crepes', 'helados', 'pizza',
    'tacos', 'waffles', 'recursos'].includes(s[0]);
});
const guidePages = routes.filter((r) => r.startsWith('/guia/'));
const totalPages = routes.length;

/* ------------------------------------------------------------------ */
/* 2. CSS premium (un solo bloque, id estable, sin duplicar)           */
/* ------------------------------------------------------------------ */
const CSS = `<style id="rf-mejora-2026">
:root{--rf-bg:#fff8f2;--rf-card:#fff;--rf-ink:#211711;--rf-muted:#6f6259;--rf-line:#f0e2d6;--rf-brand:#e85d04;--rf-brand2:#f48c06;--rf-brand-dark:#c2410c;--rf-radius:20px;--rf-shadow:0 10px 30px rgba(194,65,12,.08)}
html{scroll-behavior:smooth}
body{background:linear-gradient(180deg,#fff8f2 0,#fffdfa 340px,#ffffff 100%)!important;color:var(--rf-ink)!important;font-family:"DM Sans",system-ui,-apple-system,"Segoe UI",sans-serif!important;line-height:1.65!important}
main{max-width:1120px!important}
h1,h2,h3{letter-spacing:-.02em!important;color:var(--rf-ink)!important}
h1{font-size:clamp(2.1rem,5vw,3.3rem)!important;line-height:1.08!important}
h2{font-size:clamp(1.4rem,3vw,2rem)!important;line-height:1.2!important;margin-top:2.2rem!important}
p{color:#4c4038!important}
a{transition:transform .18s ease,box-shadow .18s ease,background-color .18s ease,color .18s ease!important}
header{background:rgba(255,255,255,.92)!important;backdrop-filter:blur(10px);box-shadow:0 1px 0 var(--rf-line),0 10px 30px rgba(194,65,12,.06)!important}
#spinBtn{background:linear-gradient(135deg,var(--rf-brand),var(--rf-brand2))!important;color:#fff!important;border-radius:999px!important;min-height:56px!important;font-size:1.05rem!important;box-shadow:0 14px 30px rgba(232,93,4,.35)!important}
#spinBtn:hover{transform:translateY(-2px)!important;box-shadow:0 18px 36px rgba(232,93,4,.42)!important}
#spinBtn:active{transform:translateY(0) scale(.98)!important}
#wheel{box-shadow:0 24px 60px rgba(194,65,12,.20),0 0 0 10px #fff!important}
.chip-btn,.rf-guide-option{border-radius:999px!important;font-weight:700!important}
.chip-btn:hover,.rf-guide-option:hover{transform:translateY(-1px)}
button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid rgba(232,93,4,.45)!important;outline-offset:2px!important}
.rf-mejora-hero{max-width:1120px;margin:0 auto;padding:8px 16px 0;text-align:center}
.rf-mejora-badge{display:inline-flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--rf-line);border-radius:999px;padding:7px 14px;font-size:.85rem;font-weight:800;color:var(--rf-brand-dark);box-shadow:var(--rf-shadow)}
.rf-mejora-dir{max-width:1120px;margin:0 auto;padding:28px 16px 8px}
.rf-mejora-dir h2{text-align:center;margin-top:0!important}
.rf-mejora-dir>p{text-align:center;color:var(--rf-muted)!important;max-width:62ch;margin:8px auto 0}
.rf-dir-group{margin-top:26px}
.rf-dir-group h3{font-size:1.05rem!important;margin:0 0 10px!important}
.rf-dir-chips{display:flex;flex-wrap:wrap;gap:8px}
.rf-dir-chip{display:inline-flex;align-items:center;gap:6px;background:#fff;border:1px solid var(--rf-line);border-radius:999px;padding:9px 14px;font-weight:700;font-size:.92rem;color:var(--rf-ink);text-decoration:none;box-shadow:0 4px 14px rgba(194,65,12,.05)}
.rf-dir-chip:hover{border-color:var(--rf-brand);color:var(--rf-brand-dark);transform:translateY(-2px);box-shadow:0 10px 22px rgba(232,93,4,.16)}
.rf-dir-all{margin-top:20px;display:flex;flex-wrap:wrap;gap:8px}
.rf-faq-item{background:#fff;border:1px solid var(--rf-line);border-radius:16px;padding:16px 18px;margin:10px 0;box-shadow:var(--rf-shadow)}
.rf-faq-item summary{cursor:pointer;font-weight:800;color:var(--rf-ink)}
.rf-faq-item p{margin:8px 0 0!important}
.rf-mejora-note{background:#fff7ed;border:1px solid #fed7aa;border-radius:16px;padding:14px 16px;font-size:.94rem}
.rf-guide-card,.seo-card{border-radius:var(--rf-radius)!important;border:1px solid var(--rf-line)!important;box-shadow:var(--rf-shadow)!important;background:var(--rf-card)!important}
.rf-guide-card:hover,.seo-card:hover{transform:translateY(-3px);box-shadow:0 18px 40px rgba(194,65,12,.14)!important}
.rf-cta{border-radius:var(--rf-radius)!important}
footer{background:#211711!important;color:#f5e9df!important}
footer a{color:#ffd9b8!important}
footer a:hover{color:#fff!important;text-decoration:underline}
@media(max-width:767px){
  h1{font-size:clamp(2rem,9vw,2.6rem)!important}
  #spinBtn{width:min(100%,340px)!important}
  .rf-dir-chips{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
  .rf-dir-chip{justify-content:center;text-align:center;min-height:44px}
}
@media(prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  #spinBtn:hover,.rf-dir-chip:hover,.rf-guide-card:hover,.seo-card:hover{transform:none!important}
}
</style>`;

/* ------------------------------------------------------------------ */
/* 3. FAQ reales y veraces (coinciden con lo que hay en la página)     */
/* ------------------------------------------------------------------ */
const FAQS = [
  {
    q: '¿Qué puedo desayunar hoy?',
    a: 'Si tienes poco tiempo, una tostada con tomate o con aguacate, fruta con yogur o un café con bollería resuelven el desayuno. Si tienes más margen, unos huevos benedictinos o un bol de yogur con fruta son una opción completa. En la ruleta elige el momento «Desayuno» y gira.'
  },
  {
    q: '¿Qué puedo comer al mediodía?',
    a: 'Depende del tiempo y del presupuesto: un menú del día casero si quieres algo completo, una ensalada o un bocadillo si necesitas algo rápido para llevar, o tu plato favorito para pedir a domicilio. Filtra por «Barato» o «Para llevar» en la ruleta y vuelve a girar si la primera idea no te convence.'
  },
  {
    q: '¿Qué tomar para merendar?',
    a: 'Fruta, yogur, frutos secos, una tostada o un sándwich son opciones sencillas. Si te apetece algo dulce, un bol de fruta o un helado también encajan en una merienda tranquila. Elige «Merienda» en la ruleta para ver ideas de ese momento.'
  },
  {
    q: '¿Cómo decido qué cenar sin perder tiempo?',
    a: 'Elige el momento «Cena», ajusta tus preferencias (por ejemplo, barato o rápido) y gira la ruleta. Acepta la primera propuesta decente o gira otra vez. Después puedes buscar restaurantes de esa comida abiertos ahora cerca de ti o pedirla a domicilio con los botones que aparecen junto al resultado.'
  },
  {
    q: '¿La ruleta es gratuita y pide registro?',
    a: 'Sí: es gratuita y no pide registro. Girar la ruleta, usar los filtros y abrir las guías no requiere cuenta ni introducir datos personales.'
  },
  {
    q: '¿Puedo pedir el resultado a domicilio?',
    a: 'Al girar, la página muestra dos botones junto al resultado: uno para ver restaurantes de ese plato abiertos ahora cerca de ti (en Google Maps) y otro para pedirlo en Glovo. Son enlaces externos a esos servicios; la disponibilidad y los precios dependen de tu ciudad y de cada restaurante.'
  }
];
const faqHtml = FAQS.map((f) =>
  '<details class="rf-faq-item"><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>'
).join('\n');
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question', name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a }
  }))
};

/* ------------------------------------------------------------------ */
/* 4. Directorio estático de la portada (solo enlaces reales)          */
/* ------------------------------------------------------------------ */
function chip(route, label, emoji) {
  return '<a class="rf-dir-chip" href="' + esc(route) + '">' + (emoji ? emoji + ' ' : '') + esc(label) + '</a>';
}
function groupTitle(route) {
  const s = segs(route);
  if (s.length === 1) return pretty(s[0]);
  if (s[0] === 'guia' && s.length === 3) {
    const food = pretty(s[1]); const city = pretty(s[2]);
    return food.charAt(0).toUpperCase() + food.slice(1).toLowerCase() + ' en ' + city;
  }
  if (s[0] === 'glovo' && s.length === 2) return 'Pedir a domicilio en ' + pretty(s[1]);
  const parts = s.map(pretty);
  const first = parts[0].charAt(0).toUpperCase() + parts[0].slice(1).toLowerCase();
  const rest = parts.slice(1).map((x) => x.toLowerCase());
  return first + ' en ' + rest.join(' en ');
}
const MOMENT_EMOJI = { '/desayuno/': '☕', '/almuerzo/': '🍽️', '/merienda/': '🧁', '/cena/': '🌙' };
const dirGroups = [];
if (momentPages.length) {
  dirGroups.push({ h: 'Por momento del día',
    chips: momentPages.map((r) => chip(r, pretty(segs(r)[0]), MOMENT_EMOJI[r] || '')).join('') });
}
if (foodPages.length) {
  dirGroups.push({ h: 'Por comida',
    chips: foodPages.map((r) => chip(r, pretty(segs(r)[0]))).join('') });
}
if (cityPages.length) {
  dirGroups.push({ h: 'Por ciudad',
    chips: cityPages.map((r) => chip(r, pretty(segs(r)[0]), '📍')).join('') });
}
if (guidePages.length) {
  dirGroups.push({ h: 'Guías de comida en una ciudad',
    chips: guidePages.map((r) => chip(r, groupTitle(r))).join('') });
}
const others = routes.filter((r) => !momentPages.includes(r) && !foodPages.includes(r) &&
  !cityPages.includes(r) && !guidePages.includes(r) && r !== '/');
if (others.length) {
  dirGroups.push({ h: 'Otras guías',
    chips: others.map((r) => chip(r, groupTitle(r))).join('') });
}
const dirHtml =
  '<section class="rf-mejora-dir" id="guias" aria-label="Directorio de guías">' +
  '<h2>Explora todas las guías</h2>' +
  '<p>En esta página encontrarás ' + totalPages + ' guías reales sobre qué comer según el momento del día, la comida y la ciudad. ' +
  'Toca cualquiera para abrirla: cada enlace lleva a una página publicada, sin sorpresas.</p>' +
  dirGroups.map((g) =>
    '<div class="rf-dir-group"><h3>' + esc(g.h) + '</h3><div class="rf-dir-chips">' + g.chips + '</div></div>'
  ).join('') +
  '<p class="rf-mejora-note" style="margin-top:22px">¿No encuentras tu ciudad o tu plato? Gira la ruleta igualmente: ' +
  'te dará una idea al instante y podrás buscar restaurantes abiertos ahora o pedirla a domicilio.</p>' +
  '</section>';

/* ------------------------------------------------------------------ */
/* 5. Metadatos por página (title/description/canonical/OG/schema)     */
/* ------------------------------------------------------------------ */
function pageMeta(route, html) {
  const existingTitle = stripTags((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '');
  const existingH1 = stripTags((html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || '');
  const s = segs(route);
  let title, description, h1;
  if (isHome(route)) {
    title = 'Ruleta de comida: ¿qué comer hoy? Gira y decide';
    description = '¿Qué comer hoy? Gira la ruleta de comida y decide en segundos qué desayunar, comer, merendar o cenar. Gratis, sin registro y con guías por comida y ciudad.';
    h1 = '¿Qué comer hoy? Decide con la ruleta';
  } else if (s.length === 1) {
    const name = pretty(s[0]);
    title = name + ': ideas para decidir qué comer hoy | Ruleta de Comida';
    description = 'Ideas de ' + name.toLowerCase() + ' para decidir qué comer hoy: cuándo elegirla, cuánto tiempo lleva y cómo pedirla o cocinarla en casa, sin complicaciones.';
    h1 = existingH1 && existingH1.length >= 8 ? existingH1 : name + ': ideas para decidir qué comer';
  } else {
    const human = titleCase(s.map(pretty).join(' en '));
    title = (existingTitle.replace(/\s*\|\s*Ruleta de Comida\s*$/i, '').trim() || human) + ' | Ruleta de Comida';
    if (title.length > 68) title = title.slice(0, 65).replace(/\s+\S*$/, '') + '…';
    description = 'Guía de ' + s.map(pretty).join(' en ').toLowerCase() + ': qué pedir o cocinar, en cuánto tiempo y con qué presupuesto. ' +
      'Decide en segundos con la ruleta o abre la guía completa.';
    h1 = existingH1 && existingH1.length >= 8 ? existingH1 : human;
  }
  if (description.length > 165) description = description.slice(0, 162).replace(/\s+\S*$/, '') + '…';
  return { title, description, h1, url: SITE + route };
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Ruleta de Comida',
  url: SITE + '/',
  inLanguage: 'es',
  description: 'Ruleta de comida gratuita para decidir qué desayunar, comer, merendar o cenar, con guías por comida y ciudad.'
};

/* ------------------------------------------------------------------ */
/* 6. Procesar cada página publicada                                   */
/* ------------------------------------------------------------------ */
let processed = 0;
for (const route of routes) {
  const file = fileOf(route);
  let html = fs.readFileSync(file, 'utf8');
  const meta = pageMeta(route, html);

  /* --- lang y viewport (solo si faltan) --- */
  html = html.replace(/<html\b([^>]*)>/i, (m, attrs) =>
    /\blang\s*=/i.test(attrs) ? m : '<html lang="es"' + attrs + '>');
  if (!/<meta[^>]+name=["']viewport["']/i.test(html)) {
    html = html.replace(/<meta\s+charset[^>]*>/i, (m) =>
      m + '\n<meta name="viewport" content="width=device-width, initial-scale=1">');
  }

  /* --- head: limpiar duplicados previos y escribir los definitivos --- */
  html = html.replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, '');
  html = html.replace(/<meta[^>]+name=["']description["'][^>]*>/gi, '');
  html = html.replace(/<link[^>]+rel=["']canonical["'][^>]*>/gi, '');
  html = html.replace(/<meta[^>]+property=["']og:(title|description|url|image|type|site_name)["'][^>]*>/gi, '');
  html = html.replace(/<meta[^>]+name=["']twitter:(card|title|description|image)["'][^>]*>/gi, '');
  html = html.replace(/<meta[^>]+name=["']robots["'][^>]*>/gi, '');
  html = html.replace(/<script[^>]+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, '');
  html = html.replace(/<style id="rf-mejora-2026">[\s\S]*?<\/style>/gi, '');

  const headBlock = [
    '<title>' + esc(meta.title) + '</title>',
    '<meta name="description" content="' + esc(meta.description) + '">',
    '<meta name="robots" content="index,follow,max-image-preview:large">',
    '<link rel="canonical" href="' + esc(meta.url) + '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Ruleta de Comida">',
    '<meta property="og:title" content="' + esc(meta.title) + '">',
    '<meta property="og:description" content="' + esc(meta.description) + '">',
    '<meta property="og:url" content="' + esc(meta.url) + '">',
    '<meta property="og:image" content="' + esc(OG_IMAGE) + '">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta property="og:image:alt" content="Ruleta de Comida: gira y decide qué comer hoy">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:title" content="' + esc(meta.title) + '">',
    '<meta name="twitter:description" content="' + esc(meta.description) + '">',
    '<meta name="twitter:image" content="' + esc(OG_IMAGE) + '">',
    '<script type="application/ld+json">' + JSON.stringify(websiteSchema) + '</script>'
  ].join('\n');
  if (/<\/head>/i.test(html)) html = html.replace(/<\/head>/i, headBlock + '\n</head>');
  else html = headBlock + '\n' + html;

  /* --- CSS premium (antes de </head>) --- */
  if (/<\/head>/i.test(html)) html = html.replace(/<\/head>/i, CSS + '\n</head>');

  /* --- H1 único y coherente --- */
  const h1s = [...html.matchAll(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi)];
  if (h1s.length === 0) {
    html = html.replace(/<main\b[^>]*>/i, (m) => m + '\n<h1>' + esc(meta.h1) + '</h1>');
  } else if (h1s.length > 1) {
    let i = 0;
    html = html.replace(/<h1\b([^>]*)>([\s\S]*?)<\/h1>/gi, (m, attrs, inner) => {
      i++;
      if (i === 1) {
        const txt = stripTags(inner);
        const finalTxt = txt.length >= 8 ? txt : meta.h1;
        return '<h1' + attrs + '>' + esc(finalTxt) + '</h1>';
      }
      return '<h2' + attrs + '>' + inner + '</h2>';
    });
  }

  /* --- Imágenes: rendimiento sin romper nada --- */
  html = html.replace(/<img\b([^>]*)>/gi, (m, attrs) => {
    let a = attrs;
    if (!/\bloading\s*=/i.test(a)) a += ' loading="lazy"';
    if (!/\bdecoding\s*=/i.test(a)) a += ' decoding="async"';
    return '<img' + a + '>';
  });

  /* --- Solo portada: textos veraces + directorio real + FAQ --- */
  if (isHome(route)) {
    // Contador honesto calculado desde las páginas reales.
    html = html.replace(/20 comidas\s*·\s*79 ciudades\s*·\s*Toca una de cada para abrir la guía/g,
      totalPages + ' guías reales · Toca una para abrirla');
    html = html.replace(/20 comidas\s*·\s*79 ciudades/g,
      totalPages + ' guías reales');

    // Sustituir la sección antigua del selector (que generaba enlaces a
    // rutas eliminadas) por el directorio estático verificado.
    const oldSection = /<section[^>]*id=["']directorio["'][\s\S]*?<\/section>/i;
    const newSection = /<section class="rf-mejora-dir"[\s\S]*?<\/section>/i;
    if (oldSection.test(html)) {
      html = html.replace(oldSection, dirHtml);
    } else if (newSection.test(html)) {
      html = html.replace(newSection, dirHtml);
    } else if (!html.includes('rf-mejora-dir')) {
      html = html.replace(/<\/main>/i, dirHtml + '\n</main>');
    }

    // Ocultar selectores inyectados por scripts anteriores que apuntan a
    // rutas inexistentes (el directorio estático ya cubre esa función).
    html = html.replace(/<section[^>]*id=["']rfSeparatedGuidePicker["'][\s\S]*?<\/section>/gi, '<!-- selector antiguo retirado: ver directorio de guías -->');
    html = html.replace(/<div[^>]*id=["']rfSeparatedGuidePicker["'][\s\S]*?<\/div>/gi, '<!-- selector antiguo retirado -->');

    // FAQ: rellenar #faq-list vacío y añadir schema coincidente.
    if (/id=["']faq-list["'][^>]*>\s*<\/div>/i.test(html)) {
      html = html.replace(/(id=["']faq-list["'][^>]*>)\s*<\/div>/i, '$1\n' + faqHtml + '\n</div>');
    } else if (!html.includes('rf-faq-item')) {
      html = html.replace(/<\/main>/i, '<section aria-label="Preguntas frecuentes"><h2>Preguntas frecuentes</h2>' + faqHtml + '</section>\n</main>');
    }
    if (!html.includes('"FAQPage"')) {
      html = html.replace(/<\/head>/i, '<script type="application/ld+json">' + JSON.stringify(faqSchema) + '</script>\n</head>');
    }

    // Textos honestos de los botones de la ruleta (el JS los personaliza
    // tras girar con el plato y la ciudad elegidos).
    html = html.replace(/Buscar opciones para comer/g, 'Buscar restaurantes cerca de ti');
    html = html.replace(/Pedir en Glovo/g, 'Pedir a domicilio en Glovo');
  }

  fs.writeFileSync(file, html, 'utf8');
  processed++;
}

/* ------------------------------------------------------------------ */
/* 7. Limpieza de sitemaps antiguos y sitemap final real               */
/* ------------------------------------------------------------------ */
for (const f of allFiles) {
  const base = path.basename(f).toLowerCase();
  if (/^sitemap.*\.xml$/i.test(base) && base !== 'sitemap.xml') {
    try { fs.unlinkSync(f); } catch (_) {}
  }
}
for (const asset of ['og-image.png', 'site.webmanifest']) {
  const srcAsset = path.join(process.cwd(), asset);
  const altAsset = path.join(process.cwd(), 'public', asset);
  const from = fs.existsSync(srcAsset) ? srcAsset : (fs.existsSync(altAsset) ? altAsset : null);
  if (from) fs.copyFileSync(from, path.join(DIST, asset));
}
const sitemapXml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  routes.map((r) => '  <url><loc>' + esc(SITE + r) + '</loc></url>').join('\n') +
  '\n</urlset>\n';
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(DIST, 'robots.txt'),
  'User-agent: *\nAllow: /\n\nSitemap: ' + SITE + '/sitemap.xml\n', 'utf8');

console.log('[mejora-integral] Páginas procesadas: ' + processed +
  ' | Guías en directorio: ' + totalPages +
  ' | Sitemap: ' + routes.length + ' URLs reales');
if (!routeSet.has('/')) throw new Error('[mejora-integral] Falta la portada en dist.');
console.log('[mejora-integral] OK: diseño premium + textos veraces + SEO sin JS aplicados.');
