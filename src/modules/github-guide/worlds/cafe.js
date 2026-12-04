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

  // What the host says. The code picks one (see ../hosts/host-line.js):
  // the last thing that happened decides. Each mission has an opening
  // line, each thing the app sees in Git or in the participant's file
  // has a line, and party is when every mission in the world is done.
  lines: {
    missions: [
      'Välkommen! Det här är första gången vi ses. För dig, i alla fall. Jag har sett fram emot det.',
      'Första skiftet! En av mina favoritdagar, och jag har varit med om väldigt många dagar.',
      'En egen branch är en egen tidslinje. Pröva vad du vill, huvudspåret väntar precis där du lämnade det.',
      'I dag ska något gå fel med flit. Det fina med Git är att man alltid hittar tillbaka.',
      'Två specialer, samma tavla, samma ögonblick! Det kallas konflikt. Spännande! Du får välja vilken som gäller.',
    ],
    fork: 'En kopia av hela kaféet, med all historia i! Nu finns det två. Underbart.',
    pages: 'Din sida är ute i världen! Byggd automagiskt. Jag älskar det ordet. Det har jag alltid gjort, och det kommer jag alltid att göra.',
    commit: 'Sparat! Ögonblicket finns kvar nu, hur mycket tiden än snurrar.',
    push: 'Skickat till GitHub! Nu finns ögonblicket på två ställen samtidigt. Mitt favoritsätt att finnas.',
    branch: 'En ny tidslinje! Huvudspåret fortsätter som om ingenting har hänt.',
    merge: 'Två tidslinjer flöt ihop. Det händer oftare än man tror.',
    pull: 'Du har hämtat det som hänt på GitHub. Nu är din dator ikapp. Det är skönt att vara ikapp.',
    revert: 'Ångrat, och ändå finns allt kvar i historiken. Inget ögonblick går förlorat. Fantastiskt, eller hur?',
    solved: 'Två tidslinjer ville olika saker, och du valde. Precis så ska en paradox lösas.',
    special: 'Ny special! Jag smakade den i morgon. Den var precis så god som jag hoppades.',
    menu: 'Menyn har ändrats! Varje ny rätt är ett nytt litet ögonblick att minnas.',
    sign: 'En ny skylt! Fast härifrån sett har det alltid hetat så.',
    missingHours: 'Vi har öppet i går. Och kanske i morgon. Skriv in en tid, vilken som helst, så bläddrar jag fram till den.',
    missingSpecial: 'Dagens special serverades för tre dagar sedan. Eller om tre dagar. Kan du bestämma vilken?',
    allGood: 'Allt är perfekt! Det har det alltid varit. Det kommer det att ha varit.',
    party: 'Alla uppdrag klara! Det här är ett av mina favoritögonblick, och nu fick jag uppleva det med dig.',
  },
};
