# Handoff prompt

Paste the block below into a new session to continue.

---

You continue work on the websites of ’t Pannekoekenhuisje (pancake restaurants in Scheveningen and Noordwijk).
Repo: `thijnCEO/fullpkn`, branch `main`. Read `README.md`, `CHANGELOG.md` and this file first.

**What it is**
- One Astro 5 + Express codebase for 3 domains. The site is selected with `SITE=pannekoekenhuisje|scheveningen|noordwijk`.
  - hetpannekoekenhuisje.nl: editorial main site, no prices, blog, `/werken-bij/`.
  - hetpannekoekenhuisjescheveningen.nl and hetpannekoekenhuisjenoordwijk.nl: home, menu (with prices), contact, landing pages (`src/data/landingPages.ts`), `/en/ /de/ /fr/`, `/tips/<slug>/`.
- Blog posts are in `src/content/verhalen/`. Field `site` (main|scheveningen|noordwijk) decides the domain: main = `/verhalen/`, location = `/tips/`.
- Language: `src/i18n.ts` holds the UI strings. `server.mjs` redirects `/` by cookie `pkh_lang` or Accept-Language. Flags in the header set the cookie.
- Routes live in `src/routes/<site>/`. Shared views are in `src/views/`. Data is in `src/data/` (locations, locationPages, menu.json, vacature). Redirects are in `redirects/<site>.json`.
- Build and run: `SITE=<site> npx astro build` then `SITE=<site> PORT=4321 node server.mjs`.
- Tracking (HorecaFront GTM + Google Ads + GA4, Consent Mode v2) runs on the location sites only. Main-site GA4 id comes later from the owner.

**Owner preferences (important)**
- Keep the client's own house style, photos and assets. Optimize, do not redesign.
- Main site: editorial, no prices. Never call it "hub".
- No AI-looking photos. Fully generated food photos were rejected.
- If photo work resumes: use the real photos as the reference for dish, plate and place. Better angles and composition are OK. Real texture, matte, natural light.
- Short, direct answers in Dutch.

**Status**
- All 3 sites are LIVE on Hostinger Node.js: main since 2026-12-11, Scheveningen and Noordwijk since 2026-12-15 (env `SITE=<site>` on each). Git auto-deploy is on for all 3: a push to `main` rebuilds all 3 sites.
- Previews (claude.ai artifacts from the previous account; may need re-publishing):
  - main: https://claude.ai/artifact/3hQLg5zuUTfbW4iZFZKkqU
  - Scheveningen: https://claude.ai/artifact/1H7uos18zKT3XxqY4xTSXe
  - Noordwijk: https://claude.ai/artifact/J9EUNCg8pdHRSv6UggLsKW
  - The previews include the landing pages, languages, blog, EN/DE/FR menus and the mobile hero crop (2026-12-09). Auto-detect and the booking widget do not work in a static preview.
  - Rebuild a preview: `SITE=x npx astro build && node scripts/build-preview.mjs x`, then publish `dist/preview-x/`.
- Keep `CHANGELOG.md` up to date with every change.

**Open items**
1. Deploy to Hostinger: Node.js build on the EXISTING website (it replaces the WordPress files), via API `POST /api/hosting/v1/accounts/u311131844/websites/{domain}/nodejs/builds` with `source_type: git` (GitHub `thijnCEO/fullpkn`, branch `main`, installation_uuid `01a236fc-5f74-7133-adea-0deded14e5be`), `node_version 22`, `build_script build:{site}`, `entry_file server.mjs`. Make a manual account backup first (`POST …/accounts/u311131844/backups`, 1 per 24 h). **Main site is LIVE since 2026-12-11** (build `01a265da-fae1-7462-af35-005e94425b8d`, backup `7ea19965da9205f4ab9edd7a835c4ae5`). Scheveningen and Noordwijk LIVE since 2026-12-15 (builds `01a27b22-34d1-770a-b20f-b4df971cde95`, `01a27b2b-ffab-7293-af3c-028a629d4d27`, backup `ea72477b3b0e6096e646080a41257481`). Git auto-deploy is on for all 3: a push to `main` rebuilds all 3. If a site hangs after a deploy, restart the Node.js app once.
2. Photos (paused by the owner):
   - Need real food photos: poffertjes, savoury pancakes, breakfast. The blog and landing pages reuse the same few photos.
   - Many source photos are 600×400.
   - Original source photos from the old sites are in `../source/` of the previous workspace only, not in this repo.
3. Owner to confirm:
   - Noordwijk WhatsApp number.
   - Legal review of the privacy and cookie texts.
   - Is the Harry Potter Magic Menu still on the Scheveningen menu? (The theatermenu is gone.)
4. HorecaFront: Clarity loads without consent inside their GTM container. This is a GDPR issue for them to fix.
5. GTM is deferred (first interaction or 4 s). Visitors who bounce sooner are not counted in GA; conversions are not affected.
6. Paste `wordpress-snippet/vacature-popup.html` on the 3 current WordPress sites until the new sites are live.
7. Old SEO landing pages on the location sites are now 301s to the matching new landing page (or /menu/, /contact/).
8. After go-live: Search Console + Bing Webmaster Tools + sitemap for all 3 domains, run `npm run indexnow`, Google Business Profile links, check that the CDN respects `Vary: Accept-Language` and does not block AI crawlers.
9. Brand facts (since 1972, VEP, pancake count) live in `src/data/brand.ts`. Fix off-site NAP/hours on the VEP site (see CHANGELOG).
10. AI search: `/llms.txt` (+ `/llms-full.txt` on the location sites) is generated by `src/lib/llms.ts`.
11. Tests: `npm run check` (quality gate on dist), `node scripts/check-migration.mjs` (old WP URLs → 200), `node scripts/audit.mjs` + `scripts/audit-report.mjs` (before/after, see `reports/before-after.md`). After go-live: rerun the audit with `AFTER_*` = real domains and `--side after`.
12. Menu translations: `src/data/menuI18n.json` (keyed by the Dutch text of `menu.json`). Names that are already German/English/playful on the Dutch menu stay as they are. When the owner changes `menu.json`, add the new strings there (missing = Dutch fallback).
14. Main site goes live first. Its links to the location sites point to the current WordPress URLs (`src/lib/locLink.ts`, also applied to Markdown). Since 2026-12-15 the links go to the new paths by default (`LOCATIONS_LIVE=0` only after a rollback); the old URLs also keep working through the location redirects. The old sub-site `www.hetpannekoekenhuisje.nl/noordwijk/…` (38 URLs) is redirected in `redirects/pannekoekenhuisje.json` (+ `prefix` fallback). DNS: `www` must point to the same app, the server sends it to the apex.
15. GA4: HorecaFront properties are `tracking.ga4[0]` in `src/config/sites.json`; the old properties follow. Until the location sites are live, `wordpress-snippet/ga4-horecafront.html` must be pasted on the WordPress sites.
13. Cloud environment "fullpkn" allows the live domains + their third parties for the audit. PageSpeed API needs a key (429 without).
16. Hostinger facts (2026-12-19): all 3 sites + eetcafekeun.nl are Node apps in account u311131844; git auto-deploy on `main` rebuilds all 3 pannekoek sites. Passenger serves the repo's `public/` folder itself, before Node: never put per-site files in the root of `public/` (root icons, the round brand badge from `public/loc/`, are copied into each site at build, `astro.config.mjs` → `siteIcons`). hPanel redirects (API `…/websites/{domain}/redirects`) run before everything: the menu QR codes depend on them. Keepalive cron `WzuXqwllRZ`. `.htaccess` holds only the Passenger block (backup `.htaccess.wp-bak`). CDN is on for main, Noordwijk, eetcafekeun; off for Scheveningen.
