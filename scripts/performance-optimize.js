'use strict';
/**
 * Performance optimization for Ruleta de Comida
 * - Defer Tailwind CDN (major LCP/FCP blocker)
 * - Optimize Google Fonts loading
 * - Defer non-critical inline scripts
 * - Add resource hints
 * - Cache-friendly headers hint via meta
 * - Reduce main-thread work on first paint
 */
const fs = require('fs');
const path = require('path');
const DIST = path.join(__dirname, '..', 'dist');

const PERF_CSS = `<style id="rf-perf-critical">
/* Critical fallback while Tailwind loads */
html{scroll-behavior:smooth}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;background:#fffaf5;color:#1c1917;line-height:1.5}
#wheel{display:block;max-width:100%;height:auto;contain:paint}
.rf-app-header{position:sticky;top:0;z-index:300;background:#fff;border-bottom:1px solid #eee9e2}
img{max-width:100%;height:auto}
</style>`;

const PERF_HINTS = `
<link rel="dns-prefetch" href="https://cdn.tailwindcss.com">
<link rel="dns-prefetch" href="https://fonts.googleapis.com">
<link rel="dns-prefetch" href="https://fonts.gstatic.com">
<link rel="preconnect" href="https://cdn.tailwindcss.com" crossorigin>
`;

function walk(dir, cb) {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, cb);
    else if (/\.html$/i.test(e.name)) cb(p);
  }
}

function optimizeHtml(html, isHome) {
  // Remove previous perf injections
  html = html.replace(/<style id="rf-perf-critical">[\s\S]*?<\/style>\s*/gi, '');
  html = html.replace(/<!-- rf-perf-hints -->[\s\S]*?<!-- \/rf-perf-hints -->\s*/gi, '');

  // 1) Tailwind CDN: make non-blocking
  // Replace blocking <script src="https://cdn.tailwindcss.com"> with deferred load
  html = html.replace(
    /<script\s+src=["']https:\/\/cdn\.tailwindcss\.com\/?["']\s*><\/script>/gi,
    `<script>
(function(){var s=document.createElement('script');s.src='https://cdn.tailwindcss.com';s.defer=true;document.head.appendChild(s);})();
</script>`
  );
  // Also handle versioned URL
  html = html.replace(
    /<script\s+src=["']https:\/\/cdn\.tailwindcss\.com\/[^"']+["']\s*><\/script>/gi,
    `<script>
(function(){var s=document.createElement('script');s.src='https://cdn.tailwindcss.com';s.defer=true;document.head.appendChild(s);})();
</script>`
  );

  // 2) Google Fonts: ensure display=swap and non-blocking pattern
  html = html.replace(
    /<link[^>]*href=["']https:\/\/fonts\.googleapis\.com\/css2\?[^"']+["'][^>]*>/gi,
    (tag) => {
      if (/media=["']print["']/i.test(tag)) return tag;
      // Convert to non-blocking stylesheet load
      const href = (tag.match(/href=["']([^"']+)["']/i) || [])[1];
      if (!href) return tag;
      const withSwap = href.includes('display=') ? href : href + (href.includes('?') ? '&' : '?') + 'display=swap';
      return `<link rel="preload" as="style" href="${withSwap}">\n<link rel="stylesheet" href="${withSwap}" media="print" onload="this.media='all'">\n<noscript><link rel="stylesheet" href="${withSwap}"></noscript>`;
    }
  );

  // 3) Add critical CSS + hints in head
  if (/<\/head>/i.test(html)) {
    html = html.replace(
      /<\/head>/i,
      `<!-- rf-perf-hints -->${PERF_HINTS}<!-- /rf-perf-hints -->\n${PERF_CSS}\n</head>`
    );
  }

  // 4) Defer large non-critical inline scripts (skip JSON-LD and small boot scripts)
  // Mark very large inline scripts as deferred via type=module or delay
  html = html.replace(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/gi, (full, attrs, body) => {
    if (/application\/ld\+json/i.test(attrs)) return full;
    if (/type=["']module["']/i.test(attrs)) return full;
    if (body.length < 8000) return full; // keep small scripts
    // Large scripts: defer execution until after first paint
    const id = 'rf-deferred-' + Math.abs(hashCode(body)).toString(36).slice(0, 8);
    return `<script type="text/plain" id="${id}">${body}</script>
<script>
(function(){function run(){var n=document.getElementById('${id}');if(!n)return;var s=document.createElement('script');s.textContent=n.textContent;n.replaceWith(s);}if('requestIdleCallback' in window)requestIdleCallback(run,{timeout:1800});else setTimeout(run,1);})();
</script>`;
  });

  // 5) Lazy-load simpleicons if present
  html = html.replace(
    /<img([^>]*src=["']https:\/\/cdn\.simpleicons\.org\/[^"']+["'][^>]*)>/gi,
    (tag) => {
      if (/\bloading=/i.test(tag)) return tag;
      return tag.replace(/>$/, ' loading="lazy" decoding="async">');
    }
  );

  // 6) Add fetchpriority=high to main wheel canvas parent if possible (hint)
  if (isHome) {
    html = html.replace(
      /<canvas\b([^>]*\bid=["']wheel["'][^>]*)>/i,
      (m, attrs) => {
        if (/fetchpriority/i.test(attrs)) return m;
        return `<canvas${attrs} fetchpriority="high">`;
      }
    );
  }

  return html;
}

function hashCode(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = ((h << 5) - h + str.charCodeAt(i)) | 0;
  return h;
}

function isHomepage(file) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  return rel === 'index.html';
}

function run() {
  if (!fs.existsSync(DIST)) {
    console.warn('[performance-optimize] No existe dist/');
    return;
  }
  let n = 0;
  walk(DIST, (file) => {
    let html = fs.readFileSync(file, 'utf8');
    const next = optimizeHtml(html, isHomepage(file));
    if (next !== html) {
      fs.writeFileSync(file, next, 'utf8');
      n++;
    }
  });
  console.log(`[performance-optimize] Optimizadas ${n} páginas (Tailwind diferido, fuentes no bloqueantes, scripts grandes diferidos).`);
}

if (require.main === module) run();
module.exports = { run };
