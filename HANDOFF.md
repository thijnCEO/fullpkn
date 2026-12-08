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
- Tracking (HorecaFront GTM + Google Ads, Consent Mode v2) runs on the location sites only.

**Owner preferences (important)**
- Keep the client's own house style, photos and assets. Optimize, do not redesign.
- Main site: editorial, no prices. Never call it "hub".
- No AI-looking photos. Fully generated food photos were rejected.
- If photo work resumes: use the real photos as the reference for dish, plate and place. Better angles and composition are OK. Real texture, matte, natural light.
- Short, direct answers in Dutch.

**Status**
- Code is done and pushed. Not deployed yet.
- Previews (claude.ai artifacts from the previous account; may need re-publishing):
  - main: https://claude.ai/artifact/9N61KyBDsX6uYocGMthgm3
  - Scheveningen: https://claude.ai/artifact/H6EcPHRj8R9QhCmhBriLRG
  - Noordwijk: https://claude.ai/artifact/8x4vfBqmMfTM7p5A6usuzJ
  - The previews include the landing pages, languages and new blog (main v8, Scheveningen v5, Noordwijk v5). Auto-detect does not work in a static preview.
- Keep `CHANGELOG.md` up to date with every change.

**Open items**
1. Deploy to Hostinger: 3 Node.js apps, env `SITE=…`, build `npm ci && npm run build`, start `npm start`. The Hostinger connector needs authorization.
2. Photos (paused by the owner):
   - Need real food photos: poffertjes, savoury pancakes, breakfast. The blog and landing pages reuse the same few photos.
   - Many source photos are 600×400.
   - Original source photos from the old sites are in `../source/` of the previous workspace only, not in this repo.
3. Owner to confirm:
   - Opening hours (Sunday 08:30 breakfast?).
   - Noordwijk WhatsApp number.
   - Legal review of the privacy and cookie texts.
   - Theatermenu (Harry Potter Magic Menu), arrangements from 15 persons, Vrodex French support.
4. HorecaFront: Clarity loads without consent inside their GTM container. This is a GDPR issue for them to fix.
5. GTM is deferred (first interaction or 4 s). Visitors who bounce sooner are not counted in GA; conversions are not affected.
6. Paste `wordpress-snippet/vacature-popup.html` on the 3 current WordPress sites until the new sites are live.
7. Old SEO landing pages on the location sites are now 301s to the matching new landing page (or /menu/, /contact/).
8. After go-live: Search Console + sitemap for all 3 domains, Google Business Profile links, check that the CDN respects `Vary: Accept-Language`.
