#!/usr/bin/env node
'use strict';

/**
 * Elimina integraciones publicitarias y rastros de anuncios de todas las
 * páginas estáticas. No inserta ninguna red publicitaria.
 */
const fs = require('fs');
const path = require('path');
const DIST = path.join(__dirname, '..', 'dist');

const IDS = [
  'ad-zone-11663431',
  'ad-zone-loader-11663431',
  'publisher-script-574324156ab63a291444509b3c987f74',
  'publisher-script-69c6dedc489be65e1b8d38477134d7a1',
  'adcash-autotag-zxsbhnljps',
  'aclib',
  'quge5-ad-script-276903'
];

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(fullPath) : [fullPath];
  });
}

function clean(html) {
  let out = html;
  for (const id of IDS) {
    out = out.replace(
      new RegExp(`\\s*<script\\b[^>]*\\bid=["']${id}["'][^>]*>[\\s\\S]*?<\\/script>\\s*`, 'gi'),
      '\\n'
    );
  }
  out = out
    .replace(/\\s*<script\\b[^>]*\\bsrc=["'][^"']*(?:acscdn\\.com|adbpage\\.com|quge5\\.com|al5sm\\.com|monetag|impassabletroubledwistful|profitableratecpmnetwork|adsterra|popads)[^"']*["'][^>]*>\\s*<\\/script>\\s*/gi, '\\n')
    .replace(/\\s*<script\\b[^>]*>\\s*[\\s\\S]*?(?:a6cc452ba86aee46ecc8449d28cc7873|zxsbhnljps|aclib\\.runAutoTag|popads)[\\s\\S]*?<\\/script>\\s*/gi, '\\n')
    .replace(/<ins\\b[^>]*(?:adsbygoogle|adsterra|monetag)[^>]*>[\\s\\S]*?<\\/ins>/gi, '')
    .replace(/<div\\b[^>]*(?:id|class)=["'][^"']*(?:ad-container|adsbygoogle|advertisement|ad-slot)[^"']*["'][^>]*>[\\s\\S]*?<\\/div>/gi, '');
  return out;
}

if (!fs.existsSync(DIST)) throw new Error(`No existe la salida estática: ${DIST}`);
let processed = 0;
let removed = 0;
for (const file of walk(DIST).filter((entry) => entry.endsWith('.html'))) {
  const original = fs.readFileSync(file, 'utf8');
  const result = clean(original);
  if (result !== original) {
    fs.writeFileSync(file, result, 'utf8');
    removed += 1;
  }
  processed += 1;
}
console.log(`[advertising-scripts] ${processed} HTML revisados; ${removed} limpiados; ninguna publicidad insertada.`);
