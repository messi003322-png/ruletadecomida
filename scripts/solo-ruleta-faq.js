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

function smallestBlock(html, start, end, predicate) {
  const re = /<!--[\s\S]*?-->|<![^>]*>|<\/?([a-z][\w:-]*)\b[^>]*>/gi;
  const stack = [];
  let best = null, match;
  re.lastIndex = start;
  while ((match = re.exec(html)) && match.index < end) {
    if (!match[1]) continue;
    const token = match[0];
    const tag = match[1].toLowerCase();
    if (token.startsWith('</')) {
      let at = stack.length - 1;
      while (at >= 0 && stack[at].tag !== tag) at--;
      if (at < 0) continue;
      const node = stack[at];
      stack.length = at;
      if ((tag === 'div' || tag === 'section') && node) {
        const block = html.slice(node.start, re.lastIndex);
        if (predicate(block) && (!best || block.length < best.html.length)) {
          best = { start: node.start, end: re.lastIndex, html: block, tag };
        }
      }
    } else {
      if (tag === 'script' || tag === 'style') {
        const close = html.toLowerCase().indexOf('</' + tag, re.lastIndex);
        if (close >= 0) {
          const closeEnd = html.indexOf('>', close);
          re.lastIndex = closeEnd >= 0 ? closeEnd + 1 : html.length;
        }
        continue;
      }
      if (!VOID.has(tag) && !/\/\s*>$/.test(token)) stack.push({ tag, start: match.index });
    }
  }
  return best;
}

function cleanHome(html) {
  const main = findMain(html);
  const wheelBlock = smallestBlock(html, main.openEnd, main.endStart,
    block => /id\s*=\s*["']wheel["']/i.test(block) && /id\s*=\s*["']spinBtn["']/i.test(block))
    || smallestBlock(html, main.openEnd, main.endStart,
      block => /id\s*=\s*["']wheel["']/i.test(block) && /Girar ruleta/i.test(block));
  if (!wheelBlock) throw new Error('[solo-ruleta] No se encontró el contenedor completo de la ruleta; se cancela para no publicar una portada rota.');

  let faqBlock = smallestBlock(html, main.openEnd, main.endStart,
    block => /rf-faq-item|rf-home-faq-item|Preguntas frecuentes/i.test(block));
  if (!faqBlock) {
    const body = /<body\b[^>]*>/i.exec(html);
    const bodyEnd = html.search(/<\/body\s*>/i);
    if (body && bodyEnd > body.index) {
      faqBlock = smallestBlock(html, body.index + body[0].length, bodyEnd,
        block => /rf-faq-item|rf-home-faq-item|Preguntas frecuentes/i.test(block));
    }
  }
  if (!faqBlock) throw new Error('[solo-ruleta] No se encontró el bloque de preguntas frecuentes; se cancela para no perderlo.');
  console.log('[solo-ruleta] Bloques seleccionados: ruleta=' + wheelBlock.tag + ' ' + wheelBlock.html.length + ' caracteres; FAQ=' + faqBlock.tag + ' ' + faqBlock.html.length + ' caracteres.');

  let blocks = [wheelBlock];
  if (faqBlock.start !== wheelBlock.start || faqBlock.end !== wheelBlock.end) blocks.push(faqBlock);
  blocks.sort((a,b)=>a.start-b.start);
  let content = blocks.map(x=>x.html).join('\n');
  if (!/<h1\b/i.test(content)) content = '<h1>¿Qué comer hoy? Gira la ruleta de comida</h1>\n' + content;
  content = content.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/i,
    '<h1>¿Qué comer hoy? Gira la ruleta de comida</h1>');

  const mainMarkup = html.slice(main.start, main.openEnd) + '\n' + content + '\n' + html.slice(main.endStart, main.end);
  html = html.replace(/<title>[\s\S]*?<\/title>/i,
    '<title>Ruleta de comida: ¿qué comer hoy? Decide qué cenar y comer</title>');
  html = html.replace(/<meta\s+name=["']description["'][^>]*>/i,
    '<meta name="description" content="¿No sabes qué comer hoy o qué cenar? Gira gratis la ruleta de comida y descubre ideas para desayunar, comer, merendar o cenar en segundos. Sin registro.">');
  if (!/name=["']robots["']/i.test(html)) html = html.replace(/<\/head>/i,
    '<meta name="robots" content="index,follow,max-image-preview:large">\n</head>');
  html = html.replace(/<link\s+rel=["']canonical["'][^>]*>/i,
    '<link rel="canonical" href="' + SITE + '/">');

  // Reconstruye el body con solo la ruleta, las FAQ y los scripts/estilos necesarios.
  const bodyOpen = /<body\b[^>]*>/i.exec(html);
  const bodyClose = /<\/body\s*>/i.exec(html);
  if (!bodyOpen || !bodyClose || bodyClose.index < bodyOpen.index) {
    throw new Error('[solo-ruleta] No se pudo reconstruir el body.');
  }
  const bodyInner = html.slice(bodyOpen.index + bodyOpen[0].length, bodyClose.index);
  const assets = bodyInner.match(/<(?:script|style)\b[\s\S]*?<\/(?:script|style)\s*>/gi) || [];
  const cleanMain = mainMarkup.replace(/<(?:script|style)\b[\s\S]*?<\/(?:script|style)\s*>/gi, '');
  const newBody = cleanMain + '\n' + assets.join('\n') + '\n';
  html = html.slice(0, bodyOpen.index + bodyOpen[0].length) + newBody + html.slice(bodyClose.index);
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
