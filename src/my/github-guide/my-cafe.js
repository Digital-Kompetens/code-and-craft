// =====================================================================
// SAFE TO EDIT
// Your own version of the café: Café Paradox.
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
  name: 'Kafé Paradox',

  // Today's special. Empty for now: write something between the quotes.
  specialOfTheDay: '',

  // One line per row on the sign: days, then time.
  openingHours: [
    { days: 'Måndag', time: '25.00–07.00' },
    { days: 'I går', time: 'Hela dagen' },
    { days: 'Söndag', time: 'I morgon' },
  ],

  // The menu board. Copy a { ... } block to add a dish.
  menu: [
    {
      name: 'Gårdagens morgonkaffe',
      description: 'Bryggt i morgon, serverat i går. Lagom varmt.',
      price: '4 minuter',
    },
    {
      name: 'Kakan som åt sig själv',
      description: 'Beställ snabbt.',
      price: '7 minuter',
    },
    {
      name: 'Svävande scones',
      description: 'Fånga dem om du kan. Smöret svävar för sig.',
      price: '9 minuter',
    },
    {
      name: 'Te i fel ordning',
      description: 'Först smaken, sedan vattnet, sist koppen.',
      price: '3 minuter',
    },
  ],
};
