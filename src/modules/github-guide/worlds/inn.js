// =====================================================================
// World: The Half Dragon Inn
//
// The standard values for this world. The participant's own file,
// src/my/github-guide/my-inn.js, overrides name, specialOfTheDay,
// openingHours and menu. If a field is missing or broken there, the
// value from this file is used instead.
// =====================================================================

export default {
  // Used by the code to find this world, in class names, file names
  // and branch names. Do not change.
  id: 'inn',

  // The short name on the world switcher in the top bar. The participant's
  // file can rename the sign, but the switcher keeps this name.
  label: 'Värdshuset',

  name: 'Värdshuset Halva Draken',

  tagline: 'Varm mat, kalla drycker och en drake som bara är halv. Fråga inte om andra halvan.',

  host: {
    name: 'Mäster Brokk',
    role: 'Värdshusvärd, skald och självutnämnd hjälte.',
  },

  specialOfTheDay: '',

  openingHours: [
    { days: 'Varje dag', time: 'Från tuppens första gal' },
    { days: 'Varje natt', time: 'Till sista visan är sjungen' },
  ],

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

  // What the host says. The code picks one depending on what is missing.
  lines: {
    missingHours: 'Ve oss! Ingen vet när portarna öppnas! Resenärerna irrar i mörkret och sjunger sorgsna visor!',
    missingSpecial: 'Grytan står tom, kocken gråter och bardens luta har tystnat. Vad blir dagens special, o främling?',
    allGood: 'Hör, hör! Portarna står öppna, grytan puttrar och allt är som det ska. Detta ska bli en visa!',
  },
};
