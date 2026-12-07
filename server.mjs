// Production server for Hostinger Node.js hosting.
// Start: SITE=pannekoekenhuisje node server.mjs   (Hostinger sets PORT)
// Order: canonical host -> redirects -> trailing slash -> static files -> Astro handler -> 404.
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

app.use(compression());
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
