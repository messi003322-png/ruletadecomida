'use strict';
const fs = require('fs');
const path = require('path');
const DIST = path.join(process.cwd(), 'dist');
const SITE = 'https://www.ruletadecomida.es';
const MOMENTS = ['desayuno','almuerzo','merienda','cena','brunch','media-manana','noche'];
const PLACE_FILE = path.join(process.cwd(), 'data', 'local-places.json');
const MIN_VERIFIED_PLACES = 3;

function walk(dir, callback) {
  for (const entry of fs.readdirSync(dir, {withFileTypes:true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) { if (!entry.name.startsWith('.')) walk(full, callback); }
    else if (entry.name.toLowerCase() === 'index.html') callback(full);
  }
}
function attrs(tag) {
  const out = {};
  const re = /([^\s=/>]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g;
  let m;
  while ((m = re.exec(tag))) out[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? '';
  return out;
}
function normalize(value) {
  return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
}
function visibleText(html) {
  return html.replace(/<script\b[\s\S]*?<\/script>/gi,' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi,' ')
    .replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
}
function loadPlaces() {
  const map = new Map();
  if (!fs.existsSync(PLACE_FILE)) return map;
  const rows = JSON.parse(fs.readFileSync(PLACE_FILE,'utf8'));
  if (!Array.isArray(rows)) throw new Error('data/local-places.json debe ser un array.');
  for (const row of rows) {
    if (!row || !row.id || !row.name || !row.city || !row.source || !row.lastVerifiedAt) continue;
    if (!Number.isFinite(row.latitude) || !Number.isFinite(row.longitude) || Number.isNaN(Date.parse(row.lastVerifiedAt))) continue;
    const key = normalize(row.city);
    if (!map.has(key)) map.set(key,[]);
    map.get(key).push(row);
  }
  return map;
}
function isCitySlug(slug) {
  const base = path.join(DIST,slug);
  return MOMENTS.some(moment => fs.existsSync(path.join(base,moment,'index.html')));
}
function cityHasVisiblePlaces(slug, html, places) {
  const rows = places.get(normalize(slug)) || [];
  if (rows.length < MIN_VERIFIED_PLACES) return false;
  const text = normalize(visibleText(html));
  return rows.filter(row => text.includes(normalize(row.name))).length >= MIN_VERIFIED_PLACES;
}
function qualityMinimum(html) {
  const title = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.replace(/<[^>]*>/g,'').trim() || '';
  const h1 = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(m=>m[1].replace(/<[^>]*>/g,'').trim()).filter(Boolean);
  let description = '';
  for (const tag of html.match(/<meta\b[^>]*>/gi) || []) {
    const a = attrs(tag);
    if ((a.name || '').toLowerCase() === 'description') description = a.content || '';
  }
  return title.length >= 12 && title.length <= 70 && h1.length === 1 && h1[0].length >= 8 &&
    description.trim().length >= 60 && visibleText(html).length >= 450;
}
function setRobots(html,value) {
  html = html.replace(/<meta\b[^>]*\bname=["']robots["'][^>]*>\s*/gi,'');
  return html.replace(/<\/head\s*>/i,'<meta name="robots" content="' + value + '">\n</head>');
}
function setCanonical(html,url) {
  html = html.replace(/<link\b[^>]*\brel=["']canonical["'][^>]*>\s*/gi,'');
  return html.replace(/<\/head\s*>/i,'<link rel="canonical" href="' + url + '">\n</head>');
}
function run() {
  if (!fs.existsSync(DIST)) throw new Error('No existe dist.');
  const places = loadPlaces();
  let indexable=0, legacy=0, cityNoindex=0, thin=0;
  walk(DIST,file=>{
    const rel = path.relative(DIST,file).replace(/\\/g,'/');
    const parts = rel.split('/');
    const route = rel === 'index.html' ? '/' : '/' + rel.slice(0,-'index.html'.length);
    const canonical = SITE + (route.endsWith('/') ? route : route + '/');
    const html = fs.readFileSync(file,'utf8');
    const currentTag = (html.match(/<meta\b[^>]*\bname=["']robots["'][^>]*>/i) || [''])[0];
    const currentRobots = (attrs(currentTag).content || '').toLowerCase();
    const preserveNoindex = currentRobots.split(/[,\s]+/).includes('noindex');
    const isLegacy = rel.startsWith('comer/') || rel.startsWith('guia/');
    const citySlug = parts.length > 1 ? parts[0] : '';
    const isCityRoot = parts.length === 2 && !!citySlug && isCitySlug(citySlug);
    let value = 'index,follow';
    if (isLegacy || preserveNoindex) { value='noindex,follow'; legacy++; }
    else if (isCityRoot && !cityHasVisiblePlaces(citySlug,html,places)) { value='noindex,follow'; cityNoindex++; }
    else if (!qualityMinimum(html)) { value='noindex,follow'; thin++; }
    else indexable++;
    let next = setRobots(html,value);
    next = setCanonical(next,canonical);
    if (/<html\b[^>]*\blang=["']es["']/i.test(next)) next = next.replace(/(<html\b[^>]*\blang=)["']es["']/i,'$1"es-ES"');
    fs.writeFileSync(file,next,'utf8');
  });
  console.log('[gsc-force-index] indexable=' + indexable + '; noindex legacy=' + legacy + '; city sin 3 locales verificados visibles=' + cityNoindex + '; thin=' + thin + '.');
}
if (require.main===module) run();
module.exports={run};
