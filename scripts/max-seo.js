'use strict';
/**
 * SEO maximo para la portada (una sola URL indexable).
 * Keywords objetivo: que comer hoy, que cenar, ruleta de comida,
 * ideas de comida, que desayunar, merienda, comida rapida, etc.
 */
const fs = require('fs');
const path = require('path');
const INDEX = path.join(__dirname, '..', 'dist', 'index.html');
const DIST = path.join(__dirname, '..', 'dist');
const SITE = 'https://www.ruletadecomida.es';

const TITLE = 'Que comer hoy y que cenar: ruleta de comida gratis | Ruleta de Comida';
const DESC = 'No sabes que comer hoy o que cenar? Gira gratis la ruleta de comida y elige ideas para desayunar, comer, merendar o cenar en segundos. Filtra por barato, vegano, sin gluten o para llevar. Sin registro.';
const KEYWORDS = [
  'que comer hoy',
  'que cenar',
  'ruleta de comida',
  'que desayunar',
  'ideas de comida',
  'que merendar',
  'comida rapida',
  'cenas faciles',
  'que comer esta noche',
  'decision de comida',
  'platos para hoy',
  'menu del dia ideas',
  'comida barata',
  'cena ligera',
  'ruleta que comer'
].join(', ');

const SEO_CONTENT = `
<section id="rf-seo-content" style="max-width:720px;margin:2rem auto;padding:0 1.1rem 2.5rem;color:#292524;line-height:1.65">
  <h2 style="font-size:1.35rem;font-weight:800;letter-spacing:-.02em;margin:0 0 .75rem;color:#1c1917">Que comer hoy: deja de pensarlo y gira la ruleta</h2>
  <p style="margin:0 0 1rem;font-size:.98rem">Si te preguntas <strong>que comer hoy</strong>, <strong>que cenar</strong> o simplemente no tienes ganas de decidir, esta <strong>ruleta de comida</strong> te da una idea en segundos. Elige el momento (desayuno, comida, merienda o cena), aplica filtros como barato, vegano, sin gluten o para llevar, y gira. Si no te convence, vuelve a girar.</p>

  <h2 style="font-size:1.2rem;font-weight:800;margin:1.6rem 0 .6rem;color:#1c1917">Ideas segun el momento del dia</h2>
  <ul style="margin:0 0 1rem;padding-left:1.15rem;font-size:.95rem">
    <li style="margin-bottom:.45rem"><strong>Que desayunar:</strong> tostadas, boles de yogur, huevos, fruta o algo rapido antes de salir.</li>
    <li style="margin-bottom:.45rem"><strong>Que comer al mediodia:</strong> platos completos, opciones para llevar, baratas o ligeras segun tu dia.</li>
    <li style="margin-bottom:.45rem"><strong>Que merendar:</strong> snacks sencillos, dulce o salado, sin complicarte.</li>
    <li style="margin-bottom:.45rem"><strong>Que cenar esta noche:</strong> cenas faciles, ligeras o reconfortantes cuando no quieres pensar.</li>
  </ul>

  <h2 style="font-size:1.2rem;font-weight:800;margin:1.6rem 0 .6rem;color:#1c1917">Como funciona la ruleta de comida</h2>
  <ol style="margin:0 0 1rem;padding-left:1.15rem;font-size:.95rem">
    <li style="margin-bottom:.4rem">Elige el momento: desayuno, comida, merienda o cena.</li>
    <li style="margin-bottom:.4rem">Opcional: marca preferencias (barato, vegano, sin gluten, para llevar).</li>
    <li style="margin-bottom:.4rem">Pulsa <strong>Girar ruleta</strong> y acepta la primera idea decente, o gira otra vez.</li>
  </ol>
  <p style="margin:0 0 1rem;font-size:.95rem">Es gratis, no hace falta registrarse y sirve tanto si cocinas en casa como si prefieres pedir o salir a comer.</p>

  <h2 style="font-size:1.2rem;font-weight:800;margin:1.6rem 0 .6rem;color:#1c1917">Por que usar una ruleta en vez de listas interminables</h2>
  <p style="margin:0;font-size:.95rem">Las listas de <em>cenas faciles</em> o <em>ideas de comida</em> ayudan, pero a menudo alargan la decision. La ruleta reduce opciones a un resultado concreto: una propuesta clara para <strong>que comer hoy</strong> o <strong>que cenar</strong>, sin scroll infinito ni paralisis por elegancia.</p>
</section>`;

const FAQ_EXTRA = [
  {
    q: 'Que comer hoy si no tengo tiempo?',
    a: 'Filtra por opciones rapidas o para llevar en la ruleta y gira. Ideas tipicas: wraps, ensaladas, pasta sencilla, huevos o algo que puedas pedir en minutos.'
  },
  {
    q: 'Que cenar esta noche sin complicarme?',
    a: 'Elige el momento Cena, marca Barato o Para llevar si te encaja, y gira. Si la primera idea no te gusta, pulsa Girar otra vez hasta encontrar una que te apetezca.'
  },
  {
    q: 'La ruleta de comida es gratis?',
    a: 'Si. Puedes usarla las veces que quieras sin registro ni pago. Esta pensada para decidir que comer hoy o que cenar en segundos.'
  },
  {
    q: 'Sirve para desayuno, comida, merienda y cena?',
    a: 'Si. Hay filtros por momento del dia: desayuno, comida, merienda y cena, ademas de preferencias como vegano, sin gluten, barato o para llevar.'
  }
];

function buildSchemas() {
  const faqEntities = FAQ_EXTRA.map(function (item) {
    return {
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a }
    };
  });
  // Base FAQs already on page - add common ones
  faqEntities.unshift(
    {
      '@type': 'Question',
      name: 'Que puedo desayunar hoy?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Tostada con tomate o aguacate, fruta con yogur, huevos o un bol completo. En la ruleta elige Desayuno y gira.'
      }
    },
    {
      '@type': 'Question',
      name: 'Como decido que cenar sin perder tiempo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Elige Cena, ajusta preferencias (barato, rapido, vegano...) y gira la ruleta de comida. Acepta la primera propuesta decente o vuelve a girar.'
      }
    }
  );

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Ruleta de Comida',
    alternateName: ['Ruleta de comida', 'Que comer hoy', 'Que cenar'],
    url: SITE + '/',
    description: DESC,
    inLanguage: 'es-ES',
    potentialAction: {
      '@type': 'SearchAction',
      target: SITE + '/?q={search_term_string}',
      'query-input': 'required name=search_term_string'
    }
  };

  const webapp = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Ruleta de Comida',
    url: SITE + '/',
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    description: 'Ruleta gratis para decidir que comer hoy, que cenar, que desayunar o que merendar.',
    inLanguage: 'es-ES'
  };

  const howto = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Como decidir que comer hoy con la ruleta de comida',
    description: 'Pasos para elegir que comer o que cenar en segundos con la ruleta.',
    step: [
      { '@type': 'HowToStep', name: 'Elige el momento', text: 'Selecciona desayuno, comida, merienda o cena.' },
      { '@type': 'HowToStep', name: 'Aplica filtros', text: 'Opcional: barato, vegano, sin gluten o para llevar.' },
      { '@type': 'HowToStep', name: 'Gira la ruleta', text: 'Pulsa Girar ruleta y acepta la idea o vuelve a girar.' }
    ]
  };

  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqEntities
  };

  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Ruleta de Comida',
    url: SITE + '/',
    logo: SITE + '/logo.png'
  };

  return [website, webapp, howto, faq, org]
    .map(function (obj) {
      return '<script type="application/ld+json">' + JSON.stringify(obj) + '</script>';
    })
    .join('\n');
}

function injectHead(html) {
  // lang
  if (/<html\b/i.test(html) && !/<html[^>]*lang=/i.test(html)) {
    html = html.replace(/<html/i, '<html lang="es"');
  }

  // title
  if (/<title>[\s\S]*?<\/title>/i.test(html)) {
    html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>' + TITLE + '</title>');
  } else {
    html = html.replace(/<\/head>/i, '<title>' + TITLE + '</title>\n</head>');
  }

  // description
  if (/name=["']description["']/i.test(html)) {
    html = html.replace(/<meta\s+name=["']description["'][^>]*>/i,
      '<meta name="description" content="' + DESC.replace(/"/g, '"') + '">');
  } else {
    html = html.replace(/<\/head>/i, '<meta name="description" content="' + DESC.replace(/"/g, '"') + '">\n</head>');
  }

  // keywords
  if (/name=["']keywords["']/i.test(html)) {
    html = html.replace(/<meta\s+name=["']keywords["'][^>]*>/i,
      '<meta name="keywords" content="' + KEYWORDS + '">');
  } else {
    html = html.replace(/<\/head>/i, '<meta name="keywords" content="' + KEYWORDS + '">\n</head>');
  }

  // robots
  if (/name=["']robots["']/i.test(html)) {
    html = html.replace(/<meta\s+name=["']robots["'][^>]*>/i,
      '<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">');
  } else {
    html = html.replace(/<\/head>/i,
      '<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">\n</head>');
  }

  // canonical
  if (/rel=["']canonical["']/i.test(html)) {
    html = html.replace(/<link\s+rel=["']canonical["'][^>]*>/i,
      '<link rel="canonical" href="' + SITE + '/">');
  } else {
    html = html.replace(/<\/head>/i, '<link rel="canonical" href="' + SITE + '/">\n</head>');
  }

  // hreflang
  if (!/hreflang=["']es["']/i.test(html)) {
    html = html.replace(/<\/head>/i,
      '<link rel="alternate" hreflang="es" href="' + SITE + '/">\n<link rel="alternate" hreflang="x-default" href="' + SITE + '/">\n</head>');
  }

  // Open Graph
  const og = [
    '<meta property="og:type" content="website">',
    '<meta property="og:locale" content="es_ES">',
    '<meta property="og:site_name" content="Ruleta de Comida">',
    '<meta property="og:url" content="' + SITE + '/">',
    '<meta property="og:title" content="' + TITLE.replace(/"/g, '"') + '">',
    '<meta property="og:description" content="' + DESC.replace(/"/g, '"') + '">',
    '<meta property="og:image" content="' + SITE + '/logo.png">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:title" content="' + TITLE.replace(/"/g, '"') + '">',
    '<meta name="twitter:description" content="' + DESC.replace(/"/g, '"') + '">',
    '<meta name="twitter:image" content="' + SITE + '/logo.png">',
    '<meta name="author" content="Ruleta de Comida">',
    '<meta name="theme-color" content="#ff4d12">'
  ].join('\n');

  // Quitar OG/Twitter previos basicos para no duplicar en exceso
  html = html.replace(/<meta\s+property=["']og:[^"']+["'][^>]*>\s*/gi, '');
  html = html.replace(/<meta\s+name=["']twitter:[^"']+["'][^>]*>\s*/gi, '');
  html = html.replace(/<\/head>/i, og + '\n</head>');

  // Quitar schemas viejos de portada para no contradecir
  html = html.replace(/<script\s+type=["']application\/ld\+json["']>[\s\S]*?<\/script>/gi, function (block) {
    if (/WebSite|FAQPage|WebApplication|HowTo|Organization/i.test(block)) return '';
    return block;
  });

  html = html.replace(/<\/head>/i, buildSchemas() + '\n</head>');
  return html;
}

function injectBodyContent(html) {
  // Quitar bloque seo previo
  html = html.replace(/<section id="rf-seo-content"[\s\S]*?<\/section>\s*/i, '');

  // H1 optimizado
  html = html.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/i,
    '<h1>Que comer hoy? Gira la ruleta de comida y decide que cenar</h1>');

  // Insertar contenido SEO antes del FAQ o al final de main
  if (/id=["']rf-home-faq["']/i.test(html)) {
    html = html.replace(/(<section[^>]*id=["']rf-home-faq["'])/i, SEO_CONTENT + '\n$1');
  } else if (/<\/main>/i.test(html)) {
    html = html.replace(/<\/main>/i, SEO_CONTENT + '\n</main>');
  } else {
    html = html.replace(/<\/body>/i, SEO_CONTENT + '\n</body>');
  }

  return html;
}

function writeSitemapRobots() {
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <url>',
    '    <loc>' + SITE + '/</loc>',
    '    <lastmod>' + today + '</lastmod>',
    '    <changefreq>daily</changefreq>',
    '    <priority>1.0</priority>',
    '  </url>',
    '</urlset>',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap, 'utf8');

  const robots = [
    'User-agent: *',
    'Allow: /',
    '',
    'Sitemap: ' + SITE + '/sitemap.xml',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(DIST, 'robots.txt'), robots, 'utf8');
}

function run() {
  if (!fs.existsSync(INDEX)) {
    console.warn('[max-seo] No dist/index.html');
    return;
  }
  let html = fs.readFileSync(INDEX, 'utf8');
  html = injectHead(html);
  html = injectBodyContent(html);
  fs.writeFileSync(INDEX, html, 'utf8');
  writeSitemapRobots();
  console.log('[max-seo] SEO maximo aplicado: title, metas, OG, schema, contenido keywords, sitemap.');
}

if (require.main === module) run();
module.exports = { run };
