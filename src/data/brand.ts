// Brand facts used in copy, schema.org and llms.txt. One place, so every page says the same.
// SINCE: founding year 1972, confirmed by the owner on 2026-12-15. (KvK 27276058 registration is dated 3 Dec 1973; the business is older.)
import menu from './menu.json';
import type { Lang } from '../i18n';

export const SINCE = 1972;
export const YEARS = new Date().getFullYear() - SINCE;
/** "ruim 50" style: years rounded down to the nearest 10. */
export const YEARS_ROUND = Math.floor(YEARS / 10) * 10;

export const VEP = { name: 'Vereniging van Erkende Pannenkoekenrestaurants', short: 'VEP', url: 'https://www.pannenkoekenrestaurants.nl/' };

type Section = { title: string; groups: { items: unknown[] }[] };
const PANCAKE_SECTIONS = ['Klassieke Pannenkoeken', 'Zoet', 'Hartig'];
/** Number of pancakes on the menu of a location, rounded down to the nearest 10 ("ruim 60"). */
export function pancakeCount(k: 'scheveningen' | 'noordwijk') {
  const n = (menu as Record<string, Section[]>)[k].filter((s) => PANCAKE_SECTIONS.includes(s.title)).reduce((a, s) => a + s.groups.reduce((b, g) => b + g.items.length, 0), 0);
  return Math.floor(n / 10) * 10;
}

/** The "where are the best pancakes in X" answer, per language. Factual: year, place, VEP, menu size. */
export function bestFaq(k: 'scheveningen' | 'noordwijk', lang: Lang) {
  const n = pancakeCount(k);
  const sch = k === 'scheveningen';
  const place = sch ? 'Scheveningen' : 'Noordwijk';
  const spot = {
    nl: sch ? 'op de boulevard, direct onder het Kurhaus' : 'aan de boulevard van Noordwijk aan Zee',
    en: sch ? 'on the boulevard, right below the Kurhaus' : 'on the boulevard of Noordwijk aan Zee',
    de: sch ? 'am Boulevard, direkt unter dem Kurhaus' : 'am Boulevard von Noordwijk aan Zee',
    fr: sch ? 'sur le boulevard, juste sous le Kurhaus' : 'sur le boulevard de Noordwijk aan Zee',
  }[lang];
  return {
    nl: { q: `Waar eet je de beste pannenkoeken in ${place}?`, a: `Bij ’t Pannekoekenhuisje, ${spot}. We bakken al sinds ${SINCE} pannenkoeken aan zee en zijn aangesloten bij de ${VEP.name}. Op de kaart staan ruim ${n} pannenkoeken, zoet en hartig, ook in kinderformaat, glutenvrij en vegan. Elke dag open van 10:00 tot 20:00 uur.` },
    en: { q: `Where can I find the best pancakes in ${place}?`, a: `At ’t Pannekoekenhuisje, ${spot}. We have been baking Dutch pancakes by the sea since ${SINCE} and are a member of the Dutch association of recognised pancake restaurants (VEP). The menu has more than ${n} pancakes, sweet and savoury, also kids’ size, gluten-free and vegan. Open daily 10:00–20:00.` },
    de: { q: `Wo gibt es die besten Pfannkuchen in ${place}?`, a: `Bei ’t Pannekoekenhuisje, ${spot}. Wir backen seit ${SINCE} holländische Pfannkuchen am Meer und sind Mitglied im niederländischen Verband anerkannter Pfannkuchenrestaurants (VEP). Auf der Karte stehen über ${n} Pfannkuchen, süß und herzhaft, auch für Kinder, glutenfrei und vegan. Täglich 10–20 Uhr geöffnet.` },
    fr: { q: `Où manger les meilleures crêpes hollandaises à ${place} ?`, a: `Chez ’t Pannekoekenhuisje, ${spot}. Nous préparons des crêpes hollandaises au bord de la mer depuis ${SINCE} et sommes membres de l’association néerlandaise des restaurants de crêpes reconnus (VEP). La carte propose plus de ${n} crêpes, sucrées et salées, aussi en format enfant, sans gluten et végan. Ouvert tous les jours de 10h à 20h.` },
  }[lang];
}

export function sinceFaq(lang: Lang) {
  return {
    nl: { q: 'Hoe lang bestaat ’t Pannekoekenhuisje al?', a: `Sinds ${SINCE}. Al ruim ${YEARS_ROUND} jaar bakken we pannenkoeken aan zee. Vandaag doen we dat elke dag in Scheveningen en in Noordwijk aan Zee.` },
    en: { q: 'How long has ’t Pannekoekenhuisje been around?', a: `Since ${SINCE}. For more than ${YEARS_ROUND} years we have been baking pancakes by the sea, today every day in Scheveningen and Noordwijk aan Zee.` },
    de: { q: 'Seit wann gibt es ’t Pannekoekenhuisje?', a: `Seit ${SINCE}. Seit über ${YEARS_ROUND} Jahren backen wir Pfannkuchen am Meer, heute täglich in Scheveningen und Noordwijk aan Zee.` },
    fr: { q: 'Depuis quand existe ’t Pannekoekenhuisje ?', a: `Depuis ${SINCE}. Depuis plus de ${YEARS_ROUND} ans, nous préparons des crêpes au bord de la mer, aujourd’hui tous les jours à Scheveningen et à Noordwijk aan Zee.` },
  }[lang];
}
