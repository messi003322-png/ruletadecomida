'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DIST = path.join(process.cwd(), 'dist');
const SITE = 'https://www.ruletadecomida.es';
const MAX_URLS_PER_SITEMAP = 45000;
const MIN_VISIBLE_TEXT = 450;

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
      walk(full, out);
    } else if (entry.name.toLowerCase() === 'index.html') out.push(full);
  }
  return out;
}
function readAttributes(tag) {
  const attrs = {};
  const re = /([^\s=/>]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g;
  let match;
  while ((match = re.exec(tag))) attrs[match[1].toLowerCase()] = match[2] ?? match[3] ?? match[4] ?? '';
  return attrs;
}
function findMeta(html, name) {
  for (const tag of html.match(/<meta\b[^>]*>/gi) || []) {
    const a = readAttributes(tag);
    if ((a.name || '').toLowerCase() === name.toLowerCase()) return a;
  }
  return null;
}
function findCanonical(html) {
  for (const tag of html.match(/<link\b[^>]*>/gi) || []) {
    const a = readAttributes(tag);
    if ((a.rel || '').toLowerCase().split(/\s+/).includes('canonical')) return a.href || '';
  }
  return '';
}
function extractTagText(html, tag) {
  const re = new RegExp('<' + tag + '\\b[^>]*>([\\s\\S]*?)<\\/' + tag + '>', 'i');
  const match = html.match(re);
  return match ? match[1].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim() : '';
}
function visibleText(html) {
  const body = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  return (body ? body[1] : html)
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|noscript|template|svg|nav|footer)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&amp;/gi, '&').replace(/&lt;/gi, '<').replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"').replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, ' ').trim();
}
function toUrl(file) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  const route = rel === 'index.html' ? '/' : '/' + rel.slice(0, -'index.html'.length).split('/').map(encodeURIComponent).join('/');
  return SITE + route;
}
function isIndexable(file, fingerprints) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  if (rel.startsWith('comer/') || rel.startsWith('guia/')) return false;
  const html = fs.readFileSync(file, 'utf8');
  const robots = (findMeta(html, 'robots')?.content || '').toLowerCase();
  if (robots.split(/[,\s]+/).includes('noindex')) return false;

  const title = extractTagText(html, 'title');
  const h1 = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)]
    .map(m => m[1].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()).filter(Boolean);
  const description = findMeta(html, 'description')?.content || '';
  const canonical = findCanonical(html);
  const text = visibleText(html);

  if (title.length < 12 || title.length > 70) return false;
  if (h1.length !== 1 || h1[0].length < 8) return false;
  if (description.trim().length < 60 || description.trim().length > 180) return false;
  if (text.length < MIN_VISIBLE_TEXT || !canonical) return false;

  let expected, actual;
  try { expected = new URL(toUrl(file)); actual = new URL(canonical, SITE); }
  catch (_) { return false; }
  const normalizedPath = value => value.endsWith('/') ? value : value + '/';
  if (actual.origin !== SITE || normalizedPath(actual.pathname) !== normalizedPath(expected.pathname) || actual.search || actual.hash) return false;

  const fingerprint = crypto.createHash('sha256').update(text.toLowerCase()).digest('hex');
  if (fingerprints.has(fingerprint)) return false;
  fingerprints.add(fingerprint);
  return true;
}
function xmlEscape(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}
function writeChild(file, rows) {
  const body = rows.map(row => {
    const lastmod = fs.statSync(row.file).mtime.toISOString().slice(0, 10);
    return '  <url><loc>' + xmlEscape(row.url) + '</loc><lastmod>' + lastmod + '</lastmod></url>';
  }).join('\n');
  fs.writeFileSync(file, '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + body + '\n</urlset>\n', 'utf8');
}
function run() {
  if (!fs.existsSync(DIST)) throw new Error('dist no existe');
  const fingerprints = new Set();
  const candidates = walk(DIST);
  const rows = candidates.filter(file => isIndexable(file, fingerprints))
    .map(file => ({ file, url: toUrl(file) }))
    .sort((a, b) => a.url.localeCompare(b.url));
  if (!rows.length) throw new Error('[real-sitemap] No hay páginas que superen el control de indexabilidad; se cancela el build para evitar un sitemap vacío.');

  for (const name of fs.readdirSync(DIST)) {
    if (/^sitemap(?:-\d+)?\.xml$/i.test(name)) fs.rmSync(path.join(DIST, name), { force: true });
  }
  const children = [];
  for (let i = 0; i < rows.length; i += MAX_URLS_PER_SITEMAP) {
    const name = 'sitemap-' + (children.length + 1) + '.xml';
    writeChild(path.join(DIST, name), rows.slice(i, i + MAX_URLS_PER_SITEMAP));
    children.push(name);
  }
  const indexRows = children.map(name => '  <sitemap><loc>' + SITE + '/' + name + '</loc></sitemap>').join('\n');
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'),
    '<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + indexRows + '\n</sitemapindex>\n', 'utf8');
  fs.writeFileSync(path.join(DIST, 'robots.txt'),
    'User-agent: *\nAllow: /\n\nSitemap: ' + SITE + '/sitemap.xml\n', 'utf8');
  console.log('[real-sitemap] ' + rows.length + ' URLs indexables; ' + children.length + ' sitemaps; ' + (candidates.length - rows.length) + ' HTML excluidos por calidad, canonical, noindex o duplicado.');
  return { urls: rows.length, children: children.length, excluded: candidates.length - rows.length };
}
if (require.main === module) run();
module.exports = { run };
