// Landing pages per location site (search intents from the old WordPress sites, merged into strong pages).
// Facts come from the old location sites (owner's own texts), menu.json and locations.ts. Do not invent facts.
import type { ImageMetadata } from 'astro';
import gevel from '../assets/photos/scheveningen-gevel-koe.jpg';
import interieur from '../assets/photos/noordwijk-interieur.jpg';
import aardbeien from '../assets/photos/pannenkoek-aardbeien.jpg';
import terras from '../assets/photos/terras-zomer.jpg';
import stoelen from '../assets/photos/gingham-stoelen.jpg';
import gingham from '../assets/photos/interieur-gingham-breed.jpg';
import terrasNw from '../assets/photos/terras-gingham.jpg';
import bestek from '../assets/photos/bestek-zakje.jpg';
import gezin from '../assets/photos/Arrangement-01.webp';
import stel from '../assets/photos/Arrangement-06.jpg';

export type Lang = 'nl' | 'en' | 'de' | 'fr';
type Photo = { src: ImageMetadata; alt: string; position?: string };
export type Block = { h2: string; p: string[]; list?: string[]; photo?: Photo };
export type MenuRef = { section: string; group?: string };
export interface Landing {
  slug: string;
  lang: Lang;
  nav: string; // short label for internal link lists
  title: string;
  description: string;
  pre: string;
  tagline: string;
  hero: Photo;
  blocks: Block[];
  menu?: { h2: string; intro?: string; refs: MenuRef[] };
  faq?: { q: string; a: string }[];
  cta: { h2: string; text: string };
}

const arrangementen = (plaats: string): string[] => [
  'School of sportvereniging: een pannenkoek naar keuze met suiker, stroop, spek, kaas, ham, ananas, jam, Nutella, appel of rozijnen. Met één drankje: fris of warme chocolademelk.',
  `${plaats} aan Zee: een pannenkoek naar keuze, een coupe gemengd ijs na en één drankje: fris, koffie of thee.`,
  'Kinderverjaardag: onbeperkt pannenkoeken met strooisels en smeersels, en onbeperkt limonade. Lekkerder dan thuis en zonder rommel.',
  'Groepen: vooraf tomaten- of uiensoep, dan een pannenkoek naar keuze, een coupe gemengd ijs na en één drankje: fris, koffie of thee.',
  'Lunch: soep en 2 belegde broodjes per persoon (zachte broodjes of stokbrood), met kannen jus d’orange en melk. Het beleg bepalen we samen.',
  'Op maat: koffietafel, high tea, brunch, verjaardag, jubileum of bedrijfsuitje. Vraag wat er kan.',
];

const hondNl = (extra: string) => ({
  h2: 'Honden zijn welkom',
  p: [
    `Neem je hond gerust mee, binnen en op het terras. We vragen alleen om je hond aangelijnd te houden en op de grond te laten liggen, niet op de stoelen. ${extra}`,
  ],
});

const dieet = { q: 'Houden jullie rekening met allergieën en dieetwensen?', a: 'Ja. We bakken pannenkoeken zonder melk, zonder ei, glutenvrij en vegan. Meld je wensen bij het bestellen.' };

export const landings: Record<'scheveningen' | 'noordwijk', Landing[]> = {
  scheveningen: [
    {
      slug: 'ontbijt', lang: 'nl', nav: 'Ontbijt',
      title: 'Ontbijten in Scheveningen aan zee | ’t Pannekoekenhuisje',
      description: 'Ontbijten op de boulevard van Scheveningen, onder het Kurhaus. Elke dag tot 12:00 uur: Engels ontbijt, roerei, croissants of “The Hangover” pannenkoek.',
      pre: 'Ontbijten in',
      tagline: 'Elke dag ontbijt tot 12:00 uur, met uitzicht op zee.',
      hero: { src: aardbeien, alt: 'Pannenkoek met verse aardbeien en poedersuiker', position: '40% 50%' },
      blocks: [
        {
          h2: 'Ontbijt aan de boulevard',
          p: [
            'De beste start van een dag aan zee begint bij ons op de boulevard, direct onder het Kurhaus. Je kijkt uit over het strand terwijl de boulevard wakker wordt.',
            'Elke dag van de week serveren we ontbijt tot 12:00 uur. Kies een stevig Engels ontbijt, een continentaal ontbijt met croissant en pistolet, roerei met toast of meteen een pannenkoek: “The Hangover” met spek, kaas, worstjes en twee gebakken eieren.',
            'Blijf je hangen? Vanaf 12:00 uur loopt het ontbijt naadloos over in de lunch, met broodjes, salades, poffertjes en natuurlijk pannenkoeken.',
          ],
        },
        {
          h2: 'Met kinderen of met de hond',
          p: [
            'Ontbijten met het hele gezin kan prima. Elke pannenkoek is er ook in kinderformaat en er is een speelhoek. Je hond is welkom, binnen en op het terras.',
          ],
        },
      ],
      menu: { h2: 'Het ontbijtmenu', intro: 'Tot 12:00 uur. Prijzen in euro’s.', refs: [{ section: 'Ontbijt' }] },
      faq: [
        { q: 'Tot hoe laat kan ik ontbijten?', a: 'Elke dag tot 12:00 uur. Daarna serveren we lunch en diner.' },
        { q: 'Moet ik reserveren voor het ontbijt?', a: 'Niet altijd, maar wel slim in het weekend, in de vakanties en op mooie dagen. Reserveer online of bel 070 354 78 74.' },
        dieet,
      ],
      cta: { h2: 'Reserveer je ontbijttafel', text: 'Zeker van een plek aan zee? Reserveer online of loop spontaan binnen na een strandwandeling.' },
    },
    {
      slug: 'kinderen', lang: 'nl', nav: 'Kinderen en kinderfeestjes',
      title: 'Kindvriendelijk restaurant Scheveningen | Kinderfeestjes',
      description: 'Pannenkoeken eten met kinderen in Scheveningen: kindermenu, elke pannenkoek in kinderformaat, een speelhoek en kinderfeestjes met onbeperkt pannenkoeken.',
      pre: 'Pannenkoeken eten met kinderen in',
      tagline: 'Kindermenu, speelhoek en kinderfeestjes. Vlak bij het strand.',
      hero: { src: stoelen, alt: 'Rieten stoelen met rood-wit geruite kussens rond houten tafels' },
      blocks: [
        {
          h2: 'Een kindvriendelijk restaurant aan zee',
          p: [
            'Samen pannenkoeken eten is het leukste tussendoortje van een dagje Scheveningen. We zitten vlak bij het strand, dus na het zandkastelen bouwen schuif je zo aan.',
            'Kinderen kiezen uit het kindermenu (tot 12 jaar) of bestellen elke pannenkoek van de kaart in kinderformaat. Met stroop en poedersuiker, of met een topping naar keuze.',
          ],
          photo: { src: gezin, alt: 'Gezin met kinderen aan tafel op het terras van ’t Pannekoekenhuisje Scheveningen' },
        },
        {
          h2: 'Speelhoek',
          p: [
            'Onze speelhoek is overzichtelijk en veilig, met kleurplaten, kleurpotloden en zachte zitplekken. De kinderen spelen en kleuren, jij eet rustig verder.',
          ],
        },
        {
          h2: 'Kinderfeestje in Scheveningen',
          p: [
            'Is je kind jarig? Vier het bij ons. Tijdens een kinderverjaardag eten de kinderen onbeperkt pannenkoeken met strooisels en smeersels, en drinken ze onbeperkt limonade. Lekkerder dan thuis en zonder rommel.',
            'We kunnen de tafel feestelijk aankleden of kaarsjes regelen. Ouders praten ondertussen rustig bij aan tafel. Het arrangement kun je reserveren vanaf 15 personen. De prijs is op aanvraag.',
          ],
        },
      ],
      menu: { h2: 'Het kindermenu', intro: 'Tot 12 jaar. Elke pannenkoek van de kaart kan ook in kinderformaat.', refs: [{ section: 'Kindermenu' }] },
      faq: [
        { q: 'Vanaf hoeveel kinderen kan ik een kinderfeestje boeken?', a: 'Het kinderverjaardagsarrangement is te reserveren vanaf 15 personen. Voor kleinere groepen kun je gewoon een tafel reserveren.' },
        { q: 'Zijn er kinderstoelen?', a: 'Vraag het bij je reservering, dan zetten we alles klaar.' },
        dieet,
      ],
      cta: { h2: 'Plan je bezoek of feestje', text: 'Reserveer een tafel online. Voor een kinderfeestje bel of mail je ons, dan denken we mee.' },
    },
    {
      slug: 'groepen', lang: 'nl', nav: 'Groepen en arrangementen',
      title: 'Groepen en arrangementen Scheveningen | Pannekoekenhuisje',
      description: 'Met een groep uit eten in Scheveningen. Pannenkoekenarrangementen vanaf 15 personen voor scholen, sportclubs, families, bedrijfsuitjes en kinderfeestjes.',
      pre: 'Groepen en feesten in',
      tagline: 'Arrangementen vanaf 15 personen, in een afgeschermde ruimte aan zee.',
      hero: { src: gingham, alt: 'Ruime eetzaal met houten tafels en rood-wit geruite kussens' },
      blocks: [
        {
          h2: 'Iets te vieren?',
          p: [
            'Onze afgeschermde ruimtes zijn geschikt voor familiediners, vrijgezellenfeesten, verjaardagen, jubilea, bedrijfsuitjes en kinderpartijtjes. Voor grotere groepen hebben we vaste arrangementen. Een arrangement op maat kan ook.',
            'Alle arrangementen zijn te reserveren vanaf 15 personen. De prijs is op aanvraag.',
          ],
        },
        { h2: 'Onze arrangementen', p: [], list: arrangementen('Scheveningen') },
        {
          h2: 'Zo regel je het',
          p: [
            'Bel of mail ons met de datum, het aantal personen en het arrangement dat je zoekt. We sturen je een voorstel met prijs en zetten op de dag zelf alles klaar.',
          ],
        },
      ],
      cta: { h2: 'Vraag een arrangement aan', text: 'Bel 070 354 78 74 of mail ons. We denken graag mee.' },
    },
    {
      slug: 'terras', lang: 'nl', nav: 'Terras en honden',
      title: 'Terras aan zee in Scheveningen | ’t Pannekoekenhuisje',
      description: 'Groot terras op de boulevard van Scheveningen met uitzicht op zee. Het hele jaar open, overdekt en verwarmd als het nodig is. Honden zijn welkom.',
      pre: 'Terras aan zee in',
      tagline: 'Op de boulevard, onder het Kurhaus. Het hele jaar open.',
      hero: { src: terras, alt: 'Terras op een zonnige dag met witte stoelen en bloemen' },
      blocks: [
        {
          h2: 'Eten met uitzicht op zee',
          p: [
            'Ons terras ligt aan de boulevard van Scheveningen, direct onder het Kurhaus. Je zit buiten met zicht op zee voor ontbijt, lunch, diner of gewoon een koffie in de zon.',
            'Het terras is het hele jaar open. Als het nodig is, is het overdekt en verwarmd.',
          ],
          photo: { src: stel, alt: 'Twee gasten eten een pannenkoek op het terras van ’t Pannekoekenhuisje Scheveningen' },
        },
        hondNl('Er staat altijd een bakje water en een hondenkoekje klaar.'),
        {
          h2: 'Toegankelijk voor iedereen',
          p: [
            'Het restaurant heeft ruime doorgangen, geen trappen of opstapjes en genoeg ruimte tussen de tafels. Het toilet is bereikbaar met een rolstoel, maar is geen aangepast invalidentoilet. Hulp nodig? Ons team helpt je graag.',
          ],
        },
      ],
      faq: [
        { q: 'Kan ik op het terras zitten als het koud is?', a: 'Ja. Het terras is het hele jaar open en wordt overdekt en verwarmd als het nodig is.' },
        { q: 'Mag mijn hond mee naar binnen?', a: 'Ja, binnen en op het terras. Graag aangelijnd en op de grond.' },
      ],
      cta: { h2: 'Reserveer een plek op het terras', text: 'Op mooie dagen is het druk. Reserveer online, of bel 070 354 78 74.' },
    },
    {
      slug: 'theater-en-bioscoop', lang: 'nl', nav: 'Theater en bioscoop',
      title: 'Eten voor het theater in Scheveningen | ’t Pannekoekenhuisje',
      description: 'Uit eten voor of na het AFAS Circustheater of Pathé Scheveningen. Op loopafstand, op de boulevard. Zeg dat je naar een voorstelling gaat, dan ben je op tijd.',
      pre: 'Eerst eten, dan theater in',
      tagline: 'Op loopafstand van het AFAS Circustheater en Pathé Scheveningen.',
      hero: { src: gevel, alt: 'Gevel van ’t Pannekoekenhuisje Scheveningen met het rode neonbord en de rood-wit gevlekte koe' },
      blocks: [
        {
          h2: 'Voor of na het AFAS Circustheater',
          p: [
            'Ga je naar een voorstelling in het AFAS Circustheater? Begin of eindig je dag bij ons. Het theater ligt op loopafstand van het restaurant.',
            'Zeg bij je reservering of bij het bestellen dat je nog naar een voorstelling moet. Dan zorgen we dat alles soepel verloopt en dat je op tijd bent.',
          ],
        },
        {
          h2: 'Uit eten en naar de film',
          p: [
            'Ook Pathé Scheveningen ligt op loopafstand. Eet eerst een pannenkoek, een burger of fish & chips en loop dan naar de film. Of praat na de film nog even na met een koffie of een glas wijn.',
          ],
        },
      ],
      menu: { h2: 'Harry Potter Magic Menu', intro: 'Ons menu voor de avond uit. Natuurlijk kun je ook gewoon van de kaart bestellen.', refs: [{ section: 'Hoofdgerechten', group: 'Harry Potter Magic Menu' }] },
      faq: [
        { q: 'Hoe ver is het naar het AFAS Circustheater?', a: 'Het theater ligt op loopafstand van ons restaurant op de boulevard.' },
        { q: 'Halen we het op tijd?', a: 'Zeg bij het reserveren of bestellen hoe laat je voorstelling begint. Dan houden we daar rekening mee.' },
      ],
      cta: { h2: 'Reserveer voor je avond uit', text: 'Zeker van een tafel voor of na de voorstelling? Reserveer online of bel 070 354 78 74.' },
    },
    {
      slug: 'en', lang: 'en', nav: 'English',
      title: 'Dutch pancakes in Scheveningen | ’t Pannekoekenhuisje',
      description: 'Dutch pancake restaurant on the Scheveningen boulevard, below the Kurhaus. Open daily 10:00–20:00. Breakfast until 12:00, kids menu, sea-view terrace.',
      pre: 'Dutch pancakes in',
      tagline: 'On the boulevard, below the Kurhaus. Terrace by the sea.',
      hero: { src: gevel, alt: 'Front of ’t Pannekoekenhuisje Scheveningen with the red neon sign and the red and white cow' },
      blocks: [
        {
          h2: 'Welcome to ’t Pannekoekenhuisje',
          p: [
            'We bake traditional Dutch pancakes every day on the boulevard of Scheveningen, right below the Kurhaus. Sweet or savoury, classic or loaded, in kids’ size and also gluten-free.',
            'Sit inside with a view of the sea, or outside on our terrace on the boulevard. The terrace is open all year, covered and heated when needed.',
          ],
        },
        {
          h2: 'Good to know',
          p: [],
          list: [
            'Open every day from 10:00 to 20:00. The kitchen closes at 19:30.',
            'Breakfast until 12:00. Lunch and dinner from 12:00.',
            'Kids menu (up to 12 years) and every pancake in kids’ size. Play corner for children.',
            'Pancakes without milk, without egg, gluten-free and vegan. Tell us when you order.',
            'Dogs are welcome inside and on the terrace, on a lead.',
            'Groups from 15 people: ask us about our group menus.',
            'Our menu is in Dutch. Ask our staff for help.',
          ],
        },
      ],
      faq: [
        { q: 'Where are you?', a: 'Strandweg 17-17A, 2586 JK Scheveningen (The Hague). On the boulevard, directly below the Kurhaus.' },
        { q: 'Do I need to book?', a: 'Not always, but it is smart on weekends, during holidays and on sunny days. Book online or call +31 70 354 78 74.' },
      ],
      cta: { h2: 'Book a table', text: 'Book online in a minute, or call us at +31 70 354 78 74.' },
    },
    {
      slug: 'de', lang: 'de', nav: 'Deutsch',
      title: 'Pfannkuchen in Scheveningen | ’t Pannekoekenhuisje',
      description: 'Holländische Pfannkuchen am Boulevard von Scheveningen, unter dem Kurhaus. Täglich 10–20 Uhr. Frühstück bis 12 Uhr, Kindermenü, Terrasse am Meer.',
      pre: 'Pfannkuchen essen in',
      tagline: 'Am Boulevard, direkt unter dem Kurhaus. Terrasse mit Meerblick.',
      hero: { src: gevel, alt: 'Fassade von ’t Pannekoekenhuisje Scheveningen mit roter Leuchtschrift und rot-weißer Kuh' },
      blocks: [
        {
          h2: 'Willkommen bei ’t Pannekoekenhuisje',
          p: [
            'Wir backen jeden Tag traditionelle holländische Pfannkuchen am Boulevard von Scheveningen, direkt unter dem Kurhaus. Süß oder herzhaft, in Kindergröße und auch glutenfrei.',
            'Sie sitzen drinnen mit Blick aufs Meer oder draußen auf unserer Terrasse am Boulevard. Die Terrasse ist das ganze Jahr geöffnet, bei Bedarf überdacht und beheizt.',
          ],
        },
        {
          h2: 'Gut zu wissen',
          p: [],
          list: [
            'Täglich geöffnet von 10:00 bis 20:00 Uhr. Die Küche schließt um 19:30 Uhr.',
            'Frühstück bis 12:00 Uhr. Mittag- und Abendessen ab 12:00 Uhr.',
            'Kindermenü (bis 12 Jahre) und jeder Pfannkuchen auch in Kindergröße. Spielecke für Kinder.',
            'Pfannkuchen ohne Milch, ohne Ei, glutenfrei und vegan. Sagen Sie es uns bei der Bestellung.',
            'Hunde sind drinnen und auf der Terrasse willkommen, an der Leine.',
            'Gruppen ab 15 Personen: Fragen Sie nach unseren Gruppenmenüs.',
            'Unsere Speisekarte ist auf Niederländisch. Fragen Sie unser Team.',
          ],
        },
      ],
      faq: [
        { q: 'Wo finde ich Sie?', a: 'Strandweg 17-17A, 2586 JK Scheveningen (Den Haag). Am Boulevard, direkt unter dem Kurhaus.' },
        { q: 'Muss ich reservieren?', a: 'Nicht immer, aber am Wochenende, in den Ferien und an sonnigen Tagen ist es klug. Online reservieren oder anrufen: +31 70 354 78 74.' },
      ],
      cta: { h2: 'Tisch reservieren', text: 'Online in einer Minute reservieren, oder rufen Sie uns an: +31 70 354 78 74.' },
    },
    {
      slug: 'fr', lang: 'fr', nav: 'Français',
      title: 'Crêpes hollandaises à Scheveningen | ’t Pannekoekenhuisje',
      description: 'Crêpes hollandaises sur le boulevard de Scheveningen, sous le Kurhaus. Tous les jours 10h–20h. Petit-déjeuner jusqu’à 12h, menu enfant, terrasse face à la mer.',
      pre: 'Crêpes hollandaises à',
      tagline: 'Sur le boulevard, juste sous le Kurhaus. Terrasse face à la mer.',
      hero: { src: gevel, alt: 'Façade de ’t Pannekoekenhuisje Scheveningen avec l’enseigne au néon rouge et la vache rouge et blanche' },
      blocks: [
        {
          h2: 'Bienvenue chez ’t Pannekoekenhuisje',
          p: [
            'Chaque jour, nous préparons des pannenkoeken, les grandes crêpes hollandaises traditionnelles, sur le boulevard de Scheveningen, juste sous le Kurhaus. Sucrées ou salées, en taille enfant et aussi sans gluten.',
            'Installez-vous à l’intérieur avec vue sur la mer, ou dehors sur notre terrasse. La terrasse est ouverte toute l’année, couverte et chauffée si nécessaire.',
          ],
        },
        {
          h2: 'Bon à savoir',
          p: [],
          list: [
            'Ouvert tous les jours de 10h00 à 20h00. La cuisine ferme à 19h30.',
            'Petit-déjeuner jusqu’à 12h00. Déjeuner et dîner à partir de 12h00.',
            'Menu enfant (jusqu’à 12 ans) et chaque crêpe en taille enfant. Coin jeux pour les enfants.',
            'Crêpes sans lait, sans œuf, sans gluten et véganes. Dites-le-nous à la commande.',
            'Les chiens sont les bienvenus à l’intérieur et en terrasse, tenus en laisse.',
            'Groupes à partir de 15 personnes : demandez nos menus de groupe.',
            'Notre carte est en néerlandais. Notre équipe vous aide volontiers.',
          ],
        },
      ],
      faq: [
        { q: 'Où êtes-vous ?', a: 'Strandweg 17-17A, 2586 JK Scheveningen (La Haye). Sur le boulevard, juste sous le Kurhaus.' },
        { q: 'Faut-il réserver ?', a: 'Pas toujours, mais c’est conseillé le week-end, pendant les vacances et par beau temps. Réservez en ligne ou appelez le +31 70 354 78 74.' },
      ],
      cta: { h2: 'Réserver une table', text: 'Réservez en ligne en une minute, ou appelez-nous au +31 70 354 78 74.' },
    },
  ],
  noordwijk: [
    {
      slug: 'ontbijt', lang: 'nl', nav: 'Ontbijt',
      title: 'Ontbijten in Noordwijk aan Zee | ’t Pannekoekenhuisje',
      description: 'Ontbijten aan de boulevard van Noordwijk aan Zee. Elke dag tot 12:00 uur: Engels ontbijt, roerei, croissants of “The Hangover” pannenkoek.',
      pre: 'Ontbijten in',
      tagline: 'Elke dag ontbijt tot 12:00 uur, aan de boulevard.',
      hero: { src: bestek, alt: 'Bestek in een kraftpapieren zakje met het logo van ’t Pannekoekenhuisje op een houten tafel' },
      blocks: [
        {
          h2: 'Ontbijt aan de boulevard',
          p: [
            'Begin je dag in Noordwijk met een ontbijt aan de boulevard, op een steenworp van het strand. Binnen bij de grote ramen of buiten op het terras met zicht op de duinen.',
            'Elke dag serveren we ontbijt tot 12:00 uur. Kies een Engels ontbijt, een continentaal ontbijt met croissant, roerei met toast of meteen een pannenkoek: “The Hangover” met spek, kaas, worstjes en twee gebakken eieren.',
            'Daarna ben je welkom voor de lunch, met hartige pannenkoeken, broodjes, salades en poffertjes.',
          ],
        },
        {
          h2: 'Makkelijk parkeren',
          p: ['Je parkeert voor de deur of in de parkeergarage. Je hond is welkom, binnen en op het terras.'],
        },
      ],
      menu: { h2: 'Het ontbijtmenu', intro: 'Tot 12:00 uur. Prijzen in euro’s.', refs: [{ section: 'Ontbijt' }] },
      faq: [
        { q: 'Tot hoe laat kan ik ontbijten?', a: 'Elke dag tot 12:00 uur. Daarna serveren we lunch en diner.' },
        { q: 'Moet ik reserveren voor het ontbijt?', a: 'Niet altijd, maar wel slim in het weekend, in de vakanties en op mooie dagen. Reserveer online of bel 071 361 68 50.' },
        dieet,
      ],
      cta: { h2: 'Reserveer je ontbijttafel', text: 'Zeker van een plek? Reserveer online of bel 071 361 68 50.' },
    },
    {
      slug: 'kinderen', lang: 'nl', nav: 'Kinderen en kinderfeestjes',
      title: 'Kindvriendelijk restaurant Noordwijk | Kinderfeestjes',
      description: 'Pannenkoeken eten met kinderen in Noordwijk aan Zee: kindermenu met cadeautje, elke pannenkoek in kinderformaat, kinderhoek en kinderfeestjes.',
      pre: 'Pannenkoeken eten met kinderen in',
      tagline: 'Kinderhoek, kindermenu met cadeautje en kinderfeestjes. Aan de duinen.',
      hero: { src: aardbeien, alt: 'Pannenkoek met verse aardbeien en poedersuiker', position: '40% 50%' },
      blocks: [
        {
          h2: 'Een kindvriendelijk restaurant aan de duinen',
          p: [
            'Uitgespeeld in de duinen of op het strand? Sluit de dag af met pannenkoeken. Ons restaurant ligt aan de boulevard van Noordwijk aan Zee en is helemaal ingericht op gezinnen.',
            'Kinderen kiezen uit het kindermenu (tot 12 jaar), met een cadeautje bij elk kindermenu. Elke pannenkoek van de kaart kan ook in kinderformaat. Van stroop en poedersuiker tot vers fruit.',
          ],
        },
        {
          h2: 'Kinderhoek',
          p: ['In de kinderhoek liggen kleurplaten klaar. De kinderen vermaken zich, jij eet in alle rust.'],
        },
        {
          h2: 'Kinderfeestje in Noordwijk',
          p: [
            'Vier de verjaardag van je kind bij ons. De kinderen versieren hun eigen pannenkoeken met toppings, van fruit en hagelslag tot stroop en poedersuiker. Ze eten onbeperkt pannenkoeken en drinken onbeperkt limonade.',
            'Het kinderverjaardagsarrangement is te reserveren vanaf 15 personen. De prijs is op aanvraag.',
          ],
        },
      ],
      menu: { h2: 'Het kindermenu', intro: 'Tot 12 jaar. Elke pannenkoek van de kaart kan ook in kinderformaat.', refs: [{ section: 'Kindermenu' }] },
      faq: [
        { q: 'Vanaf hoeveel kinderen kan ik een kinderfeestje boeken?', a: 'Het kinderverjaardagsarrangement is te reserveren vanaf 15 personen. Voor kleinere groepen kun je gewoon een tafel reserveren.' },
        { q: 'Kan ik parkeren?', a: 'Ja, voor de deur en in de parkeergarage.' },
        dieet,
      ],
      cta: { h2: 'Plan je bezoek of feestje', text: 'Reserveer een tafel online. Voor een kinderfeestje bel of mail je ons, dan denken we mee.' },
    },
    {
      slug: 'groepen', lang: 'nl', nav: 'Groepen en arrangementen',
      title: 'Groepen en arrangementen Noordwijk | ’t Pannekoekenhuisje',
      description: 'Met een groep uit eten in Noordwijk aan Zee. Pannenkoekenarrangementen vanaf 15 personen voor scholen, sportclubs, families en bedrijfsuitjes.',
      pre: 'Groepen en feesten in',
      tagline: 'Arrangementen vanaf 15 personen, aan de boulevard van Noordwijk.',
      hero: { src: interieur, alt: 'Eetzaal met houten tafels, cognackleurige stoelen en grote ramen' },
      blocks: [
        {
          h2: 'Iets te vieren?',
          p: [
            'Koffietafel, high tea, bedrijfsuitje, brunch met vrienden of een familiediner: bij ons eet je samen pannenkoeken in een ontspannen sfeer aan zee. Onze afgeschermde ruimtes zijn ook geschikt voor vrijgezellenfeesten en kinderpartijtjes.',
            'Alle arrangementen zijn te reserveren vanaf 15 personen. We richten een deel van het restaurant speciaal voor jullie in. De prijs is op aanvraag.',
          ],
        },
        { h2: 'Onze arrangementen', p: [], list: arrangementen('Noordwijk') },
        {
          h2: 'Zo regel je het',
          p: ['Bel of mail ons met de datum, het aantal personen en het arrangement dat je zoekt. We sturen je een voorstel met prijs. Parkeren kan voor de deur en in de parkeergarage.'],
        },
      ],
      cta: { h2: 'Vraag een arrangement aan', text: 'Bel 071 361 68 50 of mail ons. We denken graag mee.' },
    },
    {
      slug: 'terras', lang: 'nl', nav: 'Terras en honden',
      title: 'Restaurant met terras in Noordwijk aan Zee | Honden welkom',
      description: 'Terras aan de boulevard van Noordwijk aan Zee met zicht op de duinen. Het hele jaar open, overdekt en verwarmd als het nodig is. Honden welkom.',
      pre: 'Terras aan de duinen in',
      tagline: 'Het hele jaar open, met zicht op de duinen en de boulevard.',
      hero: { src: terrasNw, alt: 'Terras met rieten stoelen en rood-wit geruite kussens' },
      blocks: [
        {
          h2: 'Eten met uitzicht',
          p: [
            'Vanaf ons terras kijk je uit over de duinen en de boulevard van Noordwijk. Kom ontbijten, lunchen, dineren of gewoon een kop koffie drinken in de zon.',
            'Het terras is het hele jaar open. Als het nodig is, is het overdekt en verwarmd. We serveren buiten met evenveel aandacht als binnen.',
          ],
        },
        hondNl('Er staat altijd een bakje vers water klaar.'),
      ],
      faq: [
        { q: 'Kan ik op het terras zitten als het koud is?', a: 'Ja. Het terras is het hele jaar open en wordt overdekt en verwarmd als het nodig is.' },
        { q: 'Mag mijn hond mee?', a: 'Ja, binnen en op het terras, ongeacht de grootte. Graag aangelijnd en op de grond.' },
        { q: 'Kan ik parkeren?', a: 'Ja, voor de deur en in de parkeergarage.' },
      ],
      cta: { h2: 'Reserveer een plek op het terras', text: 'Op mooie dagen is het druk. Reserveer online, of bel 071 361 68 50.' },
    },
    {
      slug: 'en', lang: 'en', nav: 'English',
      title: 'Dutch pancakes in Noordwijk aan Zee | ’t Pannekoekenhuisje',
      description: 'Dutch pancake restaurant on the boulevard of Noordwijk aan Zee. Open daily 10:00–20:00. Breakfast until 12:00, kids menu, terrace facing the dunes.',
      pre: 'Dutch pancakes in',
      tagline: 'On the boulevard of Noordwijk aan Zee, a stone’s throw from the beach.',
      hero: { src: interieur, alt: 'Dining room of ’t Pannekoekenhuisje Noordwijk with wooden tables and large windows' },
      blocks: [
        {
          h2: 'Welcome to ’t Pannekoekenhuisje',
          p: [
            'We bake traditional Dutch pancakes every day on the boulevard of Noordwijk aan Zee, a stone’s throw from the beach. Sweet or savoury, in kids’ size and also gluten-free.',
            'Our terrace looks out over the dunes and is open all year, covered and heated when needed.',
          ],
        },
        {
          h2: 'Good to know',
          p: [],
          list: [
            'Open every day from 10:00 to 20:00. The kitchen closes at 19:30.',
            'Breakfast until 12:00. Lunch and dinner from 12:00.',
            'Kids menu (up to 12 years) with a small gift. Every pancake in kids’ size. Kids corner with colouring pages.',
            'Pancakes without milk, without egg, gluten-free and vegan. Tell us when you order.',
            'Dogs are welcome inside and on the terrace, on a lead.',
            'Parking in front of the restaurant and in the car park.',
            'Our menu is in Dutch. Ask our staff for help.',
          ],
        },
      ],
      faq: [
        { q: 'Where are you?', a: 'Koningin Wilhelmina Boulevard 15A/B, 2202 GT Noordwijk aan Zee. On the boulevard, close to the beach.' },
        { q: 'Do I need to book?', a: 'Not always, but it is smart on weekends, during holidays and on sunny days. Book online or call +31 71 361 68 50.' },
      ],
      cta: { h2: 'Book a table', text: 'Book online in a minute, or call us at +31 71 361 68 50.' },
    },
    {
      slug: 'de', lang: 'de', nav: 'Deutsch',
      title: 'Pfannkuchen in Noordwijk aan Zee | ’t Pannekoekenhuisje',
      description: 'Holländische Pfannkuchen am Boulevard von Noordwijk aan Zee. Täglich 10–20 Uhr. Frühstück bis 12 Uhr, Kindermenü, Terrasse mit Dünenblick, Parkplätze.',
      pre: 'Pfannkuchen essen in',
      tagline: 'Am Boulevard von Noordwijk aan Zee, nur wenige Schritte vom Strand.',
      hero: { src: interieur, alt: 'Gastraum von ’t Pannekoekenhuisje Noordwijk mit Holztischen und großen Fenstern' },
      blocks: [
        {
          h2: 'Willkommen bei ’t Pannekoekenhuisje',
          p: [
            'Wir backen jeden Tag traditionelle holländische Pfannkuchen am Boulevard von Noordwijk aan Zee, nur wenige Schritte vom Strand. Süß oder herzhaft, in Kindergröße und auch glutenfrei.',
            'Unsere Terrasse blickt auf die Dünen und ist das ganze Jahr geöffnet, bei Bedarf überdacht und beheizt.',
          ],
        },
        {
          h2: 'Gut zu wissen',
          p: [],
          list: [
            'Täglich geöffnet von 10:00 bis 20:00 Uhr. Die Küche schließt um 19:30 Uhr.',
            'Frühstück bis 12:00 Uhr. Mittag- und Abendessen ab 12:00 Uhr.',
            'Kindermenü (bis 12 Jahre) mit kleinem Geschenk. Jeder Pfannkuchen auch in Kindergröße. Kinderecke mit Malvorlagen.',
            'Pfannkuchen ohne Milch, ohne Ei, glutenfrei und vegan. Sagen Sie es uns bei der Bestellung.',
            'Hunde sind drinnen und auf der Terrasse willkommen, an der Leine.',
            'Parkplätze vor der Tür und im Parkhaus.',
            'Unsere Speisekarte ist auf Niederländisch. Fragen Sie unser Team.',
          ],
        },
      ],
      faq: [
        { q: 'Wo finde ich Sie?', a: 'Koningin Wilhelmina Boulevard 15A/B, 2202 GT Noordwijk aan Zee. Am Boulevard, nahe am Strand.' },
        { q: 'Muss ich reservieren?', a: 'Nicht immer, aber am Wochenende, in den Ferien und an sonnigen Tagen ist es klug. Online reservieren oder anrufen: +31 71 361 68 50.' },
      ],
      cta: { h2: 'Tisch reservieren', text: 'Online in einer Minute reservieren, oder rufen Sie uns an: +31 71 361 68 50.' },
    },
    {
      slug: 'fr', lang: 'fr', nav: 'Français',
      title: 'Crêpes hollandaises à Noordwijk | ’t Pannekoekenhuisje',
      description: 'Crêpes hollandaises sur le boulevard de Noordwijk aan Zee. Tous les jours 10h–20h. Petit-déjeuner jusqu’à 12h, menu enfant, terrasse face aux dunes.',
      pre: 'Crêpes hollandaises à',
      tagline: 'Sur le boulevard de Noordwijk aan Zee, à deux pas de la plage.',
      hero: { src: interieur, alt: 'Salle de ’t Pannekoekenhuisje Noordwijk avec tables en bois et grandes fenêtres' },
      blocks: [
        {
          h2: 'Bienvenue chez ’t Pannekoekenhuisje',
          p: [
            'Chaque jour, nous préparons des pannenkoeken, les grandes crêpes hollandaises traditionnelles, sur le boulevard de Noordwijk aan Zee, à deux pas de la plage. Sucrées ou salées, en taille enfant et aussi sans gluten.',
            'Notre terrasse donne sur les dunes et est ouverte toute l’année, couverte et chauffée si nécessaire.',
          ],
        },
        {
          h2: 'Bon à savoir',
          p: [],
          list: [
            'Ouvert tous les jours de 10h00 à 20h00. La cuisine ferme à 19h30.',
            'Petit-déjeuner jusqu’à 12h00. Déjeuner et dîner à partir de 12h00.',
            'Menu enfant (jusqu’à 12 ans) avec un petit cadeau. Chaque crêpe en taille enfant. Coin enfants avec coloriages.',
            'Crêpes sans lait, sans œuf, sans gluten et véganes. Dites-le-nous à la commande.',
            'Les chiens sont les bienvenus à l’intérieur et en terrasse, tenus en laisse.',
            'Parking devant le restaurant et dans le parking couvert.',
            'Notre carte est en néerlandais. Notre équipe vous aide volontiers.',
          ],
        },
      ],
      faq: [
        { q: 'Où êtes-vous ?', a: 'Koningin Wilhelmina Boulevard 15A/B, 2202 GT Noordwijk aan Zee. Sur le boulevard, près de la plage.' },
        { q: 'Faut-il réserver ?', a: 'Pas toujours, mais c’est conseillé le week-end, pendant les vacances et par beau temps. Réservez en ligne ou appelez le +31 71 361 68 50.' },
      ],
      cta: { h2: 'Réserver une table', text: 'Réservez en ligne en une minute, ou appelez-nous au +31 71 361 68 50.' },
    },
  ],
};

export const ui: Record<Lang, { book: string; menu: string; call: string; faq: string; more: string; home: string; inLang: string; ogLocale: string }> = {
  nl: { book: 'Reserveer een tafel', menu: 'Bekijk de menukaart', call: 'Bel', faq: 'Veel gestelde vragen', more: 'Meer bij ons', home: 'Home', inLang: 'nl-NL', ogLocale: 'nl_NL' },
  en: { book: 'Book a table', menu: 'View the menu (Dutch)', call: 'Call', faq: 'Questions', more: 'More', home: 'Home', inLang: 'en', ogLocale: 'en_GB' },
  de: { book: 'Tisch reservieren', menu: 'Speisekarte (Niederländisch)', call: 'Anrufen', faq: 'Fragen', more: 'Mehr', home: 'Startseite', inLang: 'de', ogLocale: 'de_DE' },
  fr: { book: 'Réserver une table', menu: 'Voir la carte (néerlandais)', call: 'Appeler le', faq: 'Questions', more: 'Plus', home: 'Accueil', inLang: 'fr', ogLocale: 'fr_FR' },
};
