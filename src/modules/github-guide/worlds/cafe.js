// =====================================================================
// World: Café Paradox
//
// The standard values for this world. The participant's own file,
// src/my/github-guide/my-cafe.js, overrides name, specialOfTheDay,
// openingHours and menu. If a field is missing or broken there, the
// value from this file is used instead.
// =====================================================================

export default {
  // Used by the code to find this world, in class names, file names
  // and branch names. Do not change.
  id: 'cafe',

  // The short name on the world switcher in the top bar. The participant's
  // file can rename the sign, but the switcher keeps this name.
  label: 'Kaféet',

  name: 'Kafé Paradox',

  tagline: 'Kaffet är klart innan du beställer. Tyngdkraften är frivillig.',

  host: {
    name: 'Madame Paradox',
    role: 'Har inte träffat dig än, men minns dig mycket väl.',
  },

  specialOfTheDay: '',

  openingHours: [
    { days: 'Måndag', time: '25.00–07.00' },
    { days: 'I går', time: 'Hela dagen' },
    { days: 'Söndag', time: 'I morgon' },
  ],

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

  // What the host says. The code picks one depending on what is missing.
  lines: {
    missingHours: 'Vi har öppet i går. Och kanske i morgon. Skriv in en tid, vilken som helst, så bläddrar jag fram till den.',
    missingSpecial: 'Dagens special serverades för tre dagar sedan. Eller om tre dagar. Kan du bestämma vilken?',
    allGood: 'Allt är perfekt! Det har det alltid varit. Det kommer det att ha varit.',
  },
};
