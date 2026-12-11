// Quality gate for a built site: node scripts/check-dist.mjs [site ...]  (default: all 3)
// Checks every HTML page: title ≤ 60, description 70–160, exactly one h1, canonical, lang, img alt,
// unique titles, and that every internal link resolves to a built page, a static file or a redirect.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const sites = process.argv.slice(2).length ? process.argv.slice(2) : ['pannekoekenhuisje', 'scheveningen', 'noordwijk'];
const HOSTS = { pannekoekenhuisje: 'hetpannekoekenhuisje.nl', scheveningen: 'hetpannekoekenhuisjescheveningen.nl', noordwijk: 'hetpannekoekenhuisjenoordwijk.nl' };
let errors = 0;
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });

// Pages and files of all built sites, for cross-domain links.
const built = {};
for (const s of Object.keys(HOSTS)) {
  const dir = join('dist', s, 'client');
  built[s] = existsSync(dir) ? new Set(walk(dir).map((f) => '/' + relative(dir, f).replace(/index\.html$/, ''))) : null;
}
const redirects = (s) => { const f = `redirects/${s}.json`; return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {}; };
const resolves = (site, path) => {
  const set = built[site];
  if (!set) return true; // site not built: cannot check
  const p = decodeURI(path.split('#')[0].split('?')[0]);
  if (set.has(p) || set.has(p.endsWith('/') ? p : `${p}/`)) return true;
  return !!redirects(site)[p.replace(/\/+$/, '') || '/'];
};

for (const site of sites) {
  const dir = join('dist', site, 'client');
  if (!existsSync(dir)) { console.log(`${site}: not built, skipped`); continue; }
  const titles = new Map();
  const pages = walk(dir).filter((f) => f.endsWith('.html') && !f.endsWith('404.html') && !/google[0-9a-f]+\.html$/.test(f));
  const err = (page, msg) => { errors++; console.log(`  ✗ ${site}${page}: ${msg}`); };
  for (const f of pages) {
    const page = '/' + relative(dir, f).replace(/index\.html$/, '');
    const html = readFileSync(f, 'utf8');
    if (/name="robots" content="noindex/.test(html)) continue;
    const title = /<title>([^<]*)<\/title>/.exec(html)?.[1]?.replace(/&amp;/g, '&').replace(/&#39;/g, "'") ?? '';
    const desc = /<meta name="description" content="([^"]*)"/.exec(html)?.[1]?.replace(/&amp;/g, '&') ?? '';
    if (!title) err(page, 'no title'); else if ([...title].length > 60) err(page, `title ${[...title].length} > 60: ${title}`);
    if (!desc) err(page, 'no meta description'); else if ([...desc].length > 160 || [...desc].length < 70) err(page, `description length ${[...desc].length}`);
    if (titles.has(title)) err(page, `duplicate title with ${titles.get(title)}`); else titles.set(title, page);
    const h1 = (html.replace(/<script[\s\S]*?<\/script>/g, '').match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) err(page, `${h1} h1`);
    const noindex = /<meta name="robots" content="noindex/.test(html);
    if (!noindex && !/<link rel="canonical"/.test(html)) err(page, 'no canonical');
    if (noindex && /<link rel="canonical"/.test(html)) err(page, 'canonical on a noindex page');
    if (!/<html lang="/.test(html)) err(page, 'no lang');
    for (const img of html.match(/<img\b[^>]*>/g) || []) if (!/\balt(=|\s|>|\/)/.test(img)) err(page, `img without alt: ${img.slice(0, 80)}`);
    for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      if (/^(mailto:|tel:|#|javascript:)/.test(href)) continue;
      let target = null, path = href;
      if (href.startsWith('/')) target = site;
      else {
        try {
          const u = new URL(href);
          target = Object.keys(HOSTS).find((k) => HOSTS[k] === u.host.replace(/^www\./, ''));
          path = u.pathname;
        } catch { err(page, `bad href ${href}`); continue; }
      }
      if (target && !resolves(target, path)) err(page, `broken link ${href}`);
    }
  }
  console.log(`${site}: ${pages.length} pages checked`);
}
console.log(errors ? `${errors} problem(s)` : 'all checks passed');
process.exit(errors ? 1 : 0);
