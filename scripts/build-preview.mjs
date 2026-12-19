// Static preview of a built site for a claude.ai artifact: node scripts/build-preview.mjs <site>
// Output: dist/preview-<site>/ (index.html + the images and fonts it uses).
// - Every page goes into one index.html; a small hash router shows it (#menu, #en-menu, #tips-..., home = no hash).
//   Artifacts only pass plain #name hashes, so "/en/menu/" becomes "#en-menu".
// - AVIF is dropped (artifacts cannot share AVIF outside the organization); WebP + JPEG fallback stay.
// - Third-party scripts (GTM, Vrodex) and JSON-LD are dropped: blocked in an artifact and not needed for a look.
// - Server features (language auto-detect, redirects) do not exist in a static preview.
import { readdirSync, readFileSync, statSync, mkdirSync, copyFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { createHash } from 'node:crypto';

const site = process.argv[2];
if (!site) throw new Error('usage: node scripts/build-preview.mjs <site>');
const src = join('dist', site, 'client');
const out = join('dist', `preview-${site}`);
if (!existsSync(src)) throw new Error(`build ${site} first`);
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const pageFiles = walk(src).filter((f) => f.endsWith('index.html'));
const keyOf = (path) => path.replace(/^\/|\/$/g, '').replace(/\//g, '-'); // "/en/menu/" -> "en-menu", "/" -> ""
const keys = new Set(pageFiles.map((f) => keyOf('/' + relative(src, f).replace(/index\.html$/, ''))));

const files = new Set();
// Artifact paths may not start with "_", so /_astro/x -> astro/x.
const outPath = (p) => p.slice(1).replace(/^_astro\//, 'astro/');
const ASSET = /^\/(?:_astro|brand|flags|fonts|images)\/|^\/[^/]+\.(?:svg|png|ico|webp|jpe?g|woff2?)$/;
function rewriteUrls(s) {
  // Asset URLs -> relative files (collected for copying). Root-relative page links -> #key.
  s = s.replace(/(["'(\s,=])(\/(?:_astro|brand|flags|fonts|images)\/[^"'\s),]+|\/[\w.-]+\.(?:svg|png|ico|webp|jpe?g|woff2?))/g, (m, pre, p) => {
    const clean = p.split(/[?#]/)[0];
    if (clean.endsWith('.avif')) return m;
    files.add(clean);
    return pre + outPath(clean);
  });
  s = s.replace(/href="(\/[^"#?]*)(#[^"]*)?"/g, (m, p, hash) => {
    if (ASSET.test(p)) return m;
    const k = keyOf(p.endsWith('/') ? p : `${p}/`);
    if (keys.has(k)) return `href="#${k}"`;
    return hash ? `href="${hash}"` : m;
  });
  return s;
}

const chunks = new Map(); // css hash -> css
const pages = {};
for (const f of pageFiles) {
  const path = '/' + relative(src, f).replace(/index\.html$/, '');
  let html = readFileSync(f, 'utf8');
  const head = /<head>([\s\S]*?)<\/head>/.exec(html)?.[1] ?? '';
  let body = /<body[^>]*>([\s\S]*?)<\/body>/.exec(html)?.[1] ?? '';
  const title = /<title>([^<]*)<\/title>/.exec(head)?.[1] ?? '';
  const lang = /<html lang="([^"]+)"/.exec(html)?.[1] ?? 'nl';
  const css = [...head.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => rewriteUrls(m[1]));
  const ids = css.map((c) => { const h = createHash('sha1').update(c).digest('hex').slice(0, 10); chunks.set(h, c); return h; });
  body = body
    .replace(/<source[^>]*type="image\/avif"[^>]*>/g, '')
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
    .replace(/<script[^>]*\ssrc="https?:[^"]*"[^>]*><\/script>/g, '')
    .replace(/(<img\b[^>]*?)\ssrcset="[^"]*\.jpg[^"]*"/g, '$1'); // <source type=webp> covers modern browsers; keep the jpg src only
  body = rewriteUrls(body);
  pages[keyOf(path)] = { title, lang, css: ids, body };
}

// Copy assets that exist; report the rest.
let missing = 0;
for (const p of files) {
  const from = join(src, p);
  if (!existsSync(from)) { missing++; continue; }
  const to = join(out, outPath(p));
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
}

const data = JSON.stringify({ chunks: Object.fromEntries(chunks), pages }).replace(/</g, '\\u003c');
const host = { pannekoekenhuisje: 'hetpannekoekenhuisje.nl', scheveningen: 'hetpannekoekenhuisjescheveningen.nl', noordwijk: 'hetpannekoekenhuisjenoordwijk.nl' }[site];
const index = `<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Preview ${host}</title>
<meta name="claude:search" content="Static preview of the new website ${host} for a pancake restaurant: every page of the site in one view, with working navigation between pages. It looks and reads like the live site, with photos, menu and contact details.">
<link rel="icon" href="favicon-32.png" type="image/png">
<style id="page-css"></style>
<script id="site-data" type="application/json">${data}</script>
<script>
{
  const D = JSON.parse(document.getElementById('site-data').textContent);
  const css = document.getElementById('page-css');
  let current = null;
  function show(key) {
    const p = D.pages[key];
    if (!p) return false;
    current = key;
    document.title = p.title;
    document.documentElement.lang = p.lang;
    css.textContent = p.css.map((h) => D.chunks[h]).join('\\n');
    document.body.innerHTML = p.body;
    // Scripts inserted with innerHTML do not run: replace each with a fresh element.
    for (const old of document.body.querySelectorAll('script')) {
      const s = document.createElement('script');
      for (const a of old.attributes) s.setAttribute(a.name, a.value);
      s.textContent = old.textContent;
      old.replaceWith(s);
    }
    window.scrollTo(0, 0);
    return true;
  }
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h in D.pages) { if (h !== current) show(h); return; }
    if (current === null) show('');
    const el = h && document.getElementById(h);
    if (el) el.scrollIntoView();
  }
  // In-page anchors (menu sections, FAQ) scroll without changing the page.
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    const h = decodeURIComponent(a.getAttribute('href').slice(1));
    if (h in D.pages) return;
    const el = document.getElementById(h);
    if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }); }
  });
  window.addEventListener('hashchange', route);
  document.addEventListener('DOMContentLoaded', route);
}
</script>
</head>
<body></body>
</html>
`;
writeFileSync(join(out, 'index.html'), index);
for (const f of ['favicon-32.png']) if (existsSync(join(src, f)) && !files.has(`/${f}`)) copyFileSync(join(src, f), join(out, f));
const size = walk(out).reduce((t, f) => t + statSync(f).size, 0);
console.log(`${site}: ${Object.keys(pages).length} pages, ${walk(out).length} files, ${(size / 1048576).toFixed(1)} MB, index ${(statSync(join(out, 'index.html')).size / 1024).toFixed(0)} KB${missing ? `, ${missing} missing` : ''}`);
