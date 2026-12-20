# Changelog

## 2026-12-09: before/after audit, speed, findability

### Done
- **Scheveningen: drinks menu off the site** (2026-12-20, owner's request): the 9 drinks sections (Summer Specials (lemonades, iced tea, smoothies), Koffie & meer..., Verse thee, Frisdrank, Wijnen, Spritz, Sangria, Bieren (Fles), Alcoholvrij) no longer show on the Scheveningen menu in NL/EN/DE/FR, its menu schema and `llms-full.txt`; the meta description no longer says drinks. Noordwijk unchanged. `menu.json` is untouched: `src/data/menuFor.ts` decides per location what is published (`NO_DRINKS`), so turning it back on is one line.
- **Main site uses the round brand badge too** (2026-12-19): same icon set as the location sites (`public/loc/`), old gingham-square icons (`public/main/`) removed. Organization `logo` in the schema (home, job pages) now `/loc/logo.jpg` (512 px).
- **Hostinger hardening** (2026-12-19):
  - Outage 19-12 (±10:00–10:52 UTC): Scheveningen, Noordwijk, www and eetcafekeun timed out (CDN 504 / 307 loop); requests never reached Node, no app crash in the logs. All apps came back at 10:51–10:52 UTC. Root cause not proven (Hostinger side).
  - Keepalive: Hostinger cron `WzuXqwllRZ`, every 4 min, one `curl` to the 4 Node sites (incl. eetcafekeun.nl). Node apps stop after 300 s without traffic (lsnode); now they stay warm. Cron commands must not use `$`, quotes or `%` (Hostinger mangles them; `%` breaks crontab).
  - `.htaccess` of the 3 pannekoek domains cleaned: only Hostinger's Passenger block left (old WordPress, LiteSpeed-cache, GTranslate and "FORCE REDIRECTS" rules removed). Backups: `public_html/.htaccess.wp-bak` (not public, 403).
  - hPanel has 11 redirects on hetpannekoekenhuisje.nl for the printed menu QR codes (exact URLs, http + https, with and without slash). They run before LiteSpeed and Node. They pointed to `/menu/#nl|#en|#de` (Dutch menu, partly via http); now to `/menu/`, `/en/menu/`, `/de/menu/` over https. Browser test: 48/48 QR URL variants land on the right menu. Old targets saved in the session notes; do not delete these redirects while the cards are in use.
- **Menu QR codes** (2026-12-19): the printed menu cards (Scheveningen) have EN/DE QR codes to `www.hetpannekoekenhuisje.nl/pannenkoekenrestaurant-scheveningen/en/menukaart-engels` and `…/de/menukaart-duits` (Noordwijk: `/noordwijk/en|de/…`). An old WordPress `.htaccess` rule sent them to `/menu/#en` / `#de`, which landed on the Dutch menu. Now they 301 straight to `/en/menu/` and `/de/menu/`, and the Dutch menu page forwards `#en`, `#de`, `#fr` to the menu in that language (safety net for other printed codes). Keep these URLs working as long as the cards are in use.
- **Location favicon = round brand badge** (2026-12-19): the owner's round logo (gingham ring, cow, Scheveningen / Pannekoekenhuisje / Noordwijk, URL) cleaned up: circle-cropped and centered, black edge removed, transparent corners, light denoise. In `public/loc/`: `favicon.ico` (16/32/48), `favicon-32.png`, `icon-192.png` (Google uses ≥48 px), `apple-touch-icon.png` (180, white background), `logo.jpg` (512, `logo` in the Restaurant schema). Only Scheveningen and Noordwijk use it (`Base.astro` → `iconDir`; the build (`astro.config.mjs` → `siteIcons`) puts the right set in the root of each site (main from `public/main/`). On Hostinger, Passenger serves the repo's `public/` folder itself, before Node, so root icons must NOT live in the root of `public/`). The main site keeps its own icon.
- **/en/ /de/ /fr/ = the full homepage, translated** (2026-12-15): the language pages were short landing pages, so tourists saw a different site than the Dutch homepage. Now `/en/`, `/de/`, `/fr/` on both location sites render `LocationHome` with the same sections as `/` (hero, info bar, welcome + photos, "Since 1972" band, highlights, hiring block, FAQ). Translations in `src/data/homeI18n.ts`; title, description, hero line and tagline stay in `landingPages.ts`. Highlights link to the translated menu `/{lang}/menu/`. The hiring pop-up, the hiring block, the footer "Werken bij", "Algemene voorwaarden" and "Cookie-instellingen" links are translated too (job pages stay Dutch, the links say so). Menu buttons no longer say "(Dutch)": the menus are translated. Fixed: bold text in the pop-up was dark on red.
- **Scheveningen + Noordwijk LIVE on Hostinger Node.js** (2026-12-15): both WordPress sites replaced by the new build, owner's go. Manual account backup first (archive `ea72477b3b0e6096e646080a41257481`). Env `SITE=scheveningen` / `SITE=noordwijk` per website (without it the app serves the main site). Builds `01a27b22-34d1-770a-b20f-b4df971cde95` (Sch) and `01a27b2b-ffab-7293-af3c-028a629d4d27` (Nw). Git auto-deploy is on for all 3 sites: a push to `main` rebuilds all 3.
  - Checked live: GTM new + legacy, both GA4 properties, Google Ads, both `google-site-verification` metas and the Vrodex conversion events on every page. Only the WordPress Site Kit tags (`GT-55NTVXPZ`, `GT-5NPDRDJH`) are gone; they sent to the same GA4 properties as the legacy GTM containers, which still load.
  - SEO: canonical, hreflang nl/en/de/fr/x-default, schema, sitemap-index, robots, llms.txt, IndexNow key all 200. Old WordPress URLs: Sch 27/28 (the 1 is the intended 410 for `/elementor-313/`), Nw 26/26. `/wp-admin/` etc. 410, unknown 404, www and http go to https apex. Language redirect on `/` works for browsers (de/en/fr → `/de/` `/en/` `/fr/`, nl stays), bots and curl get Dutch, no cache mix-up (`Vary: Accept-Language, Cookie`).
  - Noordwijk hung (500, then timeouts) right after its first deploy; one app restart fixed it. Watch for this on a future first deploy.
  - `scripts/check-migration.mjs` now also reads `reports/old-urls.json`, the frozen list of old WordPress URLs, because the WP sitemaps are gone.
  - `src/lib/locLink.ts`: main-site links to the location sites now go to the new paths by default (`LOCATIONS_LIVE=0` only after a rollback).
- **Founding year 1972** (2026-12-15): owner confirms 1972, not 1973 (the KvK registration of 3 Dec 1973 is later than the start). `SINCE` in `src/data/brand.ts` plus the hard-coded descriptions, slogans and `foundingDate` (now `1972`) changed. All "Sinds …" texts, FAQs, schema and llms.txt follow.
- **Location go-live prep** (2026-12-15): both location domains already point to the same Hostinger server as the main site (92.113.24.47, www included), so go-live needs no DNS change. The Scheveningen zone is managed outside Hostinger, which is fine. Migration check new builds vs live WordPress sitemaps: Scheveningen 27/28 (the 1 is the intended 410), Noordwijk 26/26. Noordwijk had an old `noordwijk/` folder in its WordPress root: `/noordwijk/…` now 301s to the home page (`/noordwijk/contact/` → `/contact/`).
- **Main site LIVE on Hostinger Node.js** (2026-12-11): hetpannekoekenhuisje.nl now runs the new Astro/Express app (replaced WordPress, full account backup made first). Checked live: all 80 old-URL redirects end on 200, all 9 gone URLs give 410, www and http go to https apex, GSC file, favicon, sitemap and robots 200, old WordPress files (wp-config, zips, staging) not reachable. Lighthouse live: home 99/100/100/100 (LCP 1.4 s), /verhalen/ 98/100/100/100.
- **Before main go-live** (2026-12-11): found a second old WordPress sub-site on the main domain, `/pannenkoekenrestaurant-scheveningen/` (40 URLs, still live). All 301 to the matching Scheveningen page, 410 for dead pages, prefix fallback for the rest. Kept the Search Console verification file `google9f2b01ec5150cf1c.html` from the WordPress root.
- **Main homepage hero** (2026-12-11): the Scheveningen / Noordwijk buttons now link straight to the location sites (were in-page anchors). New ghost button "Over ons ↓" scrolls to "Onze restaurants". Smooth scrolling site-wide (off with reduced motion).
- **HorecaFront GA4 properties** (2026-12-10): `G-YXP7XBC7GD` (Scheveningen) and `G-WFN7XC9TER` (Noordwijk) added as standard gtag.js on every page (`sites.json` → `tracking.ga4`, first id). The library loads right after page load or on the first tap; page_view is queued, so no visits are lost. The older direct properties (`G-PHZG34T6YG`, `G-ELBY4ZXLT2`) now load with GTM (deferred). Loading all of them at once cost 9 Lighthouse points (TBT 370 ms); now perf 98 / 96. Browser test: every GA4 property + Google Ads sends hits, consent default denied.
  - `wordpress-snippet/ga4-horecafront.html`: the same tags for the current WordPress sites, until the new sites are live.
  - Tag map of the live WordPress sites: the Site Kit plugin tags (`GT-55NTVXPZ`, `GT-5NPDRDJH`) send to `G-698LRFBB9M` / `G-HMSRBV7WQH`, the same properties as the older GTM containers (`GTM-NNVHJ3VF`, `GTM-TND9NXRZ`). `G-PHZG34T6YG` / `G-ELBY4ZXLT2` are pasted by hand into the header. Owner unknown for both.
- **Homepage "Iedereen is welkom"**: grey block is now red (`.frame--rood`, replaces the unused `.frame--dark`) with a tonal red-on-red gingham, 4 framed cards and the own hand-drawn windmill on the corner (also small on mobile). Contrast and Lighthouse unchanged (a11y 100).
- **Tags check vs live sites** (2026-12-10):
  - Location sites: GTM (new + legacy) and Google Ads were already in. Missing were the GA4 properties that WordPress loaded directly with gtag.js (`G-PHZG34T6YG` Scheveningen, `G-ELBY4ZXLT2` Noordwijk) and the 2 `google-site-verification` meta tags per site. Without these, GA4 data stops and Search Console can lose verification at go-live. Both are added back (`sites.json` → `tracking.ga4`, `verification`), GA4 with the same Consent Mode v2 and deferred load as GTM. Browser test: all 4 Google tags fire, consent default denied.
  - Main site: the live WordPress site has no tags and no verification meta, so nothing to carry over.
- **Main site go-live check** (hetpannekoekenhuisje.nl goes live first):
  - 7 links from the main site to location pages gave 404 on the current WordPress sites (`/groepen/`, `/kinderen/`, `/terras/`, `/theater-en-bioscoop/`, `/menu/#poffertjes`). `src/lib/locLink.ts` (+ rehype plugin for Markdown) now links to the existing WordPress URL. All 17 location links: 200, no redirect. Build with `LOCATIONS_LIVE=1` once the location sites are live.
  - Old sub-site `www.hetpannekoekenhuisje.nl/noordwijk/…` (38 indexed URLs) would have become 404: now 301 to the matching Noordwijk page or story, 410 for dead pages. New `prefix` rule in the redirects JSON catches the rest of `/noordwijk/` and `/scheveningen/`.
  - `/noordwijk/arrangementen` now goes to a URL that exists today.
  - `/…/index.html` now 301s to `/…/` (no duplicate URL).
  - 404 page: no canonical (it is noindex). `check-dist` enforces this.
  - Added `/favicon.ico` (16/32/48).
  - Homepage photos: tighter `widths`/`sizes` on mobile (Lighthouse waste 80 → 35 KB).
  - Result: Lighthouse SEO 100 and performance 98–100 on 6 main pages; 0 broken internal or location links.
- **Before/after audit** of the live WordPress sites vs the new builds: `reports/before-after.md` (+ raw JSON).
  Average over 8 page pairs (Lighthouse mobile): performance 35 → 99, LCP 9.5 s → 2.1 s, weight 3.2 MB → 242 KB, requests 108 → 16, accessibility 83 → 100, SEO 96 → 100.
  - `scripts/audit.mjs`: Lighthouse mobile (median of 3 runs), on-page SEO, robots/sitemap/llms.txt/404/HSTS/TTFB. Rerun after go-live with `AFTER_*` set to the real domains and `--side after`.
  - `scripts/check-migration.mjs`: every URL in the old WordPress sitemaps must end on a 200 on the new site. Result: 54/55, the 1 miss is the intended 410 (`/elementor-313/`).
  - `scripts/audit-report.mjs`: turns the JSON into the Markdown report.
- **`npm run check`** works again (`scripts/check-dist.mjs` was missing): titles ≤ 60, descriptions 70–160, 1 h1, canonical, lang, alt, unique titles, no broken internal or cross-domain links.
- **Menu in English, German and French** on both location sites: `/en/menu/`, `/de/menu/`, `/fr/menu/`. Same `menu.json` (unchanged), translations in `src/data/menuI18n.json`, keyed by the Dutch text; missing text falls back to Dutch. hreflang between the 4 menus, the flag switcher stays on the menu, the language landing pages link to their own menu, Menu schema per language.
- **Hero on phones**: a 3:5 crop from the original photo instead of the 16:9 file. Phones showed only 1/3 of a 1280×720 image, so it was soft and heavy. Now sharper with fewer bytes. Desktop unchanged.
- **LCP under 2.5 s on all 3 homes** (was 2.8 s on the main and Noordwijk homes): shared `src/components/HeroImage.astro` (art-directed hero) now also on the main home; phone crop max 640 wide at quality 40 (the dark overlay hides compression), desktop stays at quality 50. Lab LCP: main 2.8 → 2.2–2.3 s, Scheveningen 2.6 → 2.0 s, Noordwijk 2.8 → 2.3–2.4 s.
- **Sitemap**: `lastmod` for blog posts and tips (from `published`/`updated`).
- **"Den Haag"** in the Scheveningen intro and the "Waar zitten jullie?" answer (Scheveningen is part of Den Haag; people search "pannenkoeken Den Haag").
- Redirect `/restaurant-rolstoeltoegankelijk` (Scheveningen) now goes to the homepage (wheelchair FAQ), not to `/terras/`.
- llms.txt lists the translated menus.

### Seen on the live sites (for the owner / HorecaFront)
- Microsoft Clarity and Google Ads remarketing fire on page load, before consent (confirmed in the audit network log).
- `scripts/build-preview.mjs`: builds a static one-file preview per site (hash router, no AVIF/JSON-LD/external scripts).
- Previews republished as new artifacts: main https://claude.ai/artifact/3hQLg5zuUTfbW4iZFZKkqU, Scheveningen https://claude.ai/artifact/1H7uos18zKT3XxqY4xTSXe, Noordwijk https://claude.ai/artifact/J9EUNCg8pdHRSv6UggLsKW.

## 2026-12-08 (night): "Sinds 1973", be the AI answer for "beste pannenkoeken"

### Done
- **Brand facts in one file** `src/data/brand.ts`: founded 1973 (KvK start date of ’t Pannekoekenhuisje Scheveningen, KvK 27276058: 3 December 1973), member of the VEP (Vereniging van Erkende Pannenkoekenrestaurants), pancake count from `menu.json` (now "ruim 60").
- **"Sinds 1973" section** (`src/components/Heritage.astro`) on the main homepage and both location homepages: red band with gingham edges, huge "1973", short story, 4 proof points (7/7 open, 50+ years, 60+ pancakes, VEP).
- **Hero badge** "Sinds 1973" (Since/Seit/Depuis on the language pages). Main hero eyebrow: "Sinds 1973 · Elke dag open".
- **Answer FAQs for AI and Google** (visible + FAQPage schema):
  - "Waar eet je de beste pannenkoeken in Scheveningen / Noordwijk / aan zee?" with facts: since 1973, location, VEP, 60+ pancakes, open daily.
  - "Hoe lang bestaat ’t Pannekoekenhuisje al?"
  - Same 2 questions in English, German and French on `/en/ /de/ /fr/`.
- **Schema:** Organization `foundingDate`, `slogan`, `memberOf` VEP. Restaurants `memberOf` VEP and `slogan`.
- **llms.txt:** founding year, VEP, pancake count and the "best pancakes" answers (NL + EN).
- Meta descriptions of the main and Scheveningen homepages start with "Sinds 1973".
- Previews republished (main v10, Scheveningen v7, Noordwijk v7).

### Owner to confirm
- 1973 is the KvK start date. Is that also the year the restaurant opened on the boulevard?
- What year did Noordwijk open? One listing says 1980 (not verified).
- "Het oudste pannenkoekenrestaurant van Scheveningen/Noordwijk": only add this claim if it can be proven.
- VEP membership: both restaurants are listed on pannenkoekenrestaurants.nl. Still a paying member?

### Off-site to fix (AI engines copy these)
- VEP listing Noordwijk says open 10:00–18:00. Should be 10:00–20:00.
- VEP lists Scheveningen as "t Pannenkeokenhuisje" (typo).
- Address variants online for Noordwijk: Wilhelmina Boulevard 14 A-B, 15A, 15A/B. Choose one and use it everywhere.

## 2026-12-08 (evening): AI search, blog design, owner answers

### Done
- **AI search (ChatGPT, Claude, Gemini, Perplexity, Copilot):**
  - `/llms.txt` on all 3 sites. `/llms-full.txt` on the location sites, with the full menu and prices as text. Built from the same data as the pages (`src/lib/llms.ts`).
  - Restaurant schema: `hasMenu`, `amenityFeature` (terrace, play corner, dogs, wheelchair-friendly, gluten-free/vegan), `ReserveAction`, description.
  - Organization schema: logo, description, `sameAs` (Instagram, Facebook, TripAdvisor).
  - IndexNow: key file in `public/`, script `npm run indexnow` after each deploy. Bing feeds ChatGPT search and Copilot.
  - robots.txt already allows all crawlers, AI bots included.
- **Blog design** (`src/views/Story.astro`):
  - Section headings in bold Roboto Slab with a gingham mark. The script font stays for the h1.
  - Recipe card with yield, times and an ingredient checklist (from the recipe data). The duplicate ingredient list in the markdown is removed.
  - Table of contents ("In dit verhaal") when a post has 3 or more sections.
  - Numbered step cards, gingham bullets, styled tables and quotes, reading time.
- **FAQ:** opening one question closes the others (`<details name="faq">`), on all pages.
- **Vrodex:** the widget supports French (also es/it/pl). French pages now open the booking widget in French.
- **Theatermenu removed** (owner: no longer offered): the menu block on `/theater-en-bioscoop/`, the location fact and the main-site card text. The page stays for "eten voor het theater".
- **Wheelchair copy** made consistent: "rolstoelvriendelijk", toilet reachable but not an adapted toilet.
- Previews republished (main v9, Scheveningen v6, Noordwijk v6).

### Owner confirmed
- Opening hours are correct.
- Arrangements from 15 persons are still current.
- Theatermenu: no longer offered.

### Owner to confirm
- `menu.json` still has the "Harry Potter Magic Menu" (€ 24,50 p.p.) under Hoofdgerechten in Scheveningen. Is this still on the menu? The menu was not changed.

## 2026-12-08 (later): SEO, languages, blog

### Done
- **Landing pages** on the location sites (`src/data/landingPages.ts`, view `src/views/LocationLanding.astro`):
  - Scheveningen: `/ontbijt/`, `/kinderen/`, `/groepen/`, `/terras/`, `/theater-en-bioscoop/`.
  - Noordwijk: `/ontbijt/`, `/kinderen/`, `/groepen/`, `/terras/`.
  - Facts come from the old WordPress pages (arrangements from 15 persons, play corner, dogs allowed, theatre/cinema nearby). Menu items are pulled from `menu.json`. The menu itself is not changed.
  - Each page has a compact hero, breadcrumbs, FAQ (FAQPage schema), CTA and related links.
- **Language versions** `/en/`, `/de/`, `/fr/` on both location sites, with hreflang nl/en/de/fr + x-default and og:locale.
- **Language auto-detect** (`server.mjs`, only on `/`):
  - Cookie `pkh_lang` wins. Then the first supported language in Accept-Language. NL stays on `/`. EN/DE/FR get a 302 to their page. Other languages go to `/en/`. No header = Dutch.
  - Bots, Lighthouse and link previews are never redirected. Sends `Vary: Accept-Language, Cookie`.
- **Flag switcher** in the header (dropdown on desktop, list in the mobile menu). Sets the cookie.
- **i18n** (`src/i18n.ts`): header, footer, open status, consent banner, booking dialog. Vrodex widget gets nl/en/de (fr falls back to en).
- **Shared hero component** `src/components/Hero.astro` (homes and landing pages).
- **Internal links**: homepage highlights link to the landing pages, main-site location cards have link chips, "Tip:" links under the menu button.
- **Blog rewrite** (main site `/verhalen/`):
  - Same 3 URLs, content rewritten and expanded. The recipe has Recipe schema (ingredients, steps, times). FAQ blocks with FAQPage schema.
  - 5 new posts: poffertjes, beleg-combinaties, glutenvrij en vegan (main); "Dagje Scheveningen met kinderen" (`/tips/` on Scheveningen); "Dagje Noordwijk aan Zee" (`/tips/` on Noordwijk).
  - Shared view `src/views/Story.astro`. Content schema gained `site`, `faq`, `recipe`.
- **Schema fixes**: JSON-LD images are absolute URLs, Article gets the OG image, location articles point `about` to `#restaurant`.
- **Redirects**: old WP SEO pages now go to the matching new landing page in place of `/` or `/menu/`.
- **Fix**: wheelchair FAQ. The toilet is reachable with a wheelchair, but it is not an adapted toilet.
- **Speed**: hero gets a 720w variant and quality 50.
  - Lighthouse mobile: main 97, Scheveningen 97, Noordwijk 96, landing 98. Accessibility, Best Practices, SEO 100. LCP 2.4–2.7 s.
- Crawl: every page has 1 h1, canonical, title ≤60, description ≤160. 0 broken internal links.
- Previews republished (main v8, Scheveningen v5, Noordwijk v5). Auto-detect does not work in the static previews; the flags do.

### Notes
- The CDN in front of Hostinger must respect `Vary: Accept-Language`, or visitors get the wrong language from cache.
- The tips posts name nearby attractions without prices or times, so they do not go out of date.

## 2026-12-08

### Done
- Hero redesign on all 3 homepages (more focus on the h1 and the call to action):
  - The big logo in the hero is gone. The logo is already in the header.
  - Taller hero (86svh, max 820px). Text is left-aligned at the bottom.
  - h1 in 2 parts: "PANNENKOEKEN ETEN IN" in sans caps, then the place name very large in the script font.
  - Location sites: live open status above the h1, larger "Reserveer een tafel" (white) and "Bekijk de menukaart" (outline) buttons, phone link and address under the buttons.
  - Main site: "Elke dag open · 10:00 – 20:00", new line "Twee restaurants aan de boulevard. Kies je strand.", 2 large location buttons.
  - Scheveningen hero zoom removed (only needed because of the logo).
  - Mobile: full-width stacked buttons.
- Photo overview made (8 photos in use, 5 unused in `src/assets/photos`).
  - Notes: `terras-gingham.jpg` and `gingham-stoelen.jpg` show almost the same scene. The vacancy pop-up shows the Scheveningen facade on the Noordwijk site too.
- Previews republished (main v7, Scheveningen v4, Noordwijk v4).

## 2026-12-07 (later)

### Done
- Removed the scrambled egg photo (`noordwijk-roerei.webp`). Replaced by a new crop of the old main-site photo `pannekoekenhuisje-noordwijk-06.jpg` (cutlery in the branded kraft sleeve on wood): `src/assets/photos/bestek-zakje.jpg`. Used in the main photo grid, the Noordwijk photo grid and as the image of the blog "Nederlandse pannenkoeken en Amerikaanse pancakes".
- Checked the WordPress media libraries of all 3 old sites through the REST API (79 + 91 + 55 = 225 images). All were already in the source download, so no own photos were missed. More own photos can only come from the owner, or from their Instagram, Google Business Profile or TripAdvisor.
- Previews republished with the buffet removal (main v5, Scheveningen v3, Noordwijk v2). Checked: no page mentions the buffet.

### Blocked
- Deploy to Hostinger: the Hostinger connector is not authorized in this account (claude.ai connector settings).
- Photos: paused by the owner.

## 2026-12-07

### Done
- Removed the breakfast buffet everywhere: the 3 buffet photos (`ontbijtbuffet.jpg`, `macarons-buffet.jpg`, `noordwijk-buffet.webp`), the Noordwijk "Ontbijtbuffet" highlight, meta description, location facts, homepage card text and the vacancy task.
  - Main homepage photo grid now uses roerei + aardbeien in place of the buffet photos.
  - Noordwijk photo grid: roerei, aardbeien, terras-gingham, interieur.
  - Blog "Nederlandse pannenkoeken en Amerikaanse pancakes" image is temporarily `noordwijk-roerei.webp` (needs a real pancake photo).
- Real logo: traced the old site logo (`pannekoeken-04.png`) into `public/brand/logo-wit.svg`. Used in header, all heroes and the hiring pop-up.
- Hero: logo on top, h1 in sans caps under it. Scheveningen hero zoomed (`.hero--scheveningen`) so the neon sign does not sit behind the logo.
- Speed: bold script font as woff2 + preload, GTM deferred (first interaction or 4 s after load), consent banner waits for fonts (no CLS), lighter hero images, long cache on fonts.
- SEO: shorter blog titles, fixed redirect chain `/noordwijk/arrangementen`.
- Lighthouse (mobile, slow 4G): homepages 94–96, other pages 99–100; Accessibility, Best Practices and SEO 100; CLS 0, TBT 0 ms. SEO crawl: 18 pages, 0 issues. 86 old URLs redirect correctly.

### Canceled / not used
- Photo upscaling (Higgsfield bytedance upscale, 4 jobs, ~8 credits). Canceled by the owner. Results not used.
- Fully AI-generated food photos (GPT Image 2.6: spek-kaas, poffertjes, appel, roerei). Rejected: "te erg AI". Not used.
- Seedream 5.5 retouch/re-shoot from real reference photos (Noordwijk interior, roerei, American pancakes, poffertjes). Paused by the owner ("stop maar met foto's"). Not in the repo. The interior retouch looked good (neutral white balance, same scene); the roerei retouch was almost unchanged.
- All generations are in the Higgsfield account history if needed later.

## Earlier (see git log)
- Main site hetpannekoekenhuisje.nl in house style (Astro + Express).
- Homepage feedback round: own photos, bigger cards, mobile menu, no "hub", no recipe block, no status dot.
- Hiring pop-up and `/werken-bij/` job pages with JobPosting data. WordPress snippet for the current sites.
- Scheveningen and Noordwijk sites: home, menu, contact, 404, redirects, HorecaFront tracking with Consent Mode v2.
