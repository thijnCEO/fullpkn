// Hiring call (from the owners' Instagram post "Wij zoeken jou!"). One source for the pop-up,
// the homepage block, /werken-bij/ and the job pages (with Google Jobs data).
// Set `active: false` to switch everything off on all sites.
const email = 'info@hetpannekoekenhuisje.nl';
const mailto = (subject: string) => `mailto:${email}?subject=${encodeURIComponent(subject)}`;

export interface Functie {
  slug: string;
  titel: string;          // shown on the site
  jobTitle: string;       // for Google Jobs
  kort: string;           // one line on the overview
  types: ('FULL_TIME' | 'PART_TIME')[];
  typeLabel: string;
  taken: string[];
  jij: string[];
}

export const functies: Functie[] = [
  {
    slug: 'bediening',
    titel: 'Bediening',
    jobTitle: 'Medewerker bediening',
    kort: 'Gasten ontvangen, bestellingen opnemen en uitserveren, binnen en op het terras.',
    types: ['PART_TIME', 'FULL_TIME'],
    typeLabel: 'Parttime, fulltime of bijbaan',
    taken: [
      'Gasten ontvangen en een plek geven, binnen en op het terras',
      'Bestellingen opnemen en uitserveren',
      'Afrekenen en tafels klaarmaken voor de volgende gasten',
      'Helpen bij het ontbijtbuffet',
    ],
    jij: ['Je bent gastvrij en houdt van mensen om je heen', 'Je blijft rustig als het druk is', 'Je werkt graag in een team'],
  },
  {
    slug: 'keuken',
    titel: 'Keuken',
    jobTitle: 'Medewerker keuken / pannenkoekenbakker',
    kort: 'Pannenkoeken bakken, ontbijt en lunch klaarmaken en de keuken op orde houden.',
    types: ['PART_TIME', 'FULL_TIME'],
    typeLabel: 'Parttime, fulltime of bijbaan',
    taken: [
      'Pannenkoeken bakken, zoet en hartig',
      'Ontbijt en lunch klaarmaken',
      'Voorbereiden: beslag, groenten, toppings',
      'De keuken schoon en op orde houden',
    ],
    jij: ['Je werkt netjes en vlot', 'Je kunt tegen de drukte van een volle zaal', 'Ervaring is fijn, maar we leren het je ook'],
  },
  {
    slug: 'afwas',
    titel: 'Afwas',
    jobTitle: 'Afwasser (bijbaan)',
    kort: 'De afwas en de keuken bijhouden en helpen waar het nodig is. Ideaal als bijbaan.',
    types: ['PART_TIME'],
    typeLabel: 'Bijbaan of parttime',
    taken: ['De afwas doen en de keuken bijhouden', 'Helpen bij het voorbereiden', 'Bijspringen waar het druk is'],
    jij: ['Je bent betrouwbaar en op tijd', 'Je pakt aan', 'Ervaring is niet nodig'],
  },
];

export const vacature = {
  active: true,
  email,
  mailto: mailto('Sollicitatie ’t Pannekoekenhuisje'),
  mailtoFor: (f: Functie) => mailto(`Sollicitatie ${f.titel.toLowerCase()} ’t Pannekoekenhuisje`),
  instagram: 'https://www.instagram.com/pannekoekenhuisje/',
  // Date the jobs went online, for Google Jobs. Update when the call is renewed.
  datePosted: '2026-11-29',
  validThrough: '2027-05-31',
};
