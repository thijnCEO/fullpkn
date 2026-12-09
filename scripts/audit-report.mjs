// Turn an audit JSON (scripts/audit.mjs) + migration JSON (scripts/check-migration.mjs) into a Markdown report.
// Usage: node scripts/audit-report.mjs reports/audit.json reports/migration.json > reports/before-after.md
//   Extra args: later audit JSONs that override per side (e.g. a re-measure of "after" once changes are built).
import { readFileSync } from 'node:fs';

const [auditFile, migFile] = process.argv.slice(2);
const audit = JSON.parse(readFileSync(auditFile, 'utf8'));
const mig = migFile ? JSON.parse(readFileSync(migFile, 'utf8')) : null;
// Later audit files override the first one, side by side. A side measured with --runs 0 only refreshes the
// SEO/site checks and keeps the earlier Lighthouse result.
for (const file of process.argv.slice(4)) {
  const later = JSON.parse(readFileSync(file, 'utf8'));
  for (const p of audit.pages) {
    const l = later.pages.find((x) => x.site === p.site && x.name === p.name);
    for (const side of ['before', 'after']) if (l?.[side]) p[side] = { ...p[side], ...l[side], lh: l[side].lh ?? p[side]?.lh };
  }
  for (const k of Object.keys(audit.sites)) for (const side of ['before', 'after']) if (later.sites[k]?.[side]) audit.sites[k][side] = later.sites[k][side];
}

const SITE = { main: 'hetpannekoekenhuisje.nl', scheveningen: 'Scheveningen', noordwijk: 'Noordwijk' };
const s = (ms) => (ms == null ? '–' : `${(ms / 1000).toFixed(1).replace('.', ',')} s`);
const ms = (v) => (v == null ? '–' : `${v} ms`);
const kb = (v) => (v == null ? '–' : v >= 1024 ? `${(v / 1024).toFixed(1).replace('.', ',')} MB` : `${v} KB`);
const pct = (b, a) => (b && a != null ? `${a < b ? '−' : '+'}${Math.abs(Math.round((1 - a / b) * 100))}%` : '');
const rows = [];
const out = (l = '') => rows.push(l);

out(`# Before/after: oude WordPress-sites vs nieuwe sites`);
out();
out(`Gemeten: ${audit.date.slice(0, 10)}. Lighthouse 12, mobiel (Moto G Power, gesimuleerde 4G), mediaan van ${audit.runs} runs per pagina.`);
out(`"Before" = de huidige live sites. "After" = de nieuwe build${audit.pages[0]?.after?.url?.includes('localhost') ? ' (lokaal; nog niet live)' : ''}.`);
out();

// Headline table
out(`## Samenvatting`);
out();
out(`| Pagina | Perf | LCP | TBT | Gewicht | Requests | A11y | SEO |`);
out(`|---|---|---|---|---|---|---|---|`);
const avg = { b: [], a: [] };
for (const p of audit.pages) {
  const b = p.before?.lh, a = p.after?.lh;
  if (b) avg.b.push(b); if (a) avg.a.push(a);
  out(`| ${SITE[p.site]} · ${p.name} | ${b?.perf ?? '–'} → **${a?.perf ?? '–'}** | ${s(b?.lcp)} → **${s(a?.lcp)}** | ${ms(b?.tbt)} → **${ms(a?.tbt)}** | ${kb(b?.kb)} → **${kb(a?.kb)}** | ${b?.requests ?? '–'} → **${a?.requests ?? '–'}** | ${b?.a11y ?? '–'} → **${a?.a11y ?? '–'}** | ${b?.seo ?? '–'} → **${a?.seo ?? '–'}** |`);
}
const mean = (arr, k) => (arr.length ? Math.round(arr.reduce((t, x) => t + x[k], 0) / arr.length) : null);
out(`| **Gemiddeld** | ${mean(avg.b, 'perf')} → **${mean(avg.a, 'perf')}** | ${s(mean(avg.b, 'lcp'))} → **${s(mean(avg.a, 'lcp'))}** | ${ms(mean(avg.b, 'tbt'))} → **${ms(mean(avg.a, 'tbt'))}** | ${kb(mean(avg.b, 'kb'))} → **${kb(mean(avg.a, 'kb'))}** | ${mean(avg.b, 'requests')} → **${mean(avg.a, 'requests')}** | ${mean(avg.b, 'a11y')} → **${mean(avg.a, 'a11y')}** | ${mean(avg.b, 'seo')} → **${mean(avg.a, 'seo')}** |`);
out();
const lb = mean(avg.b, 'lcp'), la = mean(avg.a, 'lcp'), wb = mean(avg.b, 'kb'), wa = mean(avg.a, 'kb');
out(`- LCP (hoofdbeeld zichtbaar): gemiddeld ${s(lb)} → ${s(la)} (${pct(lb, la)}).`);
out(`- Paginagewicht: gemiddeld ${kb(wb)} → ${kb(wa)} (${pct(wb, wa)}).`);
out(`- Google rekent LCP ≤ 2,5 s als "goed", > 4 s als "slecht".`);
out();

// Core Web Vitals detail
out(`## Snelheid per pagina`);
out();
out(`| Pagina | FCP | LCP | Speed Index | TBT | CLS | Third-party requests |`);
out(`|---|---|---|---|---|---|---|`);
for (const p of audit.pages) {
  const b = p.before?.lh || {}, a = p.after?.lh || {};
  out(`| ${SITE[p.site]} · ${p.name} | ${s(b.fcp)} → ${s(a.fcp)} | ${s(b.lcp)} → ${s(a.lcp)} | ${s(b.si)} → ${s(a.si)} | ${ms(b.tbt)} → ${ms(a.tbt)} | ${b.cls ?? '–'} → ${a.cls ?? '–'} | ${b.thirdParty ?? '–'} → ${a.thirdParty ?? '–'} |`);
}
out();

// On-page SEO
const dec = (t) => (t || '–').replace(/&amp;/g, '&').replace(/&#0?39;|&#8217;/g, '’').replace(/&#8211;/g, '–').replace(/&quot;/g, '"');
out(`## On-page SEO`);
out();
out(`| Pagina | Title (tekens) | Meta description | H1 | Woorden | Structured data | hreflang | Afb. zonder alt |`);
out(`|---|---|---|---|---|---|---|---|`);
for (const p of audit.pages) {
  const b = p.before?.seo || {}, a = p.after?.seo || {};
  const sd = (x) => (x.schema?.length ? x.schema.filter((t) => !/^(ListItem|EntryPoint|PostalAddress|GeoCoordinates|OpeningHoursSpecification|LocationFeatureSpecification|ImageObject|ReadAction|SearchAction|PropertyValueSpecification|Answer|WebPage|WebSite|Question|MenuItem|MenuSection|Offer|FoodEstablishmentReservation|ReserveAction|EntryPoint|CommentAction|Person)$/.test(t)).join(', ') : 'geen');
  out(`| ${SITE[p.site]} · ${p.name} | ${b.title ? [...dec(b.title)].length : '–'} → ${a.title ? [...dec(a.title)].length : '–'} | ${b.descLen ? `${b.descLen}` : 'geen'} → ${a.descLen ?? 'geen'} | ${b.h1 ?? '–'} → ${a.h1 ?? '–'} | ${b.words ?? '–'} → ${a.words ?? '–'} | ${sd(b)} → **${sd(a)}** | ${b.hreflang ?? 0} → ${a.hreflang ?? 0} | ${b.imgNoAlt ?? '–'} → ${a.imgNoAlt ?? '–'} |`);
}
out();
out(`Titles:`);
out();
for (const p of audit.pages) out(`- ${SITE[p.site]} · ${p.name}: "${dec(p.before?.seo?.title)}" → "${dec(p.after?.seo?.title)}"`);
out();

// Accessibility failures
const fails = audit.pages.filter((p) => p.before?.lh?.failedA11y?.length || p.after?.lh?.failedA11y?.length);
if (fails.length) {
  out(`## Toegankelijkheid: gefaalde checks`);
  out();
  for (const p of fails) out(`- ${SITE[p.site]} · ${p.name}: before ${p.before?.lh?.failedA11y?.join(', ') || 'geen'} → after ${p.after?.lh?.failedA11y?.join(', ') || 'geen'}`);
  out();
}

// Site checks
out(`## Techniek per domein`);
out();
out(`| Domein | TTFB (mediaan 5×) | Compressie | robots.txt | Sitemap | llms.txt | 404-status | HSTS |`);
out(`|---|---|---|---|---|---|---|---|`);
for (const [k, v] of Object.entries(audit.sites)) {
  const b = v.before || {}, a = v.after || {};
  out(`| ${SITE[k]} | ${b.ttfbMs} ms → ${a.ttfbMs} ms* | ${b.compression} → ${a.compression} | ${b.robots} → ${a.robots} | ${b.sitemap} → ${a.sitemap} | ${b.llmsTxt} → ${a.llmsTxt} | ${b.status404} → ${a.status404} | ${b.hsts ? 'ja' : 'nee'} → ${a.hsts ? 'ja' : 'nee'} |`);
}
out();
out(`\\* TTFB "after" is lokaal gemeten en zegt nog niks over Hostinger. Na go-live opnieuw meten.`);
out();

// Migration
if (mig) {
  out(`## Migratie: oude URLs`);
  out();
  out(`Elke URL uit de oude WordPress-sitemaps is getest tegen de nieuwe site (redirects gevolgd).`);
  out();
  out(`| Domein | OK (eindigt op 200) | Niet OK |`);
  out(`|---|---|---|`);
  for (const [host, v] of Object.entries(mig.sites)) out(`| ${host} | ${v.ok}/${v.total} | ${v.bad.map((b) => `\`${b.old}\` → ${b.final}`).join(', ') || '–'} |`);
  out();
  out(`410 = bewust "weg" (oude Elementor-testpagina).`);
  out();
}

out(`## Kanttekeningen`);
out();
out(`- De proxy van de testomgeving blokkeerde trackingbeacons van de oude sites (Clarity, DoubleClick). Echte bezoekers laden die wel. De "before"-cijfers zijn dus eerder te gunstig dan te streng.`);
out(`- "After" draait lokaal. Na de deploy: \`AFTER_MAIN=https://hetpannekoekenhuisje.nl … node scripts/audit.mjs --side after\` en dit rapport opnieuw maken.`);
out(`- Lab-data (Lighthouse) ≠ velddata (Chrome-gebruikers). Velddata komt ±28 dagen na go-live in Search Console (Core Web Vitals).`);
console.log(rows.join('\n'));
