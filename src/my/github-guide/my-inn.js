// =====================================================================
// SAFE TO EDIT
// Your own version of the inn: The Half Dragon Inn.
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
  name: 'Värdshuset Halva Draken',

  // Today's special. Empty for now: write something between the quotes.
  specialOfTheDay: '',

  // One line per row on the sign: days, then time.
  openingHours: [
    { days: 'Varje dag', time: 'Från tuppens första gal' },
    { days: 'Varje natt', time: 'Till sista visan är sjungen' },
  ],

  // The menu board. Copy a { ... } block to add a dish.
  menu: [
    {
      name: 'Drakens andedräkt',
      description: 'Stark soppa. Mycket stark. Riddare har gråtit.',
      price: '8 silvermynt',
    },
    {
      name: 'Riddarens tröst',
      description: 'Varm mjölk med honung, för den som förlorat en duell.',
      price: '3 silvermynt',
    },
    {
      name: 'Trollets frukost',
      description: 'Bröd, ost och en sten. Stenen äter du inte.',
      price: '5 silvermynt',
    },
    {
      name: 'Elixir av okänt ursprung',
      description: 'Hittades i källaren. Smakar lila.',
      price: '12 silvermynt',
    },
  ],
};
