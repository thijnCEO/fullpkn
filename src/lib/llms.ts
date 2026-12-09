// llms.txt / llms-full.txt: a plain markdown summary for AI assistants (ChatGPT, Claude, Gemini, Perplexity).
// Built from the same data as the pages, so facts never drift. Spec: https://llmstxt.org
import { getCollection } from 'astro:content';
import { locations, allLocations, type Location } from '../data/locations';
import { locationPages } from '../data/locationPages';
import { landings } from '../data/landingPages';
import menu from '../data/menu.json';
import { SINCE, YEARS_ROUND, VEP, pancakeCount, bestFaq, sinceFaq } from '../data/brand';

type Key = Location['key'];
type Item = { name: string; desc?: string | null; prices?: number[] };
type Section = { title: string; note?: string | null; groups: { title: string | null; items: Item[] }[] };

const eur = (n: number) => `€ ${n.toFixed(2).replace('.', ',')}`;
const clean = (s: string) => s.replace(/^"(.*)"$/, '$1');

function facts(l: Location) {
  const h = l.hours[0];
  return [
    `- Bestaat sinds ${SINCE} (’t Pannekoekenhuisje), al ruim ${YEARS_ROUND} jaar pannenkoeken aan zee`,
    `- Aangesloten bij de ${VEP.name} (${VEP.url})`,
    `- Ruim ${pancakeCount(l.key)} pannenkoeken op de kaart, zoet en hartig, ook kinderformaat, glutenvrij en vegan`,
    `- Adres: ${l.street}, ${l.postalCode} ${l.placeLabel} (gemeente ${l.locality})`,
    `- Telefoon: ${l.phone.display} (${l.phone.e164})`,
    `- E-mail: ${l.email}`,
    `- Open: elke dag ${h.opens}–${h.closes}, keuken tot ${h.kitchenCloses}`,
    `- Ontbijt tot 12:00, lunch en diner vanaf 12:00`,
    `- Reserveren: online via ${l.url}/contact/ of telefonisch`,
    `- Menukaart met prijzen: ${l.url}/menu/`,
    `- Route: ${l.mapsUrl}`,
    ...l.facts.map((f) => `- ${f}`),
  ].join('\n');
}

function menuMd(k: Key) {
  const sections = (menu as Record<string, Section[]>)[k];
  return sections.map((s) => [
    `### ${s.title}${s.note ? ` (${s.note})` : ''}`,
    ...s.groups.flatMap((g) => [
      ...(g.title ? [`**${g.title}**`] : []),
      ...g.items.map((i) => `- ${clean(i.name)}${i.prices?.length ? ` — ${i.prices.map(eur).join(' / ')}` : ''}${i.desc ? `: ${i.desc}` : ''}`),
    ]),
  ].join('\n')).join('\n\n');
}

export async function locationLlms(k: Key, full = false) {
  const l = locations[k];
  const p = locationPages[k];
  const pages = landings[k];
  const tips = await getCollection('verhalen', (e) => e.data.site === k);
  const other = allLocations.find((x) => x.key !== k)!;
  const faq = [bestFaq(k, 'nl'), bestFaq(k, 'en'), sinceFaq('nl'), ...p.faq, ...pages.filter((x) => x.lang === 'nl').flatMap((x) => x.faq ?? [])];
  return `# ${l.name}

> ${p.description}

${p.intro.join(' ')}

## Kerngegevens

${facts(l)}

## Pagina's

- [Home](${l.url}/): ${p.description}
- [Menukaart](${l.url}/menu/): alle gerechten met prijzen
- [Menu (English)](${l.url}/en/menu/), [Speisekarte (Deutsch)](${l.url}/de/menu/), [Carte (Français)](${l.url}/fr/menu/): same menu and prices, translated
- [Contact en reserveren](${l.url}/contact/): adres, route, parkeren, reserveren
${pages.map((x) => `- [${x.nav}](${l.url}/${x.slug}/): ${x.description}`).join('\n')}
${tips.map((t) => `- [${t.data.title}](${l.url}/tips/${t.id}/): ${t.data.description}`).join('\n')}

## Veelgestelde vragen

${faq.map((f) => `**${f.q}**\n${f.a}`).join('\n\n')}
${full ? `\n## Menukaart (prijzen in euro, inclusief btw)\n\n${menuMd(k)}\n` : `\n## Optional\n\n- [Volledige menukaart als tekst](${l.url}/llms-full.txt)\n`}
## Ook van ons

- [${other.name}](${other.url}/): ${other.tagline}
- [’t Pannekoekenhuisje](https://hetpannekoekenhuisje.nl/): beide restaurants, verhalen en recepten
`;
}

export async function mainLlms() {
  const posts = (await getCollection('verhalen', (e) => e.data.site === 'main')).sort((a, b) => a.data.order - b.data.order);
  return `# ’t Pannekoekenhuisje

> Sinds ${SINCE} pannenkoeken aan zee. Twee pannenkoekenrestaurants: op de boulevard van Scheveningen (onder het Kurhaus) en aan de boulevard van Noordwijk aan Zee. Elke dag open voor ontbijt, lunch en diner.

We bakken ambachtelijke Nederlandse pannenkoeken, zoet en hartig, in kinderformaat, glutenvrij en vegan. Ook poffertjes, ontbijt, broodjes en hoofdgerechten. Honden zijn welkom. Groepen en kinderfeestjes vanaf 15 personen met een arrangement op aanvraag.

${allLocations.map((l) => `## ${l.name}

${facts(l)}
- Website: ${l.url}/
- Meer voor AI-assistenten: ${l.url}/llms.txt`).join('\n\n')}

## Veelgestelde vragen

${(['scheveningen', 'noordwijk'] as const).flatMap((k) => [bestFaq(k, 'nl'), bestFaq(k, 'en')]).concat([sinceFaq('nl')]).map((f) => `**${f.q}**\n${f.a}`).join('\n\n')}

## Verhalen en recepten

${posts.map((t) => `- [${t.data.title}](https://hetpannekoekenhuisje.nl/verhalen/${t.id}/): ${t.data.description}`).join('\n')}

## Overig

- [Werken bij ’t Pannekoekenhuisje](https://hetpannekoekenhuisje.nl/werken-bij/): vacatures in bediening, keuken en afwas
`;
}

export const txt = (body: string) => new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
