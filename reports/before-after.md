# Before/after: oude WordPress-sites vs nieuwe sites

Gemeten: 2026-12-09. Lighthouse 12, mobiel (Moto G Power, gesimuleerde 4G), mediaan van 3 runs per pagina.
"Before" = de huidige live sites. "After" = de nieuwe build (lokaal; nog niet live).

## Samenvatting

| Pagina | Perf | LCP | TBT | Gewicht | Requests | A11y | SEO |
|---|---|---|---|---|---|---|---|
| hetpannekoekenhuisje.nl · Home | 47 → **98** | 22,4 s → **2,3 s** | 521 ms → **0 ms** | 4,1 MB → **391 KB** | 126 → **16** | 91 → **100** | 100 → **100** |
| Scheveningen · Home | 31 → **99** | 14,8 s → **2,0 s** | 1955 ms → **0 ms** | 3,6 MB → **305 KB** | 112 → **18** | 77 → **100** | 100 → **100** |
| Scheveningen · Menu | 34 → **99** | 6,8 s → **1,9 s** | 1772 ms → **0 ms** | 2,2 MB → **157 KB** | 91 → **9** | 79 → **100** | 92 → **100** |
| Scheveningen · Contact | 32 → **99** | 6,6 s → **2,0 s** | 2898 ms → **0 ms** | 3,3 MB → **192 KB** | 112 → **21** | 84 → **100** | 92 → **100** |
| Scheveningen · Kinderen | 34 → **99** | 6,4 s → **2,0 s** | 2510 ms → **0 ms** | 3,0 MB → **214 KB** | 103 → **12** | 80 → **100** | 100 → **100** |
| Noordwijk · Home | 34 → **98** | 6,4 s → **2,4 s** | 2607 ms → **0 ms** | 3,4 MB → **328 KB** | 107 → **18** | 82 → **100** | 100 → **100** |
| Noordwijk · Menu | 34 → **99** | 6,5 s → **1,9 s** | 2179 ms → **0 ms** | 3,2 MB → **157 KB** | 104 → **9** | 83 → **100** | 92 → **100** |
| Noordwijk · Contact | 34 → **99** | 6,2 s → **2,0 s** | 2054 ms → **0 ms** | 2,9 MB → **192 KB** | 110 → **21** | 88 → **100** | 92 → **100** |
| **Gemiddeld** | 35 → **99** | 9,5 s → **2,1 s** | 2062 ms → **0 ms** | 3,2 MB → **242 KB** | 108 → **16** | 83 → **100** | 96 → **100** |

- LCP (hoofdbeeld zichtbaar): gemiddeld 9,5 s → 2,1 s (−78%).
- Paginagewicht: gemiddeld 3,2 MB → 242 KB (−93%).
- Google rekent LCP ≤ 2,5 s als "goed", > 4 s als "slecht".

## Snelheid per pagina

| Pagina | FCP | LCP | Speed Index | TBT | CLS | Third-party requests |
|---|---|---|---|---|---|---|
| hetpannekoekenhuisje.nl · Home | 4,0 s → 1,2 s | 22,4 s → 2,3 s | 7,1 s → 1,2 s | 521 ms → 0 ms | 0 → 0 | 12 → 0 |
| Scheveningen · Home | 6,2 s → 1,2 s | 14,8 s → 2,0 s | 7,1 s → 1,2 s | 1955 ms → 0 ms | 0 → 0 | 33 → 0 |
| Scheveningen · Menu | 6,6 s → 1,2 s | 6,8 s → 1,9 s | 6,6 s → 1,2 s | 1772 ms → 0 ms | 0 → 0 | 27 → 0 |
| Scheveningen · Contact | 6,2 s → 0,9 s | 6,6 s → 2,0 s | 6,8 s → 0,9 s | 2898 ms → 0 ms | 0 → 0 | 36 → 4 |
| Scheveningen · Kinderen | 6,1 s → 1,2 s | 6,4 s → 2,0 s | 6,1 s → 1,2 s | 2510 ms → 0 ms | 0 → 0 | 29 → 0 |
| Noordwijk · Home | 5,9 s → 1,2 s | 6,4 s → 2,4 s | 5,9 s → 1,2 s | 2607 ms → 0 ms | 0 → 0 | 32 → 0 |
| Noordwijk · Menu | 6,2 s → 1,2 s | 6,5 s → 1,9 s | 6,2 s → 1,2 s | 2179 ms → 0 ms | 0 → 0 | 39 → 0 |
| Noordwijk · Contact | 6,2 s → 1,2 s | 6,2 s → 2,0 s | 6,2 s → 1,2 s | 2054 ms → 0 ms | 0 → 0 | 34 → 4 |

## On-page SEO

| Pagina | Title (tekens) | Meta description | H1 | Woorden | Structured data | hreflang | Afb. zonder alt |
|---|---|---|---|---|---|---|---|
| hetpannekoekenhuisje.nl · Home | 21 → 60 | 162 → 156 | 0 → 1 | 97 → 1074 | BreadcrumbList, Organization → **FAQPage, Organization, Restaurant** | 0 → 0 | 0 → 0 |
| Scheveningen · Home | 72 → 56 | 140 → 154 | 2 → 1 | 518 → 773 | BreadcrumbList, Organization → **FAQPage, Organization, Restaurant** | 0 → 13 | 0 → 0 |
| Scheveningen · Menu | 41 → 45 | geen → 144 | 1 → 1 | 1583 → 1594 | BreadcrumbList, Organization → **Menu** | 0 → 13 | 0 → 0 |
| Scheveningen · Contact | 44 → 57 | geen → 138 | 1 → 1 | 135 → 283 | Article, BreadcrumbList, Organization → **Organization, Restaurant** | 0 → 8 | 0 → 0 |
| Scheveningen · Kinderen | 79 → 56 | 139 → 153 | 1 → 1 | 452 → 551 | BreadcrumbList, Organization → **BreadcrumbList, FAQPage** | 0 → 8 | 0 → 0 |
| Noordwijk · Home | 57 → 53 | 143 → 151 | 2 → 1 | 489 → 758 | BreadcrumbList → **FAQPage, Organization, Restaurant** | 0 → 13 | 0 → 0 |
| Noordwijk · Menu | 38 → 42 | geen → 141 | 1 → 1 | 1593 → 1600 | BreadcrumbList → **Menu** | 0 → 13 | 0 → 0 |
| Noordwijk · Contact | 41 → 54 | geen → 159 | 1 → 1 | 141 → 291 | BreadcrumbList → **Organization, Restaurant** | 0 → 8 | 0 → 0 |

Titles:

- hetpannekoekenhuisje.nl · Home: "Het Pannekoekenhuisje" → "Pannenkoeken in Scheveningen & Noordwijk | Pannekoekenhuisje"
- Scheveningen · Home: "Pannenkoekenrestaurant Scheveningen - Het Pannekoekenhuisje Scheveningen" → "Pannenkoeken eten in Scheveningen | ’t Pannekoekenhuisje"
- Scheveningen · Menu: "Menu - Het Pannekoekenhuisje Scheveningen" → "Menukaart Scheveningen | ’t Pannekoekenhuisje"
- Scheveningen · Contact: "Contact - Het Pannekoekenhuisje Scheveningen" → "Contact en reserveren | ’t Pannekoekenhuisje Scheveningen"
- Scheveningen · Kinderen: "Kindvriendelijk restaurant in Scheveningen - Het Pannekoekenhuisje Scheveningen" → "Kindvriendelijk restaurant Scheveningen | Kinderfeestjes"
- Noordwijk · Home: "Geniet bij het beste pannenkoekenrestaurant van Noordwijk" → "Pannenkoeken eten in Noordwijk | ’t Pannekoekenhuisje"
- Noordwijk · Menu: "Menu - Het Pannekoekenhuisje Noordwijk" → "Menukaart Noordwijk | ’t Pannekoekenhuisje"
- Noordwijk · Contact: "Contact - Het Pannekoekenhuisje Noordwijk" → "Contact en reserveren | ’t Pannekoekenhuisje Noordwijk"

## Toegankelijkheid: gefaalde checks

- hetpannekoekenhuisje.nl · Home: before meta-viewport → after geen
- Scheveningen · Home: before aria-allowed-attr, aria-hidden-focus, heading-order, link-in-text-block, link-name, skip-link → after geen
- Scheveningen · Menu: before aria-allowed-attr, aria-hidden-focus, color-contrast, heading-order, link-in-text-block, skip-link → after geen
- Scheveningen · Contact: before aria-allowed-attr, aria-hidden-focus, heading-order, link-in-text-block, skip-link → after geen
- Scheveningen · Kinderen: before aria-allowed-attr, aria-hidden-focus, heading-order, link-in-text-block, link-name, skip-link → after geen
- Noordwijk · Home: before aria-allowed-attr, aria-hidden-focus, heading-order, link-name, skip-link → after geen
- Noordwijk · Menu: before aria-allowed-attr, aria-hidden-focus, color-contrast, heading-order, skip-link → after geen
- Noordwijk · Contact: before aria-allowed-attr, aria-hidden-focus, heading-order, skip-link → after geen

## Techniek per domein

| Domein | TTFB (mediaan 5×) | Compressie | robots.txt | Sitemap | llms.txt | 404-status | HSTS |
|---|---|---|---|---|---|---|---|
| hetpannekoekenhuisje.nl | 536 ms → 3 ms* | br → br | 200 → 200 | 200 → 200 | 404 → 200 | 404 → 404 | nee → ja |
| Scheveningen | 440 ms → 3 ms* | br → br | 200 → 200 | 200 → 200 | 404 → 200 | 404 → 404 | nee → ja |
| Noordwijk | 359 ms → 3 ms* | br → br | 200 → 200 | 200 → 200 | 404 → 200 | 404 → 404 | nee → ja |

\* TTFB "after" is lokaal gemeten en zegt nog niks over Hostinger. Na go-live opnieuw meten.

## Migratie: oude URLs

Elke URL uit de oude WordPress-sitemaps is getest tegen de nieuwe site (redirects gevolgd).

| Domein | OK (eindigt op 200) | Niet OK |
|---|---|---|
| hetpannekoekenhuisje.nl | 1/1 | – |
| hetpannekoekenhuisjescheveningen.nl | 27/28 | `/elementor-313/` → 410 |
| hetpannekoekenhuisjenoordwijk.nl | 26/26 | – |

410 = bewust "weg" (oude Elementor-testpagina).

## Kanttekeningen

- De proxy van de testomgeving blokkeerde trackingbeacons van de oude sites (Clarity, DoubleClick). Echte bezoekers laden die wel. De "before"-cijfers zijn dus eerder te gunstig dan te streng.
- "After" draait lokaal. Na de deploy: `AFTER_MAIN=https://hetpannekoekenhuisje.nl … node scripts/audit.mjs --side after` en dit rapport opnieuw maken.
- Lab-data (Lighthouse) ≠ velddata (Chrome-gebruikers). Velddata komt ±28 dagen na go-live in Search Console (Core Web Vitals).
