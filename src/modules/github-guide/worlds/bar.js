// =====================================================================
// World: The bar at the end of the belt
//
// The standard values for this world. The participant's own file,
// src/my/github-guide/my-bar.js, overrides name, specialOfTheDay,
// openingHours and menu. If a field is missing or broken there, the
// value from this file is used instead.
// =====================================================================

export default {
  // Used by the code to find this world, in class names, file names
  // and branch names. Do not change.
  id: 'bar',

  // The short name on the world switcher in the top bar. The participant's
  // file can rename the sign, but the switcher keeps this name.
  label: 'Baren',

  name: 'Baren vid bältets ände',

  tagline: 'Sista stoppet före ingenting. Vi har varmt kaffe och kall syrgas.',

  host: {
    name: 'SERV-7',
    role: 'Servicebot. I tjänst sedan längre än någon minns.',
  },

  specialOfTheDay: '',

  openingHours: [
    { days: 'Måndag–fredag', time: '18.00–03.00 stationstid' },
    { days: 'Lördag–söndag', time: 'Hela skiftet' },
  ],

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

  // What the host says. The code picks one depending on what is missing.
  lines: {
    missingHours: 'Jag har noterat att öppettiderna saknas. Jag är inte arg. Bara besviken.',
    missingSpecial: 'Dagens special: ingenting. Igen. Gästerna stirrar på mig. Jag har inga ögonlock, så jag stirrar tillbaka.',
    allGood: 'Allt är på plats. Det är ovanligt. Jag misstänker ett fel i mina sensorer.',
  },
};
