'use strict';
const fs = require('fs');
const path = require('path');

const DIST = path.join(process.cwd(), 'dist');
const SITE = 'https://www.ruletadecomida.es';
const VOID = new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file, out);
    else out.push(file);
  }
  return out;
}

function matchingClose(html, start, tagName) {
  const re = /<!--[\s\S]*?-->|<![^>]*>|<\/?([a-z][\w:-]*)\b[^>]*>/gi;
  re.lastIndex = start;
  let depth = 0, m;
  while ((m = re.exec(html))) {
    if (!m[1]) continue;
    const tag = m[1].toLowerCase();
    if (tag !== tagName) continue;
    const token = m[0];
    if (token.startsWith('</')) {
      depth--;
      if (depth === 0) return re.lastIndex;
    } else if (!/\/\s*>$/.test(token) && !VOID.has(tag)) {
      depth++;
    }
  }
  return -1;
}

function elementAt(html, start) {
  const m = html.slice(start).match(/^<([a-z][\w:-]*)\b[^>]*>/i);
  if (!m) return null;
  const tag = m[1].toLowerCase();
  if (VOID.has(tag) || /\/\s*>$/.test(m[0])) return { end: start + m[0].length, html: m[0], tag };
  const end = matchingClose(html, start, tag);
  if (end < 0) return null;
  return { end, html: html.slice(start, end), tag };
}

function directChildren(html, start, end) {
  const out = [];
  const re = /<([a-z][\w:-]*)\b[^>]*>/gi;
  re.lastIndex = start;
  let m;
  while ((m = re.exec(html)) && m.index < end) {
    const item = elementAt(html, m.index);
    if (!item) continue;
    out.push({ start: m.index, end: item.end, html: item.html, tag: item.tag });
    re.lastIndex = item.end;
  }
  return out;
}

function findMain(html) {
  const m = /<main\b[^>]*>/i.exec(html);
  if (!m) throw new Error('[solo-ruleta] No se encontró <main> en index.html.');
  const end = matchingClose(html, m.index, 'main');
  if (end < 0) throw new Error('[solo-ruleta] El elemento <main> no está cerrado.');
  return { start: m.index, openEnd: m.index + m[0].length, endStart: end - 7, end };
}

function isWheelBlock(block) {
  return /id\s*=\s*["'](?:wheel|spinBtn)["']/i.test(block) ||
    (/Girar ruleta/i.test(block) && /<canvas\b/i.test(block));
}
function isFaqBlock(block) {
  return /id\s*=\s*["']rf-home-faq["']/i.test(block) ||
    /class\s*=\s*["'][^"']*rf-faq-item/i.test(block) ||
    /Preguntas frecuentes sobre qué comer hoy/i.test(block);
}

function cleanHome(html) {
  const main = findMain(html);
  const children = directChildren(html, main.openEnd, main.endStart);
  const wheel = children.filter(x => isWheelBlock(x.html));
  const faq = children.filter(x => isFaqBlock(x.html));
  if (!wheel.length) throw new Error('[solo-ruleta] No se pudo identificar el bloque funcional de la ruleta; se cancela para no publicar una portada rota.');
  let keep = [...wheel];
  for (const block of faq) if (!keep.some(x => x.start === block.start)) keep.push(block);

  // Si el FAQ quedó fuera de <main>, recupera su sección completa.
  if (!faq.length) {
    const faqMatch = /<(section|div)\b[^>]*(?:id\s*=\s*["']rf-home-faq["']|class\s*=\s*["'][^"']*rf-home-faq)[^>]*>/i.exec(html);
    if (faqMatch) {
      const item = elementAt(html, faqMatch.index);
      if (item) keep.push({ start: faqMatch.index, end: item.end, html: item.html, tag: item.tag, external: true });
    }
  }
  if (!keep.some(isFaqBlock)) {
    const faqMatch = /<section\b[^>]*>[\s\S]*?Preguntas frecuentes[\s\S]*?<\/section>/i.exec(html);
    if (faqMatch) keep.push({ start: faqMatch.index, end: faqMatch.index + faqMatch[0].length, html: faqMatch[0], tag: 'section', external: true });
  }
  if (!keep.some(x => isFaqBlock(x.html))) {
    throw new Error('[solo-ruleta] No se encontró el bloque de preguntas frecuentes; se cancela para no perderlo.');
  }

  const inside = keep.filter(x => !x.external).sort((a,b)=>a.start-b.start);
  let mainContent = inside.map(x=>x.html).join('\n');
  if (!/<h1\\b/i.test(mainContent)) mainContent = '<h1>¿Qué comer hoy? Gira la ruleta de comida</h1>\\n' + mainContent;
  html = html.slice(0, main.openEnd) + '\n' + mainContent + '\n' + html.slice(main.endStart);

  // Quita cabecera, navegación y pie de página; la ruleta y las FAQ quedan como contenido principal.
  html = html.replace(/<header\b[^>]*>[\s\S]*?<\/header>/gi, '');
  html = html.replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/gi, '');
  html = html.replace(/<footer\b[^>]*>[\s\S]*?<\/footer>/gi, '');
  html = html.replace(/<section\b[^>]*(?:id|class)\s*=\s*["'][^"']*(?:directorio|guias|rf-mejora-dir|rf-decision-helper|rfBudgetTimePeople)[^"']*["'][^>]*>[\s\S]*?<\/section>/gi, '');
  html = html.replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, s => /FAQPage|WebSite/i.test(s) ? s : '');
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>Ruleta de comida: ¿qué comer hoy? Decide qué cenar y comer</title>');
  html = html.replace(/<meta\s+name=["']description["'][^>]*>/i, '<meta name="description" content="¿No sabes qué comer hoy o qué cenar? Gira gratis la ruleta de comida y descubre ideas para desayunar, comer, merendar o cenar en segundos. Sin registro.">');
  if (!/name=["']robots["']/i.test(html)) html = html.replace(/<\/head>/i, '<meta name="robots" content="index,follow,max-image-preview:large">\n</head>');
  html = html.replace(/<link\s+rel=["']canonical["'][^>]*>/i, '<link rel="canonical" href="' + SITE + '/">');

  // Mantén un único H1 y elimina etiquetas y bloques auxiliares que no sean ruleta/FAQ.
  html = html.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/i, '<h1>¿Qué comer hoy? Gira la ruleta de comida</h1>');
  return html;
}

function run() {
  if (!fs.existsSync(path.join(DIST, 'index.html'))) throw new Error('[solo-ruleta] Falta dist/index.html.');
  const index = path.join(DIST, 'index.html');
  fs.writeFileSync(index, cleanHome(fs.readFileSync(index, 'utf8')), 'utf8');

  let removed = 0;
  for (const file of walk(DIST)) {
    const rel = path.relative(DIST, file).split(path.sep).join('/');
    if (!/\.html$/i.test(rel)) continue;
    if (rel === 'index.html') continue;
    // Conserva páginas legales, pero fuera del sitemap y sin navegación principal.
    if (/^(aviso-legal|privacidad|politica-de-privacidad|cookies|politica-de-cookies|contacto)\/index\.html$/i.test(rel)) {
      let legal = fs.readFileSync(file, 'utf8');
      if (/name=["']robots["']/i.test(legal)) legal = legal.replace(/<meta[^>]+name=["']robots["'][^>]*>/i, '<meta name="robots" content="noindex,follow">');
      else legal = legal.replace(/<\/head>/i, '<meta name="robots" content="noindex,follow">\n</head>');
      fs.writeFileSync(file, legal, 'utf8');
      continue;
    }
    fs.rmSync(file, { force: true });
    removed++;
  }

  // Un único destino indexable: la portada con la ruleta y las preguntas frecuentes.
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'),
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>' + SITE + '/</loc></url>\n</urlset>\n', 'utf8');
  fs.writeFileSync(path.join(DIST, 'robots.txt'),
    'User-agent: *\nAllow: /\n\nSitemap: ' + SITE + '/sitemap.xml\n', 'utf8');
  console.log('[solo-ruleta] Portada reducida a ruleta + FAQ; HTML extra eliminado: ' + removed + '; sitemap: 1 URL.');
}

if (require.main === module) run();
module.exports = { run };
