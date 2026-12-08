# Changelog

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
