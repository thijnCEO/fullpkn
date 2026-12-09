// Page content per location site. Facts come from the current location sites.
import type { ImageMetadata } from 'astro';
import gevel from '../assets/photos/scheveningen-gevel-koe.jpg';
import interieur from '../assets/photos/noordwijk-interieur.jpg';
import aardbeien from '../assets/photos/pannenkoek-aardbeien.jpg';
import terras from '../assets/photos/terras-zomer.jpg';
import stoelen from '../assets/photos/gingham-stoelen.jpg';
import gingham from '../assets/photos/interieur-gingham-breed.jpg';
import terrasNw from '../assets/photos/terras-gingham.jpg';
import bestek from '../assets/photos/bestek-zakje.jpg';

type Photo = { src: ImageMetadata; alt: string };
export interface LocationPage {
  title: string;
  description: string;
  h1: string;
  hero: Photo;
  intro: string[];
  highlights: { title: string; text: string; href?: string }[];
  photos: Photo[];
  faq: { q: string; a: string }[];
}

const common = {
  dieet: { q: 'Houden jullie rekening met allergieën en dieetwensen?', a: 'Ja. We bakken pannenkoeken zonder melk, zonder ei, glutenvrij en vegan. Meld je wensen bij het bestellen.' },
  hond: { q: 'Zijn honden welkom?', a: 'Ja, binnen en op het terras, zolang ze aangelijnd zijn. Er staat altijd een bak water klaar.' },
  open: { q: 'Hoe laat zijn jullie open?', a: 'Elke dag van 10:00 tot 20:00 uur. De keuken sluit om 19:30 uur. Ontbijt tot 12:00 uur, lunch en diner vanaf 12:00 uur.' },
};

export const locationPages: Record<'scheveningen' | 'noordwijk', LocationPage> = {
  scheveningen: {
    title: 'Pannenkoeken eten in Scheveningen | ’t Pannekoekenhuisje',
    description: 'Sinds 1973 pannenkoeken op de boulevard van Scheveningen, onder het Kurhaus. Elke dag open voor ontbijt, lunch en diner. Terras aan zee. Reserveer online.',
    h1: 'Pannenkoeken eten in Scheveningen',
    hero: { src: gevel, alt: 'Gevel van ’t Pannekoekenhuisje Scheveningen met het rode neonbord en de rood-wit gevlekte koe' },
    intro: [
      'Op de boulevard van Scheveningen in Den Haag, direct onder het Kurhaus, bakken we elke dag ambachtelijke pannenkoeken. Zoet of hartig, klassiek of verrassend, in kinderformaat en ook glutenvrij.',
      'Binnen zit je met uitzicht op zee, buiten op ons terras aan de boulevard. Het hele jaar, indien nodig overdekt en verwarmd.',
    ],
    highlights: [
      { title: 'Ontbijt', text: 'Tot 12:00 uur. Van een Engels ontbijt tot “The Hangover” pannenkoek.', href: '/ontbijt/' },
      { title: 'Lunch en diner', text: 'Vanaf 12:00 uur. Pannenkoeken, poffertjes, broodjes en hoofdgerechten.', href: '/menu/' },
      { title: 'Kinderen', text: 'Kindermenu, elke pannenkoek in kinderformaat en een speelhoek.', href: '/kinderen/' },
      { title: 'Theater en bioscoop', text: 'Eerst eten, dan naar het Circustheater of de film. Wij zorgen dat je op tijd bent.', href: '/theater-en-bioscoop/' },
      { title: 'Terras aan zee', text: 'Het hele jaar open, overdekt en verwarmd als het nodig is. Honden welkom.', href: '/terras/' },
      { title: 'Feesten en groepen', text: 'Kinderfeestjes, verjaardagen en uitjes. Arrangementen vanaf 15 personen.', href: '/groepen/' },
    ],
    photos: [
      { src: aardbeien, alt: 'Pannenkoek met verse aardbeien en poedersuiker' },
      { src: terras, alt: 'Terras op een zonnige dag met witte stoelen en bloemen' },
      { src: stoelen, alt: 'Rieten stoelen met rood-wit geruite kussens rond houten tafels' },
      { src: gingham, alt: 'Ruime eetzaal met houten tafels en geruite kussens' },
    ],
    faq: [
      { q: 'Waar zitten jullie?', a: 'Op Strandweg 17-17A, 2586 JK Scheveningen (Den Haag). Op de boulevard, direct onder het Kurhaus.' },
      common.open,
      { q: 'Moet ik reserveren?', a: 'Niet altijd, maar wel slim in het weekend, in de vakanties en op mooie dagen. Reserveer online of bel 070 354 78 74.' },
      common.dieet,
      common.hond,
      { q: 'Is het restaurant rolstoeltoegankelijk?', a: 'Ja. Ruime doorgangen, geen trappen of opstapjes en genoeg ruimte tussen de tafels. Het toilet is bereikbaar met een rolstoel, maar is geen aangepast invalidentoilet.' },
    ],
  },
  noordwijk: {
    title: 'Pannenkoeken eten in Noordwijk | ’t Pannekoekenhuisje',
    description: 'Pannenkoekenrestaurant aan de boulevard van Noordwijk aan Zee. Ontbijt, lunch en diner, terras met zicht op de duinen. Elke dag open. Reserveer online.',
    h1: 'Pannenkoeken eten in Noordwijk',
    hero: { src: interieur, alt: 'Interieur van ’t Pannekoekenhuisje Noordwijk met houten tafels, cognackleurige stoelen en grote ramen' },
    intro: [
      'Aan de boulevard van Noordwijk aan Zee, op een steenworp van het strand, bakken we elke dag ambachtelijke pannenkoeken. Zoet of hartig, in kinderformaat en ook glutenvrij.',
      'Ons terras kijkt uit op de duinen en is het hele jaar open, indien nodig overdekt en verwarmd. Parkeren kan voor de deur en in de parkeergarage.',
    ],
    highlights: [
      { title: 'Ontbijt', text: 'Tot 12:00 uur. Van roerei met toast tot “The Hangover” pannenkoek.', href: '/ontbijt/' },
      { title: 'Lunch en diner', text: 'Vanaf 12:00 uur. Pannenkoeken, poffertjes, broodjes en hoofdgerechten.', href: '/menu/' },
      { title: 'Kinderen', text: 'Kinderhoek, kleurplaten en een cadeautje bij elk kindermenu.', href: '/kinderen/' },
      { title: 'Terras', text: 'Met zicht op de duinen. Overdekt en verwarmd als het nodig is. Honden welkom.', href: '/terras/' },
      { title: 'Parkeren', text: 'Voor de deur en in de parkeergarage.' },
      { title: 'Feesten en groepen', text: 'Kinderfeestjes, verjaardagen en uitjes. Arrangementen vanaf 15 personen.', href: '/groepen/' },
    ],
    photos: [
      { src: bestek, alt: 'Bestek in een kraftpapieren zakje met het logo van ’t Pannekoekenhuisje op een houten tafel' },
      { src: aardbeien, alt: 'Pannenkoek met verse aardbeien en poedersuiker' },
      { src: terrasNw, alt: 'Terras met rieten stoelen en rood-wit geruite kussens' },
      { src: interieur, alt: 'Eetzaal met houten tafels, cognackleurige stoelen en grote ramen' },
    ],
    faq: [
      { q: 'Waar zitten jullie?', a: 'Op Koningin Wilhelmina Boulevard 15A/B, 2202 GT Noordwijk aan Zee. Aan de boulevard, vlak bij het strand.' },
      common.open,
      { q: 'Moet ik reserveren?', a: 'Niet altijd, maar wel slim in het weekend, in de vakanties en op mooie dagen. Reserveer online of bel 071 361 68 50.' },
      common.dieet,
      common.hond,
      { q: 'Kan ik parkeren?', a: 'Ja, voor de deur en in de parkeergarage.' },
    ],
  },
};
