// Before/after audit: old live WordPress sites vs the new builds.
// Lighthouse mobile (median of N runs) + on-page SEO checks + site checks (robots, sitemap, llms.txt, redirects, 404).
//
// Usage:
//   node scripts/audit.mjs [--runs 3] [--side before|after|both] [--out reports/audit.json]
// Env:
//   LH_BIN        lighthouse binary (default: npx -y lighthouse@12)
//   CHROME_PATH   chrome binary for lighthouse
//   PROXY         optional proxy for chrome (e.g. http://127.0.0.1:40773)
//   AFTER_MAIN / AFTER_SCHEVENINGEN / AFTER_NOORDWIJK  base URL of the new sites
//     (default: localhost:4321/4322/4323; after go-live use the real domains)
import { execFileSync, execSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';

const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > -1 ? process.argv[i + 1] : d; };
const RUNS = Number(arg('runs', 3));
const SIDE = arg('side', 'both');
const OUT = arg('out', `reports/audit-${new Date().toISOString().slice(0, 10)}.json`);
const LH = process.env.LH_BIN || 'npx -y lighthouse@12';
const PROXY = process.env.PROXY;

const SITES = {
  main: { before: 'https://hetpannekoekenhuisje.nl', after: process.env.AFTER_MAIN || 'http://localhost:4321' },
  scheveningen: { before: 'https://hetpannekoekenhuisjescheveningen.nl', after: process.env.AFTER_SCHEVENINGEN || 'http://localhost:4322' },
  noordwijk: { before: 'https://hetpannekoekenhuisjenoordwijk.nl', after: process.env.AFTER_NOORDWIJK || 'http://localhost:4323' },
};
// Page pairs: old URL path -> new URL path (same intent).
const PAIRS = [
  { site: 'main', name: 'Home', before: '/', after: '/' },
  { site: 'scheveningen', name: 'Home', before: '/', after: '/' },
  { site: 'scheveningen', name: 'Menu', before: '/menu/', after: '/menu/' },
  { site: 'scheveningen', name: 'Contact', before: '/contact/', after: '/contact/' },
  { site: 'scheveningen', name: 'Kinderen', before: '/kindvriendelijk-restaurant-scheveningen/', after: '/kinderen/' },
  { site: 'noordwijk', name: 'Home', before: '/', after: '/' },
  { site: 'noordwijk', name: 'Menu', before: '/menu/', after: '/menu/' },
  { site: 'noordwijk', name: 'Contact', before: '/contact/', after: '/contact/' },
];

const UA = 'Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36';
const tmp = mkdtempSync(join(tmpdir(), 'audit-'));
const median = (a) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };

function curl(url, extra = []) {
  // Returns { status, ttfb, size, encoding, location, body }
  const bodyFile = join(tmp, 'body');
  const hdrFile = join(tmp, 'hdr');
  let out = '';
  try {
    out = execFileSync('curl', ['-s', '--max-time', '30', '-A', UA, '-H', 'Accept-Language: nl-NL,nl;q=0.9', '-H', 'Accept-Encoding: br, gzip',
      '-o', bodyFile, '-D', hdrFile, '-w', '%{http_code} %{time_starttransfer} %{size_download} %{redirect_url}', ...extra, url], { encoding: 'utf8' });
  } catch (e) { out = e.stdout || '000 0 0'; }
  const [status, ttfb, size, location] = out.split(' ');
  const hdr = (() => { try { return readFileSync(hdrFile, 'utf8'); } catch { return ''; } })();
  const encoding = /content-encoding:\s*(\S+)/i.exec(hdr)?.[1] || 'none';
  let body = '';
  try { body = execFileSync('curl', ['-s', '--compressed', '--max-time', '30', '-A', UA, '-H', 'Accept-Language: nl-NL,nl;q=0.9', '-L', url], { encoding: 'utf8', maxBuffer: 50e6 }); } catch {}
  return { status: Number(status), ttfb: Number(ttfb), size: Number(size), encoding, location: location || '', body, hdr };
}

function ttfbMedian(url, n = 5) {
  const t = [];
  for (let i = 0; i < n; i++) {
    try { t.push(Number(execFileSync('curl', ['-s', '-o', '/dev/null', '--max-time', '30', '-A', UA, '-H', 'Accept-Encoding: br, gzip', '-w', '%{time_starttransfer}', url], { encoding: 'utf8' }))); } catch {}
  }
  return Math.round(median(t) * 1000);
}

const strip = (h) => h.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ');
function seo(html, url) {
  const m = (re) => re.exec(html)?.[1]?.trim();
  const title = (m(/<title[^>]*>([\s\S]*?)<\/title>/i) || '').replace(/&amp;/g, '&').replace(/&#0?39;|&#8217;/g, '’').replace(/&#8211;/g, '–').replace(/&quot;/g, '"');
  const desc = m(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)/i) || m(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i) || '';
  const canonical = m(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)/i) || '';
  const lang = m(/<html[^>]+lang=["']([^"']+)/i) || '';
  const body = strip(html);
  const h1 = (body.match(/<h1[\s>]/gi) || []).length;
  const h2 = (body.match(/<h2[\s>]/gi) || []).length;
  const hreflang = (html.match(/hreflang=/gi) || []).length;
  const types = new Set();
  for (const [, j] of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    for (const t of j.matchAll(/"@type"\s*:\s*(\[[^\]]*\]|"[^"]+")/g)) for (const x of t[1].matchAll(/"([^"]+)"/g)) types.add(x[1]);
  }
  const imgs = [...body.matchAll(/<img\b[^>]*>/gi)].map((x) => x[0]);
  const noAlt = imgs.filter((i) => !/\balt(=|\s|>|\/)/i.test(i)).length;
  const text = body.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
  const words = text ? text.split(' ').length : 0;
  const host = new URL(url).host;
  const links = [...body.matchAll(/<a\b[^>]*href=["']([^"'#]+)/gi)].map((x) => x[1]);
  const internal = new Set(links.filter((l) => l.startsWith('/') || l.includes(host)));
  return {
    title, titleLen: title.length, descLen: desc.length, hasDesc: !!desc, canonical: !!canonical, lang, h1, h2, hreflang,
    schema: [...types].sort(), imgs: imgs.length, imgNoAlt: noAlt, words, internalLinks: internal.size,
    ogImage: /property=["']og:image["']/i.test(html),
  };
}

function lighthouse(url) {
  const runs = [];
  for (let i = 0; i < RUNS; i++) {
    const out = join(tmp, `lh-${i}.json`);
    const flags = ['--headless=new', '--no-sandbox', PROXY && `--proxy-server=${PROXY}`].filter(Boolean).join(' ');
    try {
      execSync(`${LH} "${url}" --quiet --output=json --output-path="${out}" --chrome-flags="${flags}" --extra-headers='{"Accept-Language":"nl-NL,nl;q=0.9"}'`, { stdio: 'ignore', timeout: 240000 });
      const r = JSON.parse(readFileSync(out, 'utf8'));
      if (r.runtimeError) { console.error('  LH error', r.runtimeError.code); continue; }
      const a = r.audits;
      const items = a['network-requests']?.details?.items || [];
      const origin = new URL(r.finalDisplayedUrl).host;
      runs.push({
        perf: Math.round(r.categories.performance.score * 100),
        a11y: Math.round(r.categories.accessibility.score * 100),
        bp: Math.round(r.categories['best-practices'].score * 100),
        seo: Math.round(r.categories.seo.score * 100),
        fcp: Math.round(a['first-contentful-paint'].numericValue),
        lcp: Math.round(a['largest-contentful-paint'].numericValue),
        tbt: Math.round(a['total-blocking-time'].numericValue),
        cls: Number(a['cumulative-layout-shift'].numericValue.toFixed(3)),
        si: Math.round(a['speed-index'].numericValue),
        tti: Math.round(a.interactive?.numericValue || 0),
        kb: Math.round(a['total-byte-weight'].numericValue / 1024),
        requests: items.length,
        thirdParty: items.filter((x) => { try { return !new URL(x.url).host.endsWith(origin.replace(/^www\./, '')); } catch { return false; } }).length,
        failedSeo: Object.entries(r.categories.seo.auditRefs).length ? r.categories.seo.auditRefs.filter((x) => a[x.id]?.score === 0).map((x) => x.id) : [],
        failedA11y: r.categories.accessibility.auditRefs.filter((x) => a[x.id]?.score === 0).map((x) => x.id),
      });
    } catch (e) { console.error('  LH failed', e.message.slice(0, 120)); }
  }
  if (!runs.length) return null;
  // Median run by performance score; keep it whole so metrics belong together.
  const sorted = [...runs].sort((x, y) => x.perf - y.perf);
  return { ...sorted[Math.floor(sorted.length / 2)], runs: runs.map((r) => r.perf) };
}

function siteChecks(base) {
  const u = new URL(base);
  const robots = curl(`${base}/robots.txt`);
  const sitemapUrl = /sitemap:\s*(\S+)/i.exec(robots.body)?.[1] || '';
  const sm = sitemapUrl ? curl(sitemapUrl.replace(/^https?:\/\/[^/]+/, base)) : { status: 0, body: '' };
  const llms = curl(`${base}/llms.txt`);
  const notFound = curl(`${base}/dit-bestaat-niet-${Date.now()}/`);
  const local = u.hostname === 'localhost';
  const httpRedirect = local ? null : curl(`http://${u.host}/`);
  const www = local ? null : curl(`https://www.${u.host}/`);
  const home = curl(`${base}/`);
  return {
    robots: robots.status, sitemap: sitemapUrl ? sm.status : 'missing',
    llmsTxt: llms.status === 200 && !/<html/i.test(llms.body) ? 200 : llms.status,
    status404: notFound.status,
    httpToHttps: httpRedirect ? `${httpRedirect.status} ${httpRedirect.location}` : 'n/a (local)',
    wwwToApex: www ? `${www.status} ${www.location}` : 'n/a (local)',
    compression: home.encoding,
    htmlKbCompressed: Math.round(home.size / 1024),
    ttfbMs: ttfbMedian(`${base}/`),
    hsts: /strict-transport-security/i.test(home.hdr),
  };
}

const result = { date: new Date().toISOString(), runs: RUNS, sites: {}, pages: [] };
const sides = SIDE === 'both' ? ['before', 'after'] : [SIDE];
for (const [key, s] of Object.entries(SITES)) {
  result.sites[key] = {};
  for (const side of sides) { console.log(`site ${key} ${side}`); result.sites[key][side] = { base: s[side], ...siteChecks(s[side]) }; }
}
for (const p of PAIRS) {
  const row = { site: p.site, name: p.name };
  for (const side of sides) {
    const url = SITES[p.site][side] + p[side];
    console.log(`page ${p.site} ${p.name} ${side}: ${url}`);
    const page = curl(url);
    row[side] = { url, status: page.status, seo: seo(page.body, url), lh: lighthouse(url) };
  }
  result.pages.push(row);
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, JSON.stringify(result, null, 2));
}
console.log(`written ${OUT}`);
