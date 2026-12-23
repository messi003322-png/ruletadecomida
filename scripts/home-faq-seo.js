'use strict';
const fs = require('fs');
const path = require('path');
const INDEX = path.join(process.cwd(), 'dist', 'index.html');
const FAQ_ITEMS = [
  {q:'¿Qué puedo desayunar hoy?',a:'Puedes empezar por una tostada, fruta con yogur, avena o huevos. Elige según el tiempo que tengas y lo que te apetezca.'},
  {q:'¿Qué puedo comer al mediodía?',a:'Piensa en el tiempo disponible, el presupuesto y si necesitas una comida para llevar. La ruleta te ayuda a comparar ideas sin abrir una lista interminable.'},
  {q:'¿Qué tomar para merendar?',a:'Una tostada, fruta, yogur, frutos secos o un sándwich son algunas ideas. Ajusta la cantidad a tu hambre y a la hora de la cena.'},
  {q:'¿Cómo decidir qué cenar sin perder tiempo?',a:'Elige el tipo de comida que te apetece, ajusta tus preferencias y gira la ruleta. Puedes volver a girar si la primera propuesta no te convence.'}
];
const CSS = '<style id="rf-home-faq-css">' +
'.rf-home-faq{max-width:760px;margin:48px auto 24px;padding:0 20px}' +
'.rf-home-faq-inner{padding:28px 24px;border:1px solid rgba(255,140,50,.18);border-radius:24px;background:#fffaf5;box-shadow:0 12px 32px rgba(80,40,10,.06)}' +
'.rf-home-faq h2{margin:0 0 8px;font-size:clamp(1.35rem,3vw,1.75rem);font-weight:850;letter-spacing:-.03em;color:#1a1210}' +
'.rf-home-faq-lead{margin:0 0 20px;color:#7a6358;line-height:1.6}' +
'.rf-home-faq-item{margin:10px 0;border:1px solid rgba(0,0,0,.08);border-radius:16px;background:#fff;overflow:hidden}' +
'.rf-home-faq-item summary{padding:16px 18px;font-weight:750;color:#1a1210;cursor:pointer;list-style:none}' +
'.rf-home-faq-item summary::-webkit-details-marker{display:none}' +
'.rf-home-faq-item summary::after{content:"+";float:right;color:#ff6b1a;font-size:1.25rem;line-height:.9}' +
'.rf-home-faq-item[open] summary::after{content:"–"}' +
'.rf-home-faq-item p{margin:0;padding:0 18px 16px;color:#5c4a40;line-height:1.65}' +
'@media(max-width:767px){.rf-home-faq{margin:32px auto 16px;padding:0 14px}.rf-home-faq-inner{padding:22px 16px;border-radius:20px}}' +
'</style>';
function renderFAQ() {
  const items = FAQ_ITEMS.map(item => '<details class="rf-home-faq-item"><summary>' + item.q + '</summary><p>' + item.a + '</p></details>').join('\n');
  return '<section id="rf-home-faq" class="rf-home-faq" aria-labelledby="rf-home-faq-title"><div class="rf-home-faq-inner"><h2 id="rf-home-faq-title">Preguntas frecuentes sobre qué comer hoy</h2><p class="rf-home-faq-lead">Ideas para los distintos momentos del día y consejos sencillos para decidir.</p>' + items + '</div></section>';
}
function run() {
  if (!fs.existsSync(INDEX)) throw new Error('No existe dist/index.html');
  let html = fs.readFileSync(INDEX, 'utf8');
  html = html.replace(/<style id="rf-home-faq-css">[\s\S]*?<\/style>/i, '');
  html = html.replace(/<script\b(?=[^>]*\bid=["']schema-faq["'])[\s\S]*?<\/script>\s*/gi, '');
  html = html.replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?"@type"\s*:\s*"FAQPage"[\s\S]*?<\/script>\s*/gi, '');
  html = html.replace(/<section id="rf-home-faq"[\s\S]*?<\/section>\s*/i, '');
  html = html.replace(/<\/head\s*>/i, CSS + '\n</head>');
  const block = renderFAQ();
  if (/<footer\b/i.test(html)) html = html.replace(/<footer\b/i, block + '\n<footer');
  else html = html.replace(/<\/body>/i, block + '\n</body>');
  fs.writeFileSync(INDEX, html, 'utf8');
  console.log('[home-faq-seo] FAQ visible equilibrada para cuatro momentos; sin FAQPage schema ni afirmaciones de salud sin fuente.');
}
if (require.main===module) run();
module.exports={run};
