'use strict';
const fs = require('fs');
const path = require('path');
const OUT = path.join(process.cwd(), 'dist');
const SITE = 'https://www.ruletadecomida.es';
const errors = [];
const children = fs.readdirSync(OUT).filter(name => /^sitemap-\d+\.xml$/.test(name))
  .sort((a, b) => Number(a.match(/\d+/)[0]) - Number(b.match(/\d+/)[0]));
if (!children.length) errors.push('No se han generado sitemaps hijos.');
function attrs(tag) {
  const out = {};
  const re = /([^\s=/>]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g;
  let m;
  while ((m = re.exec(tag))) out[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? '';
  return out;
}
function canonicalOf(html) {
  for (const tag of html.match(/<link\b[^>]*>/gi) || []) {
    const a = attrs(tag);
    if ((a.rel || '').toLowerCase().split(/\s+/).includes('canonical')) return a.href || '';
  }
  return '';
}
function noindex(html) {
  for (const tag of html.match(/<meta\b[^>]*>/gi) || []) {
    const a = attrs(tag);
    if ((a.name || '').toLowerCase() === 'robots' &&
        (a.content || '').toLowerCase().split(/[,\s]+/).includes('noindex')) return true;
  }
  return false;
}
const entries = [];
for (const child of children) {
  const xml = fs.readFileSync(path.join(OUT, child), 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim());
  if (!locs.length) errors.push(child + ': está vacío.');
  if (locs.length > 45000) errors.push(child + ': supera 45.000 URLs.');
  for (const url of locs) entries.push({child,url});
}
const seen = new Set();
for (const entry of entries) {
  const url = entry.url;
  if (seen.has(url)) errors.push('URL duplicada: ' + url);
  seen.add(url);
  let u;
  try { u = new URL(url); } catch (_) { errors.push('URL inválida: ' + url); continue; }
  if (u.origin !== SITE || u.search || u.hash) errors.push('Host/query/hash no canónico: ' + url);
  if (u.pathname !== '/' && !u.pathname.endsWith('/')) errors.push('Falta barra final: ' + url);
  let route;
  try { route = decodeURIComponent(u.pathname).replace(/^\/+|\/+$/g, ''); }
  catch (_) { errors.push('Ruta no decodificable: ' + url); continue; }
  const file = path.join(OUT, route, 'index.html');
  if (!fs.existsSync(file)) { errors.push('No existe HTML: ' + url); continue; }
  const html = fs.readFileSync(file, 'utf8');
  if (noindex(html)) errors.push('Incluida con noindex: ' + url);
  if (canonicalOf(html) !== u.href) errors.push('Canonical distinta: ' + url);
}
const indexFile = path.join(OUT, 'sitemap.xml');
if (!fs.existsSync(indexFile)) errors.push('Falta sitemap.xml.');
else {
  const index = fs.readFileSync(indexFile, 'utf8');
  if (!/<sitemapindex\b/i.test(index)) errors.push('sitemap.xml no es un índice.');
  const refs = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim()).sort();
  const expected = children.map(name => SITE + '/' + name).sort();
  if (JSON.stringify(refs) !== JSON.stringify(expected)) errors.push('El índice no referencia exactamente todos los hijos.');
}
const robotsFile = path.join(OUT, 'robots.txt');
if (!fs.existsSync(robotsFile) || !fs.readFileSync(robotsFile, 'utf8').includes(SITE + '/sitemap.xml')) {
  errors.push('robots.txt no referencia el sitemap canónico.');
}
const report = {childSitemaps:children.length, urls:entries.length, uniqueUrls:seen.size, errors};
fs.writeFileSync(path.join(OUT, 'sitemap-audit-report.json'), JSON.stringify(report, null, 2));
if (errors.length) {
  console.error('[sitemap-audit] FAIL ' + errors.length);
  console.error(errors.slice(0,40).join('\n'));
  process.exit(1);
}
console.log('[sitemap-audit] PASS: ' + children.length + ' sitemaps, ' + entries.length + ' URLs únicas, HTML existente, canonical exacto y sin noindex.');
