'use strict';
/**
 * SEO profesional (portada unica indexable).
 * Enfoque: intencion de busqueda real + CTR + E-E-A-T + schema limpio.
 * Keywords: que comer hoy, que cenar, ruleta de comida, ideas rapidas.
 */
const fs = require('fs');
const path = require('path');
const INDEX = path.join(__dirname, '..', 'dist', 'index.html');
const DIST = path.join(__dirname, '..', 'dist');
const SITE = 'https://www.ruletadecomida.es';

// CTR: claro, con pregunta + beneficio + marca
const TITLE = 'Que comer hoy? Ruleta de comida gratis para decidir en segundos';
const DESC = 'No sabes que comer hoy o que cenar? Gira la ruleta de comida gratis, filtra por desayuno, comida, merienda o cena, y por barato, vegano, sin gluten o para llevar. Sin registro.';

const KEYWORDS = [
  'que comer hoy',
  'que cenar',
  'ruleta de comida',
  'que desayunar',
  'que merendar',
  'ideas de comida',
  'cenas faciles',
  'comida rapida',
  'que comer esta noche',
  'decision de menu',
  'platos faciles',
  'cena ligera',
  'comida barata',
  'ideas para cenar'
].join(', ');

// FAQs visibles + schema (mismas respuestas = sin mismatch)
const FAQS = [
  {
    q: 'Como funciona la ruleta de comida?',
    a: 'Elige el momento del dia (desayuno, comida, merienda o cena), aplica filtros si quieres (barato, vegano, sin gluten, para llevar) y pulsa Girar. La ruleta te propone un plato. Si no te convence, vuelve a girar hasta encontrar una idea que te apetezca.'
  },
  {
    q: 'Es gratis usar la ruleta?',
    a: 'Si. La ruleta de comida es totalmente gratis, sin registro y sin limites de uso. Puedes girar tantas veces como necesites para decidir que comer hoy o que cenar.'
  },
  {
    q: 'Que comer hoy si no tengo tiempo?',
    a: 'Marca filtros orientados a rapidez o para llevar y gira. Suele funcionar bien con wraps, ensaladas, pasta sencilla, huevos, tostadas o algo que puedas pedir en pocos minutos. La primera idea decente suele ser mejor que seguir pensando.'
  },
  {
    q: 'Que cenar esta noche sin complicarme?',
    a: 'Selecciona el momento Cena. Si quieres algo economico o ligero, usa esos filtros. Gira una vez y acepta una propuesta razonable, o repite el giro. El objetivo es salir del bloqueo de decision, no encontrar el plato perfecto del universo.'
  },
  {
    q: 'Sirve para desayuno, merienda y comida del mediodia?',
    a: 'Si. Hay filtros por momento: desayuno, comida, merienda y cena. Asi las propuestas se adaptan mejor a lo que suele apetecer en cada tramo del dia.'
  },
  {
    q: 'Puedo filtrar por vegano, sin gluten o barato?',
    a: 'Si. Puedes combinar el momento del dia con preferencias como barato, vegano, sin gluten o para llevar. La ruleta ajusta las opciones disponibles antes de girar.'
  },
  {
    q: 'Es mejor una ruleta que una lista de recetas?',
    a: 'Las listas de cenas faciles o ideas de comida son utiles, pero a menudo alargan la decision. La ruleta fuerza un resultado concreto: una propuesta clara para que comer hoy. Si no encaja, giras otra vez. Menos scroll, menos paralisis.'
  },
  {
    q: 'La ruleta elige por mi o solo sugiere?',
    a: 'Solo sugiere. Tu decides si aceptas el resultado, si giras de nuevo o si usas la idea como punto de partida (por ejemplo, cambiar un ingrediente o pedir una variante).'
  }
];

function faqHtml() {
  const items = FAQS.map(function (f, i) {
    return [
      '<details class="rf-pro-faq-item" style="border:1px solid #e7e5e4;border-radius:16px;padding:14px 16px;background:#fff;margin:0 0 10px">',
      '<summary style="cursor:pointer;font-weight:800;color:#1c1917;font-size:1rem;list-style:none">' + f.q + '</summary>',
      '<p style="margin:10px 0 0;font-size:.95rem;color:#44403c;line-height:1.6">' + f.a + '</p>',
      '</details>'
    ].join('');
  }).join('\n');

  return [
    '<section id="rf-home-faq" aria-label="Preguntas frecuentes" style="max-width:720px;margin:0 auto 2.5rem;padding:0 1.1rem">',
    '<h2 style="font-size:1.35rem;font-weight:900;letter-spacing:-.02em;margin:0 0 1rem;color:#1c1917;text-align:center">Preguntas frecuentes sobre que comer hoy y que cenar</h2>',
    items,
    '</section>'
  ].join('\n');
}

const SEO_CONTENT = [
  '<article id="rf-seo-content" style="max-width:720px;margin:2rem auto 1.5rem;padding:0 1.1rem;color:#292524;line-height:1.7">',
  '<h2 style="font-size:1.4rem;font-weight:900;letter-spacing:-.025em;margin:0 0 .85rem;color:#1c1917">Que comer hoy: de la duda a una decision en segundos</h2>',
  '<p style="margin:0 0 1rem;font-size:1.02rem">Llega la hora de comer y la pregunta se repite: <strong>que comer hoy</strong>? Por la noche es peor: <strong>que cenar</strong> sin liarte y sin pedir siempre lo mismo. Esta <strong>ruleta de comida</strong> esta hecha para ese momento exacto: no es un blog infinito de recetas, es una herramienta para decidir.</p>',
  '<p style="margin:0 0 1.25rem;font-size:.98rem">Elige momento, aplica filtros si quieres y gira. Obtienes una idea concreta. Si no te convence, giras otra vez. El valor no esta en la lista perfecta; esta en salir del bloqueo.</p>',

  '<h2 style="font-size:1.22rem;font-weight:900;margin:1.75rem 0 .7rem;color:#1c1917">Ideas segun el momento del dia</h2>',
  '<div style="display:grid;gap:12px;margin:0 0 1.25rem">',
  '<div style="background:#fff;border:1px solid #eee;border-radius:16px;padding:14px 16px">',
  '<h3 style="margin:0 0 6px;font-size:1.02rem;font-weight:800;color:#1c1917">Que desayunar</h3>',
  '<p style="margin:0;font-size:.94rem;color:#44403c">Tostadas, yogur con fruta, huevos, un bol o algo rapido antes de salir. Si tienes prisa, filtra y gira; si tienes mas tiempo, puedes permitirte una idea un poco mas elaborada.</p>',
  '</div>',
  '<div style="background:#fff;border:1px solid #eee;border-radius:16px;padding:14px 16px">',
  '<h3 style="margin:0 0 6px;font-size:1.02rem;font-weight:800;color:#1c1917">Que comer al mediodia</h3>',
  '<p style="margin:0;font-size:.94rem;color:#44403c">Plato completo, opcion para llevar, barata o ligera. La ruleta ayuda cuando el menu del dia no convence o cuando cocinas con lo que hay en la nevera.</p>',
  '</div>',
  '<div style="background:#fff;border:1px solid #eee;border-radius:16px;padding:14px 16px">',
  '<h3 style="margin:0 0 6px;font-size:1.02rem;font-weight:800;color:#1c1917">Que merendar</h3>',
  '<p style="margin:0;font-size:.94rem;color:#44403c">Algo dulce o salado, ligero o con mas cuerpo. Fruta, tostada, yogur, un snack: la merienda tambien se puede decidir en un giro.</p>',
  '</div>',
  '<div style="background:#fff;border:1px solid #eee;border-radius:16px;padding:14px 16px">',
  '<h3 style="margin:0 0 6px;font-size:1.02rem;font-weight:800;color:#1c1917">Que cenar esta noche</h3>',
  '<p style="margin:0;font-size:.94rem;color:#44403c">Cenas faciles, ligeras o reconfortantes. Si llegas cansado, el filtro y un solo giro suelen bastar para no acabar picando de pie delante de la nevera.</p>',
  '</div>',
  '</div>',

  '<h2 style="font-size:1.22rem;font-weight:900;margin:1.75rem 0 .7rem;color:#1c1917">Como usar la ruleta (3 pasos)</h2>',
  '<ol style="margin:0 0 1.25rem;padding-left:1.2rem;font-size:.98rem">',
  '<li style="margin-bottom:.5rem"><strong>Momento:</strong> desayuno, comida, merienda o cena.</li>',
  '<li style="margin-bottom:.5rem"><strong>Preferencias (opcional):</strong> barato, vegano, sin gluten, para llevar.</li>',
  '<li style="margin-bottom:.5rem"><strong>Girar:</strong> acepta la idea o repite. La decision importa mas que la perfeccion.</li>',
  '</ol>',

  '<h2 style="font-size:1.22rem;font-weight:900;margin:1.75rem 0 .7rem;color:#1c1917">Por que funciona mejor que una lista interminable</h2>',
  '<p style="margin:0 0 1rem;font-size:.98rem">Internet esta lleno de <em>ideas de comida</em>, <em>cenas faciles</em> y recetas de 15 minutos. El problema no es la falta de opciones: es el exceso. Cuando tienes hambre, una lista de 40 platos te deja igual. La ruleta reduce el ruido a una propuesta.</p>',
  '<p style="margin:0;font-size:.98rem">No sustituye a un nutricionista ni a un libro de cocina. Sustituye los cinco minutos de dudar con la nevera abierta. Para <strong>que comer hoy</strong> o <strong>que cenar</strong>, a menudo es suficiente.</p>',
  '</article>'
].join('\n');

function buildSchemas() {
  const faqEntities = FAQS.map(function (item) {
    return {
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a }
    };
  });

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': SITE + '/#website',
        name: 'Ruleta de Comida',
        alternateName: ['Ruleta de comida', 'Que comer hoy', 'Que cenar'],
        url: SITE + '/',
        description: DESC,
        inLanguage: 'es-ES',
        publisher: { '@id': SITE + '/#org' }
      },
      {
        '@type': 'Organization',
        '@id': SITE + '/#org',
        name: 'Ruleta de Comida',
        url: SITE + '/',
        logo: {
          '@type': 'ImageObject',
          url: SITE + '/logo.png'
        }
      },
      {
        '@type': ['WebApplication', 'SoftwareApplication'],
        '@id': SITE + '/#app',
        name: 'Ruleta de Comida',
        url: SITE + '/',
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'EUR'
        },
        description: 'Herramienta gratis para decidir que comer hoy, que cenar, que desayunar o que merendar con una ruleta y filtros.',
        inLanguage: 'es-ES',
        isAccessibleForFree: true
      },
      {
        '@type': 'WebPage',
        '@id': SITE + '/#webpage',
        url: SITE + '/',
        name: TITLE,
        isPartOf: { '@id': SITE + '/#website' },
        about: { '@id': SITE + '/#app' },
        description: DESC,
        inLanguage: 'es-ES',
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: SITE + '/logo.png'
        }
      },
      {
        '@type': 'HowTo',
        name: 'Como decidir que comer hoy con la ruleta de comida',
        description: 'Tres pasos para elegir que comer o que cenar sin perder tiempo.',
        totalTime: 'PT1M',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Elige el momento',
            text: 'Selecciona desayuno, comida, merienda o cena.'
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Aplica filtros',
            text: 'Opcional: barato, vegano, sin gluten o para llevar.'
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Gira la ruleta',
            text: 'Pulsa Girar ruleta. Acepta la idea o vuelve a girar.'
          }
        ]
      },
      {
        '@type': 'FAQPage',
        '@id': SITE + '/#faq',
        mainEntity: faqEntities
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Inicio',
            item: SITE + '/'
          }
        ]
      }
    ]
  };

  return '<script type="application/ld+json">' + JSON.stringify(graph) + '</script>';
}

function injectHead(html) {
  if (/<html\b/i.test(html)) {
    if (!/<html[^>]*lang=/i.test(html)) {
      html = html.replace(/<html/i, '<html lang="es"');
    } else {
      html = html.replace(/<html([^>]*)lang=["'][^"']*["']/i, '<html$1lang="es"');
    }
  }

  if (/<title>[\s\S]*?<\/title>/i.test(html)) {
    html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>' + TITLE + '</title>');
  } else {
    html = html.replace(/<\/head>/i, '<title>' + TITLE + '</title>\n</head>');
  }

  var descTag = '<meta name="description" content="' + DESC.replace(/"/g, '"') + '">';
  if (/name=["']description["']/i.test(html)) {
    html = html.replace(/<meta\s+name=["']description["'][^>]*>/i, descTag);
  } else {
    html = html.replace(/<\/head>/i, descTag + '\n</head>');
  }

  var kwTag = '<meta name="keywords" content="' + KEYWORDS + '">';
  if (/name=["']keywords["']/i.test(html)) {
    html = html.replace(/<meta\s+name=["']keywords["'][^>]*>/i, kwTag);
  } else {
    html = html.replace(/<\/head>/i, kwTag + '\n</head>');
  }

  var robots = '<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">';
  if (/name=["']robots["']/i.test(html)) {
    html = html.replace(/<meta\s+name=["']robots["'][^>]*>/i, robots);
  } else {
    html = html.replace(/<\/head>/i, robots + '\n</head>');
  }

  var canon = '<link rel="canonical" href="' + SITE + '/">';
  if (/rel=["']canonical["']/i.test(html)) {
    html = html.replace(/<link\s+rel=["']canonical["'][^>]*>/i, canon);
  } else {
    html = html.replace(/<\/head>/i, canon + '\n</head>');
  }

  if (!/hreflang=["']es["']/i.test(html)) {
    html = html.replace(/<\/head>/i,
      '<link rel="alternate" hreflang="es" href="' + SITE + '/">\n' +
      '<link rel="alternate" hreflang="x-default" href="' + SITE + '/">\n</head>');
  }

  html = html.replace(/<meta\s+property=["']og:[^"']+["'][^>]*>\s*/gi, '');
  html = html.replace(/<meta\s+name=["']twitter:[^"']+["'][^>]*>\s*/gi, '');

  var og = [
    '<meta property="og:type" content="website">',
    '<meta property="og:locale" content="es_ES">',
    '<meta property="og:site_name" content="Ruleta de Comida">',
    '<meta property="og:url" content="' + SITE + '/">',
    '<meta property="og:title" content="' + TITLE.replace(/"/g, '"') + '">',
    '<meta property="og:description" content="' + DESC.replace(/"/g, '"') + '">',
    '<meta property="og:image" content="' + SITE + '/logo.png">',
    '<meta property="og:image:alt" content="Ruleta de Comida - decide que comer hoy">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:title" content="' + TITLE.replace(/"/g, '"') + '">',
    '<meta name="twitter:description" content="' + DESC.replace(/"/g, '"') + '">',
    '<meta name="twitter:image" content="' + SITE + '/logo.png">',
    '<meta name="author" content="Ruleta de Comida">',
    '<meta name="theme-color" content="#ff4d12">',
    '<meta name="format-detection" content="telephone=no">'
  ].join('\n');
  html = html.replace(/<\/head>/i, og + '\n</head>');

  html = html.replace(/<script\s+type=["']application\/ld\+json["']>[\s\S]*?<\/script>/gi, function (block) {
    if (/WebSite|FAQPage|WebApplication|HowTo|Organization|BreadcrumbList|SoftwareApplication|WebPage/i.test(block)) return '';
    return block;
  });
  html = html.replace(/<\/head>/i, buildSchemas() + '\n</head>');
  return html;
}

function injectBody(html) {
  html = html.replace(/<section id="rf-seo-content"[\s\S]*?<\/section>\s*/i, '');
  html = html.replace(/<article id="rf-seo-content"[\s\S]*?<\/article>\s*/i, '');

  // H1 orientado a intencion principal
  html = html.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/i,
    '<h1>Que comer hoy? Gira la ruleta de comida y decide que cenar en segundos</h1>');

  // Sustituir FAQ antigua por la profesional (misma id para no romper anclas)
  if (/id=["']rf-home-faq["']/i.test(html)) {
    html = html.replace(/<section[^>]*id=["']rf-home-faq["'][\s\S]*?<\/section>/i, faqHtml());
  }

  // Contenido editorial antes del FAQ
  if (/id=["']rf-home-faq["']/i.test(html)) {
    html = html.replace(/(<section[^>]*id=["']rf-home-faq["'])/i, SEO_CONTENT + '\n$1');
  } else if (/<\/main>/i.test(html)) {
    html = html.replace(/<\/main>/i, SEO_CONTENT + '\n' + faqHtml() + '\n</main>');
  } else {
    html = html.replace(/<\/body>/i, SEO_CONTENT + '\n' + faqHtml() + '\n</body>');
  }

  // Alt del logo si falta
  html = html.replace(/<img([^>]*src=["'][^"']*logo\.png["'][^>]*)>/i, function (m, attrs) {
    if (/alt=/i.test(attrs)) return m;
    return '<img' + attrs + ' alt="Ruleta de Comida - logo">';
  });

  return html;
}

function writeSitemapRobots() {
  var today = new Date().toISOString().slice(0, 10);
  var sitemap = [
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

  var robots = [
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
  var html = fs.readFileSync(INDEX, 'utf8');
  html = injectHead(html);
  html = injectBody(html);
  fs.writeFileSync(INDEX, html, 'utf8');
  writeSitemapRobots();
  console.log('[max-seo] SEO profesional aplicado: title CTR, contenido util, FAQ 8, schema @graph.');
}

if (require.main === module) run();
module.exports = { run };
