// Hiring call (from the owners' Instagram post "Wij zoeken jou!"). One source for the pop-up,
// the homepage block and /werken-bij/. Set `active: false` to switch it off on all sites.
const email = 'info@hetpannekoekenhuisje.nl';
export const vacature = {
  active: true,
  email,
  mailto: `mailto:${email}?subject=${encodeURIComponent('Sollicitatie ’t Pannekoekenhuisje')}`,
  instagram: 'https://www.instagram.com/pannekoekenhuisje/',
};
