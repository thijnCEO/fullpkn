// Production server for Hostinger Node.js hosting.
// Start: SITE=pannekoekenhuisje node server.mjs   (Hostinger sets PORT)
// Order: canonical host -> redirects -> trailing slash -> language -> static files -> Astro handler -> 404.
import express from 'express';
import compression from 'compression';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const SITE = process.env.SITE || 'pannekoekenhuisje';
const PORT = Number(process.env.PORT || 3000);
const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist', SITE);
const sites = JSON.parse(readFileSync(join(root, 'src/config/sites.json'), 'utf8'));
if (!sites[SITE]) throw new Error(`Unknown SITE ${SITE}`);
if (!existsSync(join(dist, 'server/entry.mjs'))) throw new Error(`No build in ${dist}. Run: SITE=${SITE} npm run build`);

const canonicalHost = new URL(sites[SITE].url).host;
const redirectsFile = join(root, 'redirects', `${SITE}.json`);
const redirects = existsSync(redirectsFile) ? JSON.parse(readFileSync(redirectsFile, 'utf8')) : {};
const gone = new Set(redirects['410'] || []);
delete redirects['410'];
// Whole old sub-sites (e.g. www.hetpannekoekenhuisje.nl/noordwijk/…): anything not listed goes to the prefix target.
const prefixes = Object.entries(redirects.prefix || {});
delete redirects.prefix;
const { handler } = await import(join(dist, 'server/entry.mjs'));
const notFound = readFileSync(join(dist, 'client/404.html'), 'utf8');

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', true);

app.use((req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Frame-Options': 'SAMEORIGIN',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  });
  next();
});

// www -> apex (only when the request comes in on the real domain, not on a preview host)
app.use((req, res, next) => {
  const host = (req.headers['x-forwarded-host'] || req.headers.host || '').toString().split(',')[0].trim();
  if (host === `www.${canonicalHost}`) return res.redirect(301, `https://${canonicalHost}${req.originalUrl}`);
  next();
});

// Old WordPress URLs
app.use((req, res, next) => {
  const p = decodeURIComponent(req.path).trim().toLowerCase().replace(/\/+$/, '') || '/';
  if (gone.has(p)) return res.status(410).type('html').send(notFound);
  const to = redirects[p];
  if (to) return res.redirect(301, to);
  const pre = prefixes.find(([k]) => (p + '/').startsWith(k));
  if (pre) return res.redirect(301, pre[1]);
  // /x/index.html duplicates /x/
  if (p === '/index.html' || p.endsWith('/index.html')) return res.redirect(301, p.slice(0, -'index.html'.length));
  // WordPress leftovers: feeds, admin, uploads, query-string pages
  if (/^\/(wp-(admin|login|content|includes|json)|xmlrpc\.php|feed|comments\/feed)(\/|$)/.test(p) || req.query.p || req.query.page_id) {
    return res.status(410).type('html').send(notFound);
  }
  next();
});

// Directory-style URLs end with a slash
app.use((req, res, next) => {
  if ((req.method === 'GET' || req.method === 'HEAD') && !req.path.endsWith('/') && !/\.[a-z0-9]+$/i.test(req.path)) {
    const q = req.originalUrl.slice(req.path.length);
    return res.redirect(301, `${req.path}/${q}`);
  }
  next();
});

// Language on the homepage, like large sites do it:
// - only "/" and only for real browsers (never bots, Lighthouse or link previews), so Google indexes the Dutch page;
// - an explicit choice from the flag menu (cookie pkh_lang) always wins;
// - otherwise the first supported language in Accept-Language: nl stays, en/de/fr go to /en/ /de/ /fr/,
//   any other language goes to /en/. No Accept-Language header = Dutch.
const LANGS = ['nl', 'en', 'de', 'fr'].filter((l) => l === 'nl' || existsSync(join(dist, 'client', l, 'index.html')));
const BOT = /bot|crawl|spider|slurp|lighthouse|pagespeed|headless|preview|facebookexternalhit|whatsapp|telegram|slack|discord|embedly|bingpreview|curl|wget|python|node-fetch|axios/i;
export function pickLang(header) {
  if (!header) return 'nl';
  const prefs = header.split(',').map((part, i) => {
    const [tag, ...params] = part.trim().toLowerCase().split(';');
    const q = Number((params.find((x) => x.trim().startsWith('q=')) || 'q=1').trim().slice(2));
    return { lang: tag.split('-')[0], q: Number.isFinite(q) ? q : 0, i };
  }).filter((x) => x.lang && x.q > 0).sort((a, b) => b.q - a.q || a.i - b.i);
  return prefs.find((x) => LANGS.includes(x.lang))?.lang ?? (prefs.length ? 'en' : 'nl');
}
app.use((req, res, next) => {
  if (LANGS.length < 2 || req.path !== '/' || (req.method !== 'GET' && req.method !== 'HEAD')) return next();
  res.set('Vary', 'Accept-Language, Cookie');
  if (BOT.test(req.headers['user-agent'] || '')) return next();
  const chosen = /(?:^|;\s*)pkh_lang=(nl|en|de|fr)/.exec(req.headers.cookie || '')?.[1];
  const lang = chosen && LANGS.includes(chosen) ? chosen : pickLang(req.headers['accept-language']);
  if (lang === 'nl') return next();
  const q = req.originalUrl.slice(req.path.length);
  res.set('Cache-Control', 'private, no-store');
  return res.redirect(302, `/${lang}/${q}`);
});

app.use(compression());
// Location sites: root icon requests (browsers, Google) get the round brand badge from /loc/.
if (SITE !== 'pannekoekenhuisje') {
  const locIcons = new Set(['/favicon.ico', '/favicon-32.png', '/apple-touch-icon.png']);
  app.use((req, res, next) => { if (locIcons.has(req.path)) req.url = `/loc${req.path}`; next(); });
}
app.use('/_astro', express.static(join(dist, 'client/_astro'), { immutable: true, maxAge: '1y', fallthrough: false }));
app.use(express.static(join(dist, 'client'), {
  extensions: ['html'],
  setHeaders(res, path) {
    if (path.endsWith('.html')) res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    else if (path.includes('/fonts/')) res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    else res.setHeader('Cache-Control', 'public, max-age=2592000');
  },
}));
app.use((req, res, next) => (req.path === '/404/' ? res.status(404).type('html').send(notFound) : next()));
app.use(handler);
app.use((req, res) => res.status(404).type('html').send(notFound));
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).type('text').send('Er ging iets mis. Probeer het later opnieuw.');
});

app.listen(PORT, () => console.log(`[${SITE}] listening on :${PORT}`));
