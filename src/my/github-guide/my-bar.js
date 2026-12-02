// =====================================================================
// SAFE TO EDIT
// Your own version of the bar: The bar at the end of the belt.
//
// This file is yours. Updates from the original never change anything
// in src/my/, so your changes stay when you fetch a new delivery.
//
// Text between quotes ('like this') is shown on the page. Change it freely.
// Keep the quotes, the commas at the end of lines and the brackets.
// If you remove a line, the page uses the standard value instead.
// If something breaks, "npm run check" tells you which line to look at.
// =====================================================================

export default {
  // The name on the sign.
  name: 'Baren vid bältets ände',

  // Today's special. Empty for now: write something between the quotes.
  specialOfTheDay: '',

  // One line per row on the sign: days, then time.
  openingHours: [
    { days: 'Måndag–fredag', time: '18.00–03.00 stationstid' },
    { days: 'Lördag–söndag', time: 'Hela skiftet' },
  ],

  // The menu board. Copy a { ... } block to add a dish.
  menu: [
    {
      name: 'Kometsvans',
      description: 'Gnistrande och iskall. Lämnar en lång eftersmak.',
      price: '42 kredit',
    },
    {
      name: 'Svart hål',
      description: 'Kaffe som aldrig tar slut. Ingen vet varför.',
      price: '30 kredit',
    },
    {
      name: 'Asteroidmacka',
      description: 'Hård på utsidan. Hård på insidan också.',
      price: '55 kredit',
    },
    {
      name: 'Syrgasbubbel',
      description: 'Gratis. Vi rekommenderar det starkt.',
      price: '0 kredit',
    },
  ],
};
// test
