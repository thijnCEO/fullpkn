// Translations of the location homepage (src/views/LocationHome.astro) for /en/, /de/ and /fr/.
// Same sections as the Dutch homepage. Dutch text stays in locationPages.ts.
// Title, description, hero line and tagline per language come from landingPages.ts (slug = language).
import type { Lang } from '../i18n';

type L = Exclude<Lang, 'nl'>;
type QA = { q: string; a: string };
type Highlight = { title: string; text: string; menu?: boolean };

export interface HomeText {
  intro: string[];
  highlights: Highlight[];
  photoAlts: string[];
  faq: QA[];
}

export const homeUi: Record<Lang, {
  infoLabel: string; mail: string; welcome: string; photos: string; atUs: (place: string) => string; menu: string; tip: string;
  workKicker: string; workTitle: string; workText: (place: string) => string; workMail: string; workJobs: string;
  faq: string; book: string;
}> = {
  nl: {
    infoLabel: 'Adres en openingstijden', mail: 'Mail ons', welcome: 'Welkom aan de boulevard', photos: 'Foto’s', atUs: (p) => `Bij ons in ${p}`,
    menu: 'Bekijk de menukaart', tip: 'Tip',
    workKicker: 'Werken bij ons', workTitle: 'Wij zoeken jou!', workText: (p) => `Bediening, keuken en afwas in ${p}. Parttime, fulltime of als bijbaan.`,
    workMail: 'Mail je sollicitatie', workJobs: 'Bekijk de vacatures', faq: 'Veel gestelde vragen', book: 'Reserveer een tafel',
  },
  en: {
    infoLabel: 'Address and opening hours', mail: 'Email us', welcome: 'Welcome to the boulevard', photos: 'Photos', atUs: (p) => `At our place in ${p}`,
    menu: 'View the menu', tip: 'Tip',
    workKicker: 'Work with us', workTitle: 'We are hiring!', workText: (p) => `Front of house, kitchen and dishwashing in ${p}. Part-time, full-time or as a side job.`,
    workMail: 'Email your application', workJobs: 'View the jobs (Dutch)', faq: 'Frequently asked questions', book: 'Book a table',
  },
  de: {
    infoLabel: 'Adresse und Öffnungszeiten', mail: 'E-Mail', welcome: 'Willkommen am Boulevard', photos: 'Fotos', atUs: (p) => `Bei uns in ${p}`,
    menu: 'Zur Speisekarte', tip: 'Tipp',
    workKicker: 'Arbeiten bei uns', workTitle: 'Wir suchen dich!', workText: (p) => `Service, Küche und Spülküche in ${p}. Teilzeit, Vollzeit oder als Nebenjob.`,
    workMail: 'Bewerbung per E-Mail', workJobs: 'Zu den Stellen (Niederländisch)', faq: 'Häufige Fragen', book: 'Tisch reservieren',
  },
  fr: {
    infoLabel: 'Adresse et horaires', mail: 'Écrivez-nous', welcome: 'Bienvenue sur le boulevard', photos: 'Photos', atUs: (p) => `Chez nous à ${p}`,
    menu: 'Voir la carte', tip: 'Conseil',
    workKicker: 'Travailler chez nous', workTitle: 'On recrute !', workText: (p) => `Service, cuisine et plonge à ${p}. Temps partiel, temps plein ou job étudiant.`,
    workMail: 'Envoyer sa candidature', workJobs: 'Voir les offres (en néerlandais)', faq: 'Questions fréquentes', book: 'Réserver une table',
  },
};

// Hiring pop-up (src/components/Vacature.astro) and the footer link.
export const vacatureUi: Record<Lang, { title: string; text: string; how: string; mail: string; dm: string; jobs: string; close: string; footer: string }> = {
  nl: {
    title: 'Wij zoeken jou!', text: 'We zoeken personeel in Scheveningen en Noordwijk: <strong>bediening, keuken en afwas</strong>. Ook als bijbaan.',
    how: 'Stuur je sollicitatie per mail of via een DM op Instagram.', mail: 'Mail je sollicitatie', dm: 'Stuur een DM', jobs: 'Bekijk de vacatures', close: 'Sluiten', footer: 'Werken bij',
  },
  en: {
    title: 'We are hiring!', text: 'We are looking for staff in Scheveningen and Noordwijk: <strong>front of house, kitchen and dishwashing</strong>. Also as a side job.',
    how: 'Send your application by email or as a DM on Instagram.', mail: 'Email your application', dm: 'Send a DM', jobs: 'View the jobs (Dutch)', close: 'Close', footer: 'Jobs',
  },
  de: {
    title: 'Wir suchen dich!', text: 'Wir suchen Personal in Scheveningen und Noordwijk: <strong>Service, Küche und Spülküche</strong>. Auch als Nebenjob.',
    how: 'Schick deine Bewerbung per E-Mail oder als DM auf Instagram.', mail: 'Bewerbung per E-Mail', dm: 'DM senden', jobs: 'Zu den Stellen (Niederländisch)', close: 'Schließen', footer: 'Jobs',
  },
  fr: {
    title: 'On recrute !', text: 'Nous cherchons du personnel à Scheveningen et Noordwijk : <strong>service, cuisine et plonge</strong>. Aussi en job étudiant.',
    how: 'Envoyez votre candidature par e-mail ou en message privé sur Instagram.', mail: 'Envoyer sa candidature', dm: 'Message privé', jobs: 'Voir les offres (en néerlandais)', close: 'Fermer', footer: 'Emplois',
  },
};

// "Sinds 1972" band (src/components/Heritage.astro).
export const heritageUi: Record<Lang, {
  since: string; eyebrow: string; title: (y: number) => string; exists: (s: number) => string;
  where: Record<'scheveningen' | 'noordwijk' | 'both', string>; daily: string; back: string;
  stats: [string, string, string, string];
}> = {
  nl: {
    since: 'Sinds', eyebrow: 'Ons verhaal', title: (y) => `Al ruim ${y} jaar pannenkoeken aan zee`, exists: (s) => `’t Pannekoekenhuisje bestaat sinds ${s}.`,
    where: { scheveningen: 'Op de boulevard van Scheveningen, onder het Kurhaus,', noordwijk: 'Aan de boulevard van Noordwijk aan Zee', both: 'In Scheveningen en Noordwijk aan Zee' },
    daily: 'bakken we elke dag pannenkoeken voor badgasten, gezinnen en vaste gasten uit de buurt. Groot en dun, met het beleg meegebakken in de pan. Zoals het hoort.',
    back: 'Veel gasten kwamen hier als kind en komen nu terug met hun eigen kinderen. Daar zijn we trots op.',
    stats: ['Elke dag open, 10:00–20:00', 'Jaar pannenkoeken bakken', 'Pannenkoeken op de kaart', 'Aangesloten erkend pannenkoekenrestaurant'],
  },
  en: {
    since: 'Since', eyebrow: 'Our story', title: (y) => `Pancakes by the sea for more than ${y} years`, exists: (s) => `’t Pannekoekenhuisje has been around since ${s}.`,
    where: { scheveningen: 'On the boulevard of Scheveningen, below the Kurhaus,', noordwijk: 'On the boulevard of Noordwijk aan Zee', both: 'In Scheveningen and Noordwijk aan Zee' },
    daily: 'we bake pancakes every day for beachgoers, families and regulars from the area. Large and thin, with the toppings baked into the pan. The way it should be.',
    back: 'Many guests came here as children and now come back with their own kids. We are proud of that.',
    stats: ['Open every day, 10:00–20:00', 'Years of baking pancakes', 'Pancakes on the menu', 'Member of the Dutch pancake restaurant association'],
  },
  de: {
    since: 'Seit', eyebrow: 'Unsere Geschichte', title: (y) => `Seit über ${y} Jahren Pfannkuchen am Meer`, exists: (s) => `’t Pannekoekenhuisje gibt es seit ${s}.`,
    where: { scheveningen: 'Am Boulevard von Scheveningen, unter dem Kurhaus,', noordwijk: 'Am Boulevard von Noordwijk aan Zee', both: 'In Scheveningen und Noordwijk aan Zee' },
    daily: 'backen wir jeden Tag Pfannkuchen für Strandgäste, Familien und Stammgäste aus der Umgebung. Groß und dünn, der Belag direkt in der Pfanne mitgebacken. So wie es sich gehört.',
    back: 'Viele Gäste waren schon als Kind hier und kommen heute mit ihren eigenen Kindern zurück. Darauf sind wir stolz.',
    stats: ['Täglich geöffnet, 10–20 Uhr', 'Jahre Pfannkuchen backen', 'Pfannkuchen auf der Karte', 'Mitglied im Verband anerkannter Pfannkuchenrestaurants'],
  },
  fr: {
    since: 'Depuis', eyebrow: 'Notre histoire', title: (y) => `Plus de ${y} ans de crêpes au bord de la mer`, exists: (s) => `’t Pannekoekenhuisje existe depuis ${s}.`,
    where: { scheveningen: 'Sur le boulevard de Scheveningen, sous le Kurhaus,', noordwijk: 'Sur le boulevard de Noordwijk aan Zee', both: 'À Scheveningen et Noordwijk aan Zee' },
    daily: 'nous préparons chaque jour des crêpes pour les vacanciers, les familles et les habitués du quartier. Grandes et fines, avec la garniture cuite dans la poêle. Comme il se doit.',
    back: 'Beaucoup de clients venaient ici enfants et reviennent aujourd’hui avec leurs propres enfants. Nous en sommes fiers.',
    stats: ['Ouvert tous les jours, 10h–20h', 'Ans de crêpes', 'Crêpes à la carte', 'Membre de l’association des restaurants de crêpes reconnus'],
  },
};

const open: Record<L, QA> = {
  en: { q: 'What are your opening hours?', a: 'Every day from 10:00 to 20:00. The kitchen closes at 19:30. Breakfast until 12:00, lunch and dinner from 12:00.' },
  de: { q: 'Wann haben Sie geöffnet?', a: 'Täglich von 10:00 bis 20:00 Uhr. Die Küche schließt um 19:30 Uhr. Frühstück bis 12:00 Uhr, Mittag- und Abendessen ab 12:00 Uhr.' },
  fr: { q: 'Quels sont vos horaires ?', a: 'Tous les jours de 10h00 à 20h00. La cuisine ferme à 19h30. Petit-déjeuner jusqu’à 12h00, déjeuner et dîner à partir de 12h00.' },
};
const diet: Record<L, QA> = {
  en: { q: 'Do you cater for allergies and dietary needs?', a: 'Yes. We bake pancakes without milk, without egg, gluten-free and vegan. Tell us when you order.' },
  de: { q: 'Gibt es Gerichte für Allergiker und spezielle Ernährung?', a: 'Ja. Wir backen Pfannkuchen ohne Milch, ohne Ei, glutenfrei und vegan. Sagen Sie es uns bei der Bestellung.' },
  fr: { q: 'Tenez-vous compte des allergies et régimes ?', a: 'Oui. Nous préparons des crêpes sans lait, sans œuf, sans gluten et véganes. Dites-le-nous à la commande.' },
};
const dogs: Record<L, QA> = {
  en: { q: 'Are dogs welcome?', a: 'Yes, inside and on the terrace, on a lead. There is always a bowl of water ready.' },
  de: { q: 'Sind Hunde willkommen?', a: 'Ja, drinnen und auf der Terrasse, an der Leine. Ein Wassernapf steht immer bereit.' },
  fr: { q: 'Les chiens sont-ils acceptés ?', a: 'Oui, à l’intérieur et en terrasse, tenus en laisse. Une gamelle d’eau est toujours prête.' },
};
const groups: Record<L, Highlight> = {
  en: { title: 'Parties and groups', text: 'Kids’ parties, birthdays and outings. Group menus from 15 people.' },
  de: { title: 'Feiern und Gruppen', text: 'Kindergeburtstage, Geburtstage und Ausflüge. Gruppenmenüs ab 15 Personen.' },
  fr: { title: 'Fêtes et groupes', text: 'Anniversaires d’enfants, fêtes et sorties. Menus de groupe à partir de 15 personnes.' },
};
const lunch: Record<L, Highlight> = {
  en: { title: 'Lunch and dinner', text: 'From 12:00. Pancakes, poffertjes, sandwiches and main courses.', menu: true },
  de: { title: 'Mittag- und Abendessen', text: 'Ab 12:00 Uhr. Pfannkuchen, Poffertjes, Brötchen und Hauptgerichte.', menu: true },
  fr: { title: 'Déjeuner et dîner', text: 'À partir de 12h00. Crêpes, poffertjes, sandwichs et plats.', menu: true },
};

export const homeText: Record<'scheveningen' | 'noordwijk', Record<L, HomeText>> = {
  scheveningen: {
    en: {
      intro: [
        'On the boulevard of Scheveningen in The Hague, right below the Kurhaus, we bake traditional Dutch pancakes every day. Sweet or savoury, classic or surprising, in kids’ size and also gluten-free.',
        'Sit inside with a view of the sea, or outside on our terrace on the boulevard. All year round, covered and heated when needed.',
      ],
      highlights: [
        { title: 'Breakfast', text: 'Until 12:00. From a full English breakfast to “The Hangover” pancake.', menu: true },
        lunch.en,
        { title: 'Children', text: 'Kids menu, every pancake in kids’ size and a play corner.' },
        { title: 'Theatre and cinema', text: 'Dinner first, then the Circustheater or a film. We make sure you are on time.' },
        { title: 'Terrace by the sea', text: 'Open all year, covered and heated when needed. Dogs welcome.' },
        groups.en,
      ],
      photoAlts: ['Pancake with fresh strawberries and icing sugar', 'Terrace on a sunny day with white chairs and flowers', 'Wicker chairs with red and white checked cushions around wooden tables', 'Spacious dining room with wooden tables and checked cushions'],
      faq: [
        { q: 'Where are you?', a: 'Strandweg 17-17A, 2586 JK Scheveningen (The Hague). On the boulevard, directly below the Kurhaus.' },
        open.en,
        { q: 'Do I need to book?', a: 'Not always, but it is smart on weekends, during holidays and on sunny days. Book online or call +31 70 354 78 74.' },
        diet.en,
        dogs.en,
        { q: 'Is the restaurant wheelchair accessible?', a: 'Yes. Wide aisles, no stairs or steps and plenty of space between the tables. The toilet can be reached by wheelchair, but it is not an adapted accessible toilet.' },
      ],
    },
    de: {
      intro: [
        'Am Boulevard von Scheveningen in Den Haag, direkt unter dem Kurhaus, backen wir jeden Tag traditionelle holländische Pfannkuchen. Süß oder herzhaft, klassisch oder überraschend, in Kindergröße und auch glutenfrei.',
        'Drinnen sitzen Sie mit Blick aufs Meer, draußen auf unserer Terrasse am Boulevard. Das ganze Jahr, bei Bedarf überdacht und beheizt.',
      ],
      highlights: [
        { title: 'Frühstück', text: 'Bis 12:00 Uhr. Vom englischen Frühstück bis zum „The Hangover“-Pfannkuchen.', menu: true },
        lunch.de,
        { title: 'Kinder', text: 'Kindermenü, jeder Pfannkuchen in Kindergröße und eine Spielecke.' },
        { title: 'Theater und Kino', text: 'Erst essen, dann ins Circustheater oder ins Kino. Wir sorgen dafür, dass Sie pünktlich sind.' },
        { title: 'Terrasse am Meer', text: 'Das ganze Jahr geöffnet, bei Bedarf überdacht und beheizt. Hunde willkommen.' },
        groups.de,
      ],
      photoAlts: ['Pfannkuchen mit frischen Erdbeeren und Puderzucker', 'Terrasse an einem sonnigen Tag mit weißen Stühlen und Blumen', 'Korbstühle mit rot-weiß karierten Kissen an Holztischen', 'Großer Gastraum mit Holztischen und karierten Kissen'],
      faq: [
        { q: 'Wo finde ich Sie?', a: 'Strandweg 17-17A, 2586 JK Scheveningen (Den Haag). Am Boulevard, direkt unter dem Kurhaus.' },
        open.de,
        { q: 'Muss ich reservieren?', a: 'Nicht immer, aber am Wochenende, in den Ferien und an sonnigen Tagen ist es klug. Online reservieren oder anrufen: +31 70 354 78 74.' },
        diet.de,
        dogs.de,
        { q: 'Ist das Restaurant rollstuhlgerecht?', a: 'Ja. Breite Durchgänge, keine Treppen oder Stufen und genug Platz zwischen den Tischen. Die Toilette ist mit dem Rollstuhl erreichbar, ist aber keine barrierefreie Behindertentoilette.' },
      ],
    },
    fr: {
      intro: [
        'Sur le boulevard de Scheveningen à La Haye, juste sous le Kurhaus, nous préparons chaque jour des pannenkoeken, les grandes crêpes hollandaises traditionnelles. Sucrées ou salées, classiques ou surprenantes, en taille enfant et aussi sans gluten.',
        'Installez-vous à l’intérieur avec vue sur la mer, ou dehors sur notre terrasse du boulevard. Toute l’année, couverte et chauffée si nécessaire.',
      ],
      highlights: [
        { title: 'Petit-déjeuner', text: 'Jusqu’à 12h00. Du petit-déjeuner anglais à la crêpe « The Hangover ».', menu: true },
        lunch.fr,
        { title: 'Enfants', text: 'Menu enfant, chaque crêpe en taille enfant et un coin jeux.' },
        { title: 'Théâtre et cinéma', text: 'D’abord dîner, puis le Circustheater ou le cinéma. Nous veillons à ce que vous soyez à l’heure.' },
        { title: 'Terrasse face à la mer', text: 'Ouverte toute l’année, couverte et chauffée si nécessaire. Chiens bienvenus.' },
        groups.fr,
      ],
      photoAlts: ['Crêpe aux fraises fraîches et sucre glace', 'Terrasse par une journée ensoleillée avec chaises blanches et fleurs', 'Chaises en osier avec coussins à carreaux rouges et blancs autour de tables en bois', 'Grande salle avec tables en bois et coussins à carreaux'],
      faq: [
        { q: 'Où êtes-vous ?', a: 'Strandweg 17-17A, 2586 JK Scheveningen (La Haye). Sur le boulevard, juste sous le Kurhaus.' },
        open.fr,
        { q: 'Faut-il réserver ?', a: 'Pas toujours, mais c’est conseillé le week-end, pendant les vacances et par beau temps. Réservez en ligne ou appelez le +31 70 354 78 74.' },
        diet.fr,
        dogs.fr,
        { q: 'Le restaurant est-il accessible en fauteuil roulant ?', a: 'Oui. Allées larges, sans escaliers ni marches, et beaucoup d’espace entre les tables. Les toilettes sont accessibles en fauteuil, mais ce ne sont pas des toilettes adaptées.' },
      ],
    },
  },
  noordwijk: {
    en: {
      intro: [
        'On the boulevard of Noordwijk aan Zee, a stone’s throw from the beach, we bake traditional Dutch pancakes every day. Sweet or savoury, in kids’ size and also gluten-free.',
        'Our terrace looks out over the dunes and is open all year, covered and heated when needed. You can park in front of the door and in the car park.',
      ],
      highlights: [
        { title: 'Breakfast', text: 'Until 12:00. From scrambled eggs on toast to “The Hangover” pancake.', menu: true },
        lunch.en,
        { title: 'Children', text: 'Kids corner, colouring pages and a small gift with every kids menu.' },
        { title: 'Terrace', text: 'With a view of the dunes. Covered and heated when needed. Dogs welcome.' },
        { title: 'Parking', text: 'In front of the door and in the car park.' },
        groups.en,
      ],
      photoAlts: ['Cutlery in a kraft paper bag with the ’t Pannekoekenhuisje logo on a wooden table', 'Pancake with fresh strawberries and icing sugar', 'Terrace with wicker chairs and red and white checked cushions', 'Dining room with wooden tables, cognac-coloured chairs and large windows'],
      faq: [
        { q: 'Where are you?', a: 'Koningin Wilhelmina Boulevard 15A/B, 2202 GT Noordwijk aan Zee. On the boulevard, close to the beach.' },
        open.en,
        { q: 'Do I need to book?', a: 'Not always, but it is smart on weekends, during holidays and on sunny days. Book online or call +31 71 361 68 50.' },
        diet.en,
        dogs.en,
        { q: 'Can I park?', a: 'Yes, in front of the door and in the car park.' },
      ],
    },
    de: {
      intro: [
        'Am Boulevard von Noordwijk aan Zee, nur wenige Schritte vom Strand, backen wir jeden Tag traditionelle holländische Pfannkuchen. Süß oder herzhaft, in Kindergröße und auch glutenfrei.',
        'Unsere Terrasse blickt auf die Dünen und ist das ganze Jahr geöffnet, bei Bedarf überdacht und beheizt. Parken können Sie vor der Tür und im Parkhaus.',
      ],
      highlights: [
        { title: 'Frühstück', text: 'Bis 12:00 Uhr. Vom Rührei mit Toast bis zum „The Hangover“-Pfannkuchen.', menu: true },
        lunch.de,
        { title: 'Kinder', text: 'Kinderecke, Malvorlagen und ein kleines Geschenk zu jedem Kindermenü.' },
        { title: 'Terrasse', text: 'Mit Blick auf die Dünen. Bei Bedarf überdacht und beheizt. Hunde willkommen.' },
        { title: 'Parken', text: 'Vor der Tür und im Parkhaus.' },
        groups.de,
      ],
      photoAlts: ['Besteck in einer Papiertüte mit dem Logo von ’t Pannekoekenhuisje auf einem Holztisch', 'Pfannkuchen mit frischen Erdbeeren und Puderzucker', 'Terrasse mit Korbstühlen und rot-weiß karierten Kissen', 'Gastraum mit Holztischen, cognacfarbenen Stühlen und großen Fenstern'],
      faq: [
        { q: 'Wo finde ich Sie?', a: 'Koningin Wilhelmina Boulevard 15A/B, 2202 GT Noordwijk aan Zee. Am Boulevard, nah am Strand.' },
        open.de,
        { q: 'Muss ich reservieren?', a: 'Nicht immer, aber am Wochenende, in den Ferien und an sonnigen Tagen ist es klug. Online reservieren oder anrufen: +31 71 361 68 50.' },
        diet.de,
        dogs.de,
        { q: 'Kann ich parken?', a: 'Ja, vor der Tür und im Parkhaus.' },
      ],
    },
    fr: {
      intro: [
        'Sur le boulevard de Noordwijk aan Zee, à deux pas de la plage, nous préparons chaque jour des pannenkoeken, les grandes crêpes hollandaises traditionnelles. Sucrées ou salées, en taille enfant et aussi sans gluten.',
        'Notre terrasse donne sur les dunes et est ouverte toute l’année, couverte et chauffée si nécessaire. Vous pouvez vous garer devant la porte et au parking.',
      ],
      highlights: [
        { title: 'Petit-déjeuner', text: 'Jusqu’à 12h00. Des œufs brouillés sur toast à la crêpe « The Hangover ».', menu: true },
        lunch.fr,
        { title: 'Enfants', text: 'Coin enfants, coloriages et un petit cadeau avec chaque menu enfant.' },
        { title: 'Terrasse', text: 'Avec vue sur les dunes. Couverte et chauffée si nécessaire. Chiens bienvenus.' },
        { title: 'Parking', text: 'Devant la porte et au parking.' },
        groups.fr,
      ],
      photoAlts: ['Couverts dans un sachet en papier kraft avec le logo de ’t Pannekoekenhuisje sur une table en bois', 'Crêpe aux fraises fraîches et sucre glace', 'Terrasse avec chaises en osier et coussins à carreaux rouges et blancs', 'Salle avec tables en bois, chaises couleur cognac et grandes fenêtres'],
      faq: [
        { q: 'Où êtes-vous ?', a: 'Koningin Wilhelmina Boulevard 15A/B, 2202 GT Noordwijk aan Zee. Sur le boulevard, près de la plage.' },
        open.fr,
        { q: 'Faut-il réserver ?', a: 'Pas toujours, mais c’est conseillé le week-end, pendant les vacances et par beau temps. Réservez en ligne ou appelez le +31 71 361 68 50.' },
        diet.fr,
        dogs.fr,
        { q: 'Peut-on se garer ?', a: 'Oui, devant la porte et au parking.' },
      ],
    },
  },
};
