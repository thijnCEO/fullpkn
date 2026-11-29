# ’t Pannekoekenhuisje websites

One codebase for three domains:

| SITE | Domain | Status |
|---|---|---|
| `pannekoekenhuisje` | hetpannekoekenhuisje.nl | built |
| `scheveningen` | hetpannekoekenhuisjescheveningen.nl | built |
| `noordwijk` | hetpannekoekenhuisjenoordwijk.nl | built |

Stack: Astro 5 (static pages) + Express (`server.mjs`) for Hostinger Node.js hosting.
The server handles 301 redirects from old WordPress URLs, www → apex, trailing slashes,
caching and security headers.

## Local

```bash
npm install
SITE=pannekoekenhuisje npm run build
SITE=pannekoekenhuisje PORT=4321 npm start
```

## Hostinger (Node.js app), per domain

1. Create a Node.js app for the domain and connect this repository.
2. Node version: 20 or higher.
3. Environment variable: `SITE=pannekoekenhuisje` (or `scheveningen` / `noordwijk`).
4. Build command: `npm ci && npm run build`
5. Start command: `npm start` (runs `server.mjs`, listens on `PORT`).

## Where things live

- House style: `src/styles/global.css` (red #A81C34, Cosmopolitan Script, Roboto Slab, gingham, double frames).
- Brand assets: `src/assets/brand/`, fonts in `public/fonts/`.
- Locations (address, phone, hours, Vrodex token, socials): `src/data/locations.ts`. One source for everything.
- Domains and Google tags: `src/config/sites.json`.
- Blog articles and legal pages: `src/content/`.
- Old URL redirects: `redirects/<site>.json` (`"410": [...]` for removed pages).
- Pages per site: `src/routes/<site>/` (mapped like `src/pages`).

## Booking

"Reserveren" buttons load the Vrodex widget only after a click (`src/components/BookingDialog.astro`).

## Tracking (location sites only)

`src/components/Tracking.astro`: GTM + Google Ads conversions from HorecaFront, with:
- Consent Mode v2 (default denied) + cookie banner.
- `transaction_id` read from `booking_reference` (Vrodex's real field name).
- Menu conversion only on links to `/menu/`.

## Open items for the owner

- Confirm opening hours (site says 10:00–20:00 daily; FAQ mentions Sunday breakfast buffet from 08:30).
- Correct WhatsApp number for Noordwijk (current site points to the Scheveningen number). Hidden until confirmed.
- Logo as vector (SVG) and original high-res photos (current site photos are 600×400).
- Privacy/cookie texts were corrected (Vrodex instead of Tebi, analytics with consent): legal review.

## Hiring pop-up ("Wij zoeken jou!")

- New sites: `src/components/Vacature.astro`, switched by `src/data/vacature.ts` (`active`). Also `/werken-bij/` and a block on the homepage.
- Current WordPress sites: paste `wordpress-snippet/vacature-popup.html` into WPCode (HTML snippet, Site Wide Footer) or Elementor Custom Code (body end) on all 3 sites.
