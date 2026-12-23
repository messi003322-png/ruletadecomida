'use strict';
const fs = require('fs');
const path = require('path');
const file = path.join(process.cwd(),'dist','index.html');
const SITE = 'https://www.ruletadecomida.es';
const TITLE = 'Ruleta de comida: ¿qué comer hoy? Gira y decide';
const DESCRIPTION = 'Decide qué comer con una ruleta gratis. Elige desayuno, almuerzo, merienda o cena y filtra por tiempo, presupuesto y preferencias.';
function escapeAttr(value) { return String(value).replace(/&/g,'&amp;').replace(/"/g,'&quot;'); }
function setMeta(html,kind,key,value) {
  const pattern = new RegExp('<meta\\b(?=[^>]*\\b' + kind + '=["\\\']' + key + '["\\\'])[^>]*>','gi');
  html = html.replace(pattern,'');
  return html.replace(/<\/head\s*>/i,'<meta ' + kind + '="' + key + '" content="' + escapeAttr(value) + '">\n</head>');
}
function run() {
  if (!fs.existsSync(file)) throw new Error('No existe dist/index.html');
  let html = fs.readFileSync(file,'utf8');
  const original = html;
  html = html.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i,'<title>' + TITLE + '</title>');
  html = setMeta(html,'name','description',DESCRIPTION);
  html = setMeta(html,'property','og:title',TITLE);
  html = setMeta(html,'property','og:description',DESCRIPTION);
  html = setMeta(html,'property','og:url',SITE + '/');
  html = html.replace(/(<h1\b[^>]*>)[\s\S]*?(<\/h1>)/i,'$1¿Qué comer hoy? Decide con la ruleta$2');
  html = html.replace(/(<h1\b[^>]*>[\s\S]*?<\/h1>\s*<p\b[^>]*>)[\s\S]*?(<\/p>)/i,(match,before,after)=>{
    if (!/(cenar hoy|no sabes qué cenar|qué cenar hoy)/i.test(match)) return match;
    return before + 'Elige una idea para desayunar, almorzar, merendar o cenar. Ajusta tus preferencias y deja que la ruleta te ayude a decidir.' + after;
  });
  html = html.replace(/Ver restaurantes abiertos ahora/gi,'Buscar opciones para comer');
  html = html.replace(/restaurantes abiertos ahora/gi,'opciones para comer cerca');
  if (/id=["']ruleta["']/i.test(html)) {
    html = html.replace(/<a\b([^>]*?)href=["']#["']([^>]*)>([\s\S]*?)<\/a>/gi,(match,before,after,label)=>{
      if (!/ver guía/i.test(label.replace(/<[^>]+>/g,' '))) return match;
      return '<a' + before + 'href="#ruleta"' + after + '>Probar la ruleta</a>';
    });
  }
  html = html.replace(/<h([2-6])\b[^>]*>\s*<\/h\1>\s*/gi,'');
  html = html.replace(/<p\b[^>]*>\s*<\/p>\s*/gi,'');
  if (html !== original) fs.writeFileSync(file,html,'utf8');
  console.log('[homepage-copy-fixes] portada equilibrada para cuatro momentos; title/meta y mensajes actualizados.');
}
if (require.main===module) run();
module.exports={run};
