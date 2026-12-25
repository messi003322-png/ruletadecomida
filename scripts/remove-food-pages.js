'use strict';

const fs = require('fs');
const path = require('path');

const DIST = path.join(process.cwd(), 'dist');

function removeHtmlPages(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      removeHtmlPages(full);
      if (fs.readdirSync(full).length === 0) fs.rmdirSync(full);
    } else if (/\.html?$/i.test(entry.name)) {
      fs.rmSync(full, { force: true });
    }
  }
}

function removeSitemaps(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) removeSitemaps(full);
    else if (/^sitemap.*\.xml$/i.test(entry.name)) fs.rmSync(full, { force: true });
  }
}

function run() {
  if (!fs.existsSync(DIST)) throw new Error('[remove-food-pages] dist no existe; no se elimina nada.');
  removeHtmlPages(DIST);
  removeSitemaps(DIST);

  const notFound = [
    '<!doctype html>',
    '<html lang="es">',
    '<head>',
    '  <meta charset="utf-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1">',
    '  <meta name="robots" content="noindex, nofollow">',
    '  <title>Página no disponible</title>',
    '  <style>',
    '    *{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:#f7f8fa;color:#172033;font:16px/1.6 system-ui,-apple-system,Segoe UI,sans-serif}',
    '    main{max-width:560px;text-align:center;background:#fff;padding:40px 28px;border:1px solid #e8ebf0;border-radius:20px}',
    '    h1{margin:0 0 12px;font-size:clamp(28px,6vw,40px);line-height:1.15;letter-spacing:-.04em}',
    '    p{margin:0;color:#667085}',
    '  </style>',
    '</head>',
    '<body><main><h1>Esta página ya no está disponible</h1><p>El contenido que buscabas se ha retirado.</p></main></body>',
    '</html>',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(DIST, '404.html'), notFound, 'utf8');
  fs.writeFileSync(path.join(DIST, 'robots.txt'), 'User-agent: *\nAllow: /\n', 'utf8');

  const remainingHtml = [];
  (function check(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) check(full);
      else if (/\.html?$/i.test(entry.name)) remainingHtml.push(path.relative(DIST, full));
    }
  })(DIST);
  if (remainingHtml.length !== 1 || remainingHtml[0] !== '404.html') {
    throw new Error('[remove-food-pages] Quedan páginas HTML inesperadas: ' + remainingHtml.join(', '));
  }
  console.log('[remove-food-pages] Páginas HTML antiguas y sitemaps eliminados del artefacto. Las rutas inexistentes devolverán 404.');
  return { removedHtml: true, remainingHtml: remainingHtml[0] };
}

if (require.main === module) run();
module.exports = { run };
