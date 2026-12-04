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

  // What the host says. The code picks one (see ../hosts/host-line.js):
  // the last thing that happened decides. Each mission has an opening
  // line, each thing the app sees in Git or in the participant's file
  // has a line, and party is when every mission in the world is done.
  lines: {
    missions: [
      'Här är nyckeln, här är ditt hus, / tänd i spisen och fyll varje krus!',
      'Första kvällen, ljusen brinner, / skriv på tavlan medan tiden rinner!',
      'Ta en egen stig, gå vart du vill, / huvudvägen står kvar och väntar still.',
      'Även hjältar snubblar ibland, / ett misstag ångras med stadig hand.',
      'Två kockar grälar vid grytans kant, / döm du, o värd, vem som har rätt, minsann!',
    ],
    fork: 'Samma ritning, ett nytt hus, / byggt av dig i dagens ljus!',
    pages: 'Skylten hänger ute i världens vind, / byggd automagiskt, snabb som en hind!',
    commit: 'Skrivet i krönikan, svart på vitt, / det du har gjort är för alltid ditt!',
    push: 'Budbäraren red med brevet i hand, / nu vet hela riket, från stad till land!',
    branch: 'En ny stig slingrar sig in i skogen, / huvudvägen väntar, lugn och trogen.',
    merge: 'Två stigar möttes och blev en väg, / det blir en visa om varje steg!',
    pull: 'Nyheter kom från GitHubs land, / nu vet vi samma, hand i hand!',
    revert: 'Ett misstag ångrat med heder och ära, / krönikan minns det, och det är en lära!',
    solved: 'Grälet vid grytan är nu förbi, / du dömde klokt, och nu råder frid!',
    special: 'Hör, hör! På tavlan står kvällens rätt, / kocken slutar gråta, och var gäst blir mätt!',
    menu: 'Ny meny, nya rätter att pröva, / en vers om varje, det ska jag öva!',
    sign: 'En ny skylt över porten hängd, / i generationer blir den känd!',
    missingHours: 'Ingen vet när porten slås upp, / i mörkret irrar en vilsen trupp!',
    missingSpecial: 'Grytan står tom och lutan har tystnat, / vad blir kvällens rätt? Hela salen har lyssnat.',
    allGood: 'Porten står öppen, grytan puttrar varm, / allt är som det ska, och ingen slår larm!',
    party: 'Alla uppdrag klara, upp med flaggorna nu, / denna kväll blir en saga, och hjälten är du!',
  },
};
