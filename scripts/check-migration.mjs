// Migration check: every URL in the old WordPress sitemaps must end on a 200 on the new site.
// Usage: node scripts/check-migration.mjs [--out reports/migration.json]
// Env: AFTER_MAIN / AFTER_SCHEVENINGEN / AFTER_NOORDWIJK (default localhost:4321/4322/4323)
// Cross-domain redirects (e.g. a blog post moving to hetpannekoekenhuisje.nl) are followed on the new main site.
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdirSync, readFileSync, existsSync } from 'node:fs';
import { dirname } from 'node:path';

const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > -1 ? process.argv[i + 1] : d; };
const OUT = arg('out', 'reports/migration.json');
const SITES = {
  'hetpannekoekenhuisje.nl': process.env.AFTER_MAIN || 'http://localhost:4321',
  'hetpannekoekenhuisjescheveningen.nl': process.env.AFTER_SCHEVENINGEN || 'http://localhost:4322',
  'hetpannekoekenhuisjenoordwijk.nl': process.env.AFTER_NOORDWIJK || 'http://localhost:4323',
};
const get = (url) => { try { return execFileSync('curl', ['-s', '--compressed', '--max-time', '30', '-A', 'Mozilla/5.0', url], { encoding: 'utf8' }); } catch { return ''; } };
const locs = (xml) => [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
const head = (url) => {
  try {
    const out = execFileSync('curl', ['-s', '-o', '/dev/null', '--max-time', '30', '-A', 'Mozilla/5.0', '-w', '%{http_code} %{redirect_url}', url], { encoding: 'utf8' });
    const [code, loc] = out.split(' ');
    return { code: Number(code), loc: loc || '' };
  } catch { return { code: 0, loc: '' }; }
};
// Map a production URL to the local test server, so cross-domain redirects can be followed.
const toTest = (u) => {
  const url = new URL(u);
  const base = SITES[url.host.replace(/^www\./, '')];
  return base ? base + url.pathname + url.search : u;
};
function follow(url) {
  const chain = [];
  let cur = url;
  for (let i = 0; i < 6; i++) {
    const r = head(cur);
    chain.push(r.code);
    if (r.code >= 300 && r.code < 400 && r.loc) { cur = toTest(new URL(r.loc, cur).href); continue; }
    return { final: r.code, chain, to: cur.replace(/^http:\/\/localhost:\d+/, '') };
  }
  return { final: 'loop', chain, to: cur };
}

// Frozen list of the old WordPress URLs. The WP sitemaps disappear at go-live, so the list is kept in the repo.
const FROZEN = 'reports/old-urls.json';
const frozen = existsSync(FROZEN) ? JSON.parse(readFileSync(FROZEN, 'utf8')) : {};
const report = { date: new Date().toISOString(), sites: {} };
for (const host of Object.keys(SITES)) {
  const index = get(`https://${host}/sitemap_index.xml`);
  const maps = locs(index).filter((u) => !/author-sitemap|category-sitemap/.test(u));
  const urls = new Set();
  for (const m of maps) for (const u of locs(get(m.replace(/^http:/, 'https:')))) if (!/\.(jpe?g|png|webp|gif)$/i.test(u)) urls.add(u);
  for (const path of frozen[host] || []) urls.add(`https://${host}${path}`);
  const rows = [];
  for (const u of urls) {
    const path = new URL(u).pathname;
    const r = follow(SITES[host] + path);
    rows.push({ old: path, ...r });
  }
  const bad = rows.filter((r) => r.final !== 200);
  report.sites[host] = { total: rows.length, ok: rows.length - bad.length, bad, rows };
  console.log(`${host}: ${rows.length - bad.length}/${rows.length} ok`);
  for (const b of bad) console.log(`  FAIL ${b.old} -> ${b.final} (${b.chain.join('>')}) ${b.to}`);
}
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify(report, null, 2));
