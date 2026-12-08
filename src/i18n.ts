// UI strings for the location sites. Dutch is the default; /en/, /de/ and /fr/ are landing pages
// for tourists. server.mjs sends first-time visitors of "/" to their browser language (see langRedirect).
export type Lang = 'nl' | 'en' | 'de' | 'fr';
export const LANGS: Lang[] = ['nl', 'en', 'de', 'fr'];
export const langPath = (l: Lang) => (l === 'nl' ? '/' : `/${l}/`);
export const langName: Record<Lang, string> = { nl: 'Nederlands', en: 'English', de: 'Deutsch', fr: 'Français' };

export const t = {
  nl: {
    menu: 'Menukaart', contact: 'Contact', book: 'Reserveren', home: '’t Pannekoekenhuisje, naar de homepage', nav: 'Hoofdmenu', language: 'Taal',
    about: 'Over ons',
    aboutText: '’t Pannekoekenhuisje is sinds jaar en dag een begrip in Scheveningen en Noordwijk. Het hele jaar is het heerlijk vertoeven op ons terras (indien nodig overdekt en verwarmd) met uitzicht op de boulevard. Iedereen is bij ’t Pannekoekenhuisje meer dan welkom, voor ontbijt, lunch en diner.',
    openUntil: 'Nu open tot', kitchenUntil: 'keuken tot', closedToday: 'Gesloten, opent vandaag om', closedTomorrow: 'Gesloten, opent morgen om', daily: 'Elke dag',
    consent: '<strong>Cookies.</strong> We meten bezoek en advertenties met Google Analytics en Google Ads, alleen als je dat goed vindt. Lees het <a href="https://hetpannekoekenhuisje.nl/cookies/">cookiebeleid</a>.',
    accept: 'Accepteren', reject: 'Alleen noodzakelijk', close: 'Sluiten', where: 'Waar wil je eten?',
  },
  en: {
    menu: 'Menu', contact: 'Contact', book: 'Book', home: '’t Pannekoekenhuisje, to the homepage', nav: 'Main menu', language: 'Language',
    about: 'About us',
    aboutText: '’t Pannekoekenhuisje has been a household name in Scheveningen and Noordwijk for years. All year round you can enjoy our terrace (covered and heated when needed) with a view of the boulevard. Everyone is welcome for breakfast, lunch and dinner.',
    openUntil: 'Open now until', kitchenUntil: 'kitchen until', closedToday: 'Closed, opens today at', closedTomorrow: 'Closed, opens tomorrow at', daily: 'Every day',
    consent: '<strong>Cookies.</strong> We measure visits and ads with Google Analytics and Google Ads, only if you agree. Read our <a href="https://hetpannekoekenhuisje.nl/cookies/">cookie policy</a> (Dutch).',
    accept: 'Accept', reject: 'Necessary only', close: 'Close', where: 'Where do you want to eat?',
  },
  de: {
    menu: 'Speisekarte', contact: 'Kontakt', book: 'Reservieren', home: '’t Pannekoekenhuisje, zur Startseite', nav: 'Hauptmenü', language: 'Sprache',
    about: 'Über uns',
    aboutText: '’t Pannekoekenhuisje ist seit vielen Jahren ein Begriff in Scheveningen und Noordwijk. Das ganze Jahr genießen Sie unsere Terrasse (bei Bedarf überdacht und beheizt) mit Blick auf den Boulevard. Jeder ist willkommen, zum Frühstück, Mittag- und Abendessen.',
    openUntil: 'Jetzt geöffnet bis', kitchenUntil: 'Küche bis', closedToday: 'Geschlossen, öffnet heute um', closedTomorrow: 'Geschlossen, öffnet morgen um', daily: 'Täglich',
    consent: '<strong>Cookies.</strong> Wir messen Besuche und Werbung mit Google Analytics und Google Ads, nur mit Ihrer Zustimmung. Lesen Sie unsere <a href="https://hetpannekoekenhuisje.nl/cookies/">Cookie-Richtlinie</a> (Niederländisch).',
    accept: 'Akzeptieren', reject: 'Nur notwendige', close: 'Schließen', where: 'Wo möchten Sie essen?',
  },
  fr: {
    menu: 'Carte', contact: 'Contact', book: 'Réserver', home: '’t Pannekoekenhuisje, vers l’accueil', nav: 'Menu principal', language: 'Langue',
    about: 'À propos',
    aboutText: '’t Pannekoekenhuisje est une adresse connue à Scheveningen et Noordwijk depuis des années. Toute l’année, profitez de notre terrasse (couverte et chauffée si nécessaire) avec vue sur le boulevard. Tout le monde est le bienvenu, pour le petit-déjeuner, le déjeuner et le dîner.',
    openUntil: 'Ouvert jusqu’à', kitchenUntil: 'cuisine jusqu’à', closedToday: 'Fermé, ouvre aujourd’hui à', closedTomorrow: 'Fermé, ouvre demain à', daily: 'Tous les jours',
    consent: '<strong>Cookies.</strong> Nous mesurons les visites et les publicités avec Google Analytics et Google Ads, seulement avec votre accord. Lisez notre <a href="https://hetpannekoekenhuisje.nl/cookies/">politique de cookies</a> (en néerlandais).',
    accept: 'Accepter', reject: 'Nécessaires uniquement', close: 'Fermer', where: 'Où voulez-vous manger ?',
  },
} as const;
