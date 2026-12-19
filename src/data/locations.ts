// Single source of truth for name, address, phone, hours and booking per location.
// Everything that shows this data (cards, footer, JSON-LD, FAQ, open-status) reads it from here.

export type Hours = { days: string; opens: string; closes: string; kitchenCloses?: string };

export interface Location {
  key: 'scheveningen' | 'noordwijk';
  name: string;
  shortName: string;
  url: string;
  street: string;
  postalCode: string;
  /** What guests see. */
  placeLabel: string;
  /** What schema.org / Google gets (municipality). */
  locality: string;
  geo: { lat: number; lng: number };
  phone: { display: string; e164: string };
  /** E.164 digits without +. null = do not show WhatsApp. */
  whatsapp: string | null;
  email: string;
  mapsUrl: string;
  vrodexToken: string;
  /** Daily schedule, Mon–Sun. Source: contact block + FAQ on current sites. */
  hours: Hours[];
  social: { instagram?: string; facebook?: string; tripadvisor?: string };
  /** Facts stated on the current site of this location. */
  facts: string[];
  tagline: string;
}

const DAILY: Hours[] = [
  { days: 'Mo,Tu,We,Th,Fr,Sa,Su', opens: '10:00', closes: '20:00', kitchenCloses: '19:30' },
];

export const locations: Record<Location['key'], Location> = {
  scheveningen: {
    key: 'scheveningen',
    name: '’t Pannekoekenhuisje Scheveningen',
    shortName: 'Scheveningen',
    url: 'https://hetpannekoekenhuisjescheveningen.nl',
    street: 'Strandweg 17-17A',
    postalCode: '2586 JK',
    placeLabel: 'Scheveningen',
    locality: 'Den Haag',
    geo: { lat: 52.1131896, lng: 4.280789 },
    phone: { display: '070 354 78 74', e164: '+31703547874' },
    whatsapp: '31703547874',
    email: 'scheveningen@hetpannekoekenhuisje.nl',
    mapsUrl: 'https://maps.app.goo.gl/8QkjNBk1Ky8vm5qk8',
    vrodexToken: '20149b850e240eb560bc05d149880666',
    hours: DAILY,
    social: {
      instagram: 'https://www.instagram.com/pannekoekenhuisje/',
      facebook: 'https://www.facebook.com/pannekoekenhuisjescheveningen/',
      tripadvisor: 'https://www.tripadvisor.nl/Restaurant_Review-g188633-d749386-Reviews-T_Pannekoekenhuisje_Scheveningen-The_Hague_South_Holland_Province.html',
    },
    facts: [
      'Op de boulevard, onder het Kurhaus',
      'Rolstoeltoegankelijk, geen trappen of opstapjes',
      'Speelhoek voor kinderen',
      'Circustheater en Pathé op loopafstand',
    ],
    tagline: 'Op de boulevard, onder het Kurhaus. Terras met zicht op zee.',
  },
  noordwijk: {
    key: 'noordwijk',
    name: '’t Pannekoekenhuisje Noordwijk',
    shortName: 'Noordwijk',
    url: 'https://hetpannekoekenhuisjenoordwijk.nl',
    street: 'Koningin Wilhelmina Boulevard 15A/B',
    postalCode: '2202 GT',
    placeLabel: 'Noordwijk aan Zee',
    locality: 'Noordwijk',
    geo: { lat: 52.2461654, lng: 4.4315884 },
    phone: { display: '071 361 68 50', e164: '+31713616850' },
    // The current site sends Noordwijk WhatsApp to the Scheveningen number (bug).
    // Hidden until the owner confirms the right WhatsApp number for Noordwijk.
    whatsapp: null,
    email: 'noordwijk@hetpannekoekenhuisje.nl',
    mapsUrl: 'https://maps.app.goo.gl/YLWhArxa6VKKBxeV6',
    vrodexToken: 'e95facd33b48b499f574504fcf6da207',
    hours: DAILY,
    social: {
      instagram: 'https://www.instagram.com/pannekoekenhuisjenoordwijk/',
      facebook: 'https://www.facebook.com/pannekoekenhuisjenoordwijk/',
      tripadvisor: 'https://www.tripadvisor.com/Restaurant_Review-g227899-d2342732-Reviews-T_Pannekoekenhuisje_Noordwijk-Noordwijk_South_Holland_Province.html',
    },
    facts: [
      'Aan de boulevard, terras met zicht op duinen en zee',
      'Ontbijt tot 12:00 uur',
      'Kinderhoek, kleurplaten en een cadeautje bij elk kindermenu',
      'Parkeren voor de deur en in de parkeergarage',
    ],
    tagline: 'Aan de boulevard van Noordwijk aan Zee. Terras met zicht op de duinen.',
  },
};

export const allLocations = [locations.scheveningen, locations.noordwijk];

const DAY_MAP: Record<string, string> = {
  Mo: 'Monday', Tu: 'Tuesday', We: 'Wednesday', Th: 'Thursday', Fr: 'Friday', Sa: 'Saturday', Su: 'Sunday',
};

export function hoursLabel(l: Location): string {
  const h = l.hours[0];
  const all = h.days.split(',').length === 7;
  return `${all ? 'Elke dag' : h.days} ${h.opens}–${h.closes}`;
}

// Shown on the sites; used for schema.org amenityFeature.
const AMENITIES: Record<Location['key'], string[]> = {
  scheveningen: ['Terras met zeezicht', 'Overdekt en verwarmd terras', 'Speelhoek voor kinderen', 'Kindermenu', 'Honden welkom', 'Rolstoelvriendelijk', 'Glutenvrije en veganistische opties'],
  noordwijk: ['Terras met zicht op duinen en zee', 'Kinderhoek', 'Kindermenu', 'Honden welkom', 'Rolstoelvriendelijk', 'Parkeren voor de deur', 'Glutenvrije en veganistische opties'],
};

export function restaurantJsonLd(l: Location, image?: string) {
  return {
    '@type': 'Restaurant',
    '@id': `${l.url}/#restaurant`,
    name: l.name,
    url: `${l.url}/`,
    ...(image ? { image } : {}),
    logo: `${l.url}/loc/logo.jpg`,
    telephone: l.phone.e164,
    email: l.email,
    servesCuisine: ['Nederlands', 'Pannenkoeken', 'Poffertjes'],
    priceRange: '€€',
    acceptsReservations: true,
    menu: `${l.url}/menu/`,
    hasMenu: { '@id': `${l.url}/menu/#menu` },
    description: l.tagline,
    currenciesAccepted: 'EUR',
    amenityFeature: AMENITIES[l.key].map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
    potentialAction: { '@type': 'ReserveAction', target: { '@type': 'EntryPoint', urlTemplate: `${l.url}/contact/`, inLanguage: 'nl-NL' }, result: { '@type': 'FoodEstablishmentReservation', name: 'Tafel reserveren' } },
    hasMap: l.mapsUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: l.street,
      postalCode: l.postalCode.replace(' ', ''),
      addressLocality: l.locality,
      addressRegion: 'Zuid-Holland',
      addressCountry: 'NL',
    },
    geo: { '@type': 'GeoCoordinates', latitude: l.geo.lat, longitude: l.geo.lng },
    openingHoursSpecification: l.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.split(',').map((d) => `https://schema.org/${DAY_MAP[d]}`),
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: Object.values(l.social).filter(Boolean),
    parentOrganization: { '@id': 'https://hetpannekoekenhuisje.nl/#org' },
    memberOf: { '@type': 'Organization', name: 'Vereniging van Erkende Pannenkoekenrestaurants', url: 'https://www.pannenkoekenrestaurants.nl/' },
    slogan: 'Pannenkoeken aan zee, sinds 1972',
  };
}
