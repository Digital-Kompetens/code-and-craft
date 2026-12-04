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

  // What the host says. The code picks one (see ../hosts/host-line.js):
  // the last thing that happened decides. Each mission has an opening
  // line, each thing the app sees in Git or in the participant's file
  // has a line, and party is when every mission in the world is done.
  lines: {
    missions: [
      'Ny ägare registrerad. Jag följer med i köpet. Jag följer med i alla köp.',
      'Första skiftet. Jag har förberett mig genom att stå här. Det är min specialitet.',
      'En egen branch. Där kan du testa saker utan att gästerna ser. Jag önskar att jag hade en sådan för mina skämt.',
      'I dag ska något gå fel med flit. Äntligen en plan jag förstår.',
      'Två förslag till dagens special. Mina kretsar kan bara visa ett. Du får avgöra.',
    ],
    fork: 'Kopia skapad. Jag är också en kopia. SERV-1 till 6 finns någonstans. Vi hörs inte.',
    pages: 'Sidan är publicerad. Automagiskt, som det heter. Det är en workflow, men jag säger automagiskt ändå.',
    commit: 'Commit sparad i loggen. Jag har läst den två gånger. Den håller.',
    push: 'Uppskickat till GitHub. Nu finns det på två ställen. Jag gillar backuper.',
    branch: 'Ny branch. Huvudspåret märker ingenting. Jag skvallrar inte.',
    merge: 'Sammanslaget. Två historier blev en. Ingen rad gick förlorad, jag har räknat.',
    pull: 'Hämtat från GitHub. Datorn och molnet är överens. Sällsynt lugnt.',
    revert: 'Ångrat med en ny commit. Det gamla finns kvar i historiken. Jag glömmer heller aldrig något.',
    solved: 'Konflikten är löst. Du valde, Git tackar, och jag med.',
    special: 'Ny special registrerad. Gästerna har slutat stirra. Nästan.',
    menu: 'Menyn är uppdaterad. Jag har sparat priserna i mitt minne. Det är stort.',
    sign: 'Ny skylt. Jag har kalibrerat om min hälsningsfras.',
    missingHours: 'Öppettiderna saknas. Gästerna knackar på luftslussen och undrar. Jag svarar "kanske".',
    missingSpecial: 'Dagens special: ingenting. Igen. Gästerna stirrar på mig. Jag har inga ögonlock, så jag stirrar tillbaka.',
    allGood: 'Allt är på plats. Det är ovanligt. Jag misstänker ett fel i mina sensorer.',
    party: 'Alla uppdrag klara. Jag har bytt till festläge. Det ser ut som vanligt läge, fast med hatt.',
  },
};
