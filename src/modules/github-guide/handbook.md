# Handboken: Git och GitHub

## Om handboken

Här står förklaringarna till uppdragen. Avsnitten kommer i samma ordning som du stöter på dem i uppdragen, så du kan läsa uppifrån och ned eller hoppa direkt till det du undrar över. Uppdragen länkar hit.

Huvudtexten förutsätter att du kan grunderna i kod. Resten ligger i rutor som du fäller ut när du vill:

- **Grunderna** förklarar från början. För dig som är ny, eller som har missat något grundläggande. Det händer alla.
- **Samma sak i terminalen** visar kommandot för det som görs med knappar i texten.
- **Mer om …** går djupare, för den som är nyfiken.

Sist i handboken finns lathundar för branchnamn och Git-kommandon, och en tabell över vanliga problem och vad du kan testa.

## Första gången?

Hoppa över det här om du redan har VS Code, Git, Node och ett konto på GitHub.

<details>
<summary>Grunderna: vad är en terminal?</summary>

En terminal är ett fönster där du skriver kommandon i stället för att klicka. Du skriver ett kommando, trycker Enter och får ett svar som text.

Det spelar ingen roll vilken terminal du använder. I VS Code öppnar du den med Terminal → New Terminal, och den hamnar längst ner i fönstret. På Windows går det lika bra med PowerShell och på Mac med programmet Terminal.

Ett kommando som `git --version` betyder: kör programmet `git` och be det skriva ut sin version.

</details>

### Installera

Programmen installeras som vanliga program, med ett installationsprogram från webben. Terminalen behövs bara för att kontrollera att det fungerade.

| Program | Det är | Var | Kontrollera i terminalen |
| --- | --- | --- | --- |
| VS Code | Programmet där du skriver kod | [code.visualstudio.com](https://code.visualstudio.com/) | – |
| Git | Programmet som sparar historiken | [git-scm.com](https://git-scm.com/downloads). På Mac frågar datorn om du vill installera Git första gången du skriver `git` | `git --version` |
| Node | Kör JavaScript utanför webbläsaren. Behövs för att starta och bygga sidan | [nodejs.org](https://nodejs.org/) | `node -v` |

På nodejs.org visar sidan först kommandon för att installera med ett verktyg. Längre ner finns en knapp för installationsprogrammet: Windows Installer (.msi) eller macOS Installer (.pkg). Välj den versionen som heter LTS. Det är den som får uppdateringar längst.

Starta om VS Code när du har installerat något, annars hittar terminalen i VS Code inte det nya programmet.

### Uppdatera en äldre version av Node

Projektet behöver Node 24 eller senare. Versionen står i filen `.nvmrc`. Visar `node -v` ett lägre nummer behöver du uppdatera, och hur beror på hur Node kom in i datorn. Ta reda på det så här:

| Dator | Skriv i terminalen |
| --- | --- |
| Windows (PowerShell) | `Get-Command node` |
| Mac | `which node` |

Står det `fnm` eller `nvm` någonstans i svaret är Node installerat med ett verktyg, och då uppdaterar du med verktyget, till exempel `fnm install 24`. Annars laddar du ner installationsprogrammet från nodejs.org. Det ersätter den gamla versionen.

<details>
<summary>Mer om fnm och nvm</summary>

fnm och nvm är program som installerar Node åt dig och låter dig ha flera versioner samtidigt. Det behövs när olika projekt kräver olika versioner. Filen `.nvmrc` i ett projekt säger vilken version projektet vill ha, och verktyget kan byta till den automatiskt.

Är du ny räcker installationsprogrammet från nodejs.org. Verktygen är bra den dag du har flera projekt.

- fnm, för Windows, Mac och Linux: [github.com/Schniz/fnm](https://github.com/Schniz/fnm)
- nvm, för Mac och Linux: [github.com/nvm-sh/nvm](https://github.com/nvm-sh/nvm)
- nvm-windows, en egen variant för Windows: [github.com/coreybutler/nvm-windows](https://github.com/coreybutler/nvm-windows)

</details>

### Skapa ett konto på GitHub

Gå till [github.com](https://github.com/) och välj Sign up.

Använd en annan e-postadress än Outlook eller Hotmail. Sedan september 2026 går det inte att skapa nya konton med de adresserna, eftersom de har använts för bedrägerier. Du får då felet "Email domain could not be verified". Konton som redan finns fungerar som vanligt.

Användarnamnet syns i adressen till allt du gör, till exempel `https://github.com/ANVÄNDARNAMN`. Det är också det du visar en arbetsgivare när du söker jobb, så välj något du är bekväm med i ett arbetsliv. Det går att byta senare under Settings → Account, men gamla länkar kan sluta fungera.

### Berätta för Git vem du är

Git skriver ett namn och en e-postadress i varje commit. Du ställer in dem en gång per dator, i terminalen:

```bash
git config --global user.name "Ditt namn"
git config --global user.email "din-adress"
```

Allt i ett publikt repo syns för alla, även e-postadressen i varje commit. Vill du inte visa din riktiga adress kan du använda den adress GitHub ger dig. Den står under Settings → Emails och slutar på `@users.noreply.github.com`.

Adressen är också det som kopplar en commit till ditt konto på GitHub. Är den en av adresserna på ditt konto (eller noreply-adressen) visar GitHub din bild och ditt användarnamn vid commiten. Annars står bara namnet där, utan länk.

**Se vad Git har för uppgifter om dig:**

| Var | Så ser du det |
| --- | --- |
| Terminalen | `git config user.name` och `git config user.email` |
| En commit i terminalen | `git log` visar raden `Author: Namn <adress>` |
| En commit i VS Code | Håll muspekaren över en commit i Source Control Graph |
| En commit på GitHub | Fliken Commits i repot, med bild och namn vid varje commit |

## Git och GitHub

**Git** är ett program på din dator. Det sparar historiken för en mapp: varje gång du gör en commit sparar Git ett läge av alla filer, med en beskrivning. Du kan gå tillbaka till vilket läge som helst. Git fungerar utan internet och utan konto.

**GitHub** är en webbtjänst där man lägger Git-projekt, så att andra kan se dem och arbeta i dem. Där finns också sådant som Git inte har: pull requests, issues, Actions och Pages.

Ett projekt med Git kallas ett **repo** (repository). Samma repo kan finnas på GitHub och på din dator samtidigt. Det är du som bestämmer när de två ska bli likadana, med push och pull.

| Git (på din dator) | GitHub (på webben) |
| --- | --- |
| commit, branch, merge, revert | pull request, fork, issues |
| fungerar utan internet | behöver internet och ett konto |
| VS Code och terminalen pratar med Git | du använder GitHub i webbläsaren |

## Konto och 2FA

2FA står för two-factor authentication, tvåfaktorsautentisering på svenska. Det betyder att du loggar in med två saker: lösenordet och en kod från något du har, till exempel en app i mobilen. Den som kommer över ditt lösenord kommer ändå inte in.

GitHub kräver 2FA av konton som bidrar med kod. Du får ett mejl när det gäller dig, och sedan 45 dagar på dig. Därefter kan du skjuta upp det en dag i taget i högst en vecka, och sedan kommer du inte in förrän 2FA är på. Slå på det direkt, så blir du inte avbruten senare.

1. Gå till Settings → Password and authentication → Enable two-factor authentication.
2. Välj en app som ger koder, till exempel Microsoft Authenticator eller Google Authenticator, och skanna koden på skärmen.
3. Ladda ner återställningskoderna (recovery codes) och spara dem på ett säkert ställe. De är din väg in om du tappar bort mobilen.

De första 28 dagarna efter att du har slagit på 2FA kontrollerar GitHub att det fungerar. Har du inte loggat in med 2FA under den tiden ber GitHub om det på dag 28.

Git tar inte emot ditt lösenord. Första gången du skickar något till GitHub från VS Code öppnas webbläsaren, och du loggar in där. Sedan kommer datorn ihåg det.

## Fork

En **fork** är din egen kopia av någon annans repo, på GitHub. Den är kopplad till originalet.

Du gör en fork med knappen Fork uppe till höger på repots sida. På sidan Create a new fork:

- Owner: ditt konto.
- Repository name: låt namnet vara som det är.
- Copy the `main` branch only: låt rutan vara ikryssad.

Det finns fler sätt att ta del av någon annans kod:

| Sätt | Eget repo på GitHub | Kan hämta uppdateringar från originalet | Kan föreslå ändringar till originalet |
| --- | --- | --- | --- |
| Fork | Ja | Ja | Ja |
| Clone av originalet | Nej. Du kan pusha bara om ägaren bjuder in dig som collaborator | Ja | Nej |
| Mall (Use this template) | Ja | Nej | Nej |
| Zip (Code → Download ZIP) | Nej, bara filerna, utan Git | Nej | Nej |

**Fork är det enda sättet som ger båda.** Du får ett eget repo på GitHub, där du kan pusha, få en egen sida med Pages och göra pull requests. Och du har kvar kopplingen till originalet, så du kan hämta uppdateringar när de kommer.

Med en clone av originalet kan du hämta uppdateringar, men du kan inte skicka upp något, eftersom repot inte är ditt. Med en mall får du ett eget repo, men ingen koppling till originalet. Där kommer inga uppdateringar.

I många team gör alla clone av samma repo och arbetar i det tillsammans. Då har ägaren bjudit in dem som collaborators, och de får pusha. Fork används när man inte är inbjuden, till exempel i öppen källkod eller här.

## Actions och Pages

**Actions** är automatik på GitHub. Du skriver ner vad som ska hända och när, och GitHub kör det på sina egna datorer. En sådan beskrivning heter en **workflow** och ligger i mappen `.github/workflows/`.

En workflow kan starta när någon pushar, när en pull request öppnas, på en viss tid eller när du klickar på en knapp. Vanliga exempel:

- **Tester körs vid varje push och pull request.** Går ett test sönder syns det direkt, innan ändringen kommer in i `main` och ut till dem som använder sidan.
- **Sidan byggs och publiceras** när något kommer in i `main`. Det är vad workflowen `deploy.yml` gör i det här projektet.

Actions är gratis för publika repon.

**Pages** visar en webbsida direkt från ett repo. Din sida får adressen `https://ANVÄNDARNAMN.github.io/code-and-craft/`.

I en fork är Actions avstängt från början, så att ingen workflow startar innan du vet vad den gör. Så här slår du på det:

1. Öppna fliken Actions i din fork och klicka på "I understand my workflows, go ahead and enable them".
2. Gå till Settings → Pages. Under Build and deployment väljer du Source: GitHub Actions.
3. Gå tillbaka till fliken Actions, välj "Deploy to GitHub Pages" och klicka Run workflow.

En körning tar ett par minuter. Under tiden visar fliken Actions en gul cirkel som snurrar. En grön bock betyder att sidan är publicerad, ett rött kryss att något gick fel. Klicka på körningen för att se vad.

**Varför syns inte min ändring på sidan?** Sidan visar bara det som finns i `main` på GitHub. En ändring syns när den har gått igenom commit, kommit upp till GitHub och kommit in i `main`, och när Actions är klar.

## Clone

En **clone** är en kopia av ett repo från GitHub på din dator, med hela historiken. Du gör clone av **din egen fork**, inte av originalet. Då är kopian på din dator kopplad till din fork, och det du skickar upp hamnar där.

1. På din forks sida: klicka på den gröna knappen Code och kopiera adressen under HTTPS.
2. I VS Code: öppna Command Palette (Ctrl+Shift+P, på Mac Cmd+Shift+P), skriv Git: Clone och klistra in adressen.
3. Välj var på datorn projektet ska ligga. Git skapar en mapp som heter `code-and-craft` där.
4. Välj Open när VS Code frågar.

VS Code arbetar alltid i en mapp, och den mappen är projektet. Filerna syns till vänster, och terminalen i VS Code startar i samma mapp. Stänger du VS Code öppnar du projektet igen med File → Open Folder och mappen `code-and-craft`.

### Starta sidan på din dator

Öppna terminalen i VS Code (Terminal → New Terminal) och skriv:

```bash
npm install
npm run dev
```

`npm install` hämtar projektets **beroenden** (dependencies): kod som andra har skrivit och som projektet bygger på. Listan står i filen `package.json`, och koden hamnar i mappen `node_modules`. Det här projektet använder bland annat:

- `react`, som bygger sidan av komponenter, små delar som skylten och menyn.
- `vite`, som startar sidan på din dator och bygger den färdiga sidan.

I andra projekt är det vanligt med beroenden för till exempel datum och tider eller för att byta mellan sidor. Du behöver bara köra `npm install` första gången och när listan har ändrats. Mappen `node_modules` följer inte med till GitHub, eftersom den kan skapas igen när som helst.

`npm run dev` startar sidan och visar en adress, oftast `http://localhost:5173`. Öppna den i webbläsaren. Sidan uppdateras varje gång du sparar en fil. Du stoppar den med Ctrl+C i terminalen.

<details>
<summary>Samma sak i terminalen</summary>

```bash
git clone https://github.com/ANVÄNDARNAMN/code-and-craft.git
cd code-and-craft
code .
```

`cd` betyder att gå in i en mapp. `code .` öppnar mappen du står i med VS Code.

</details>

## Din fil i src/my

Dina egna filer ligger i `src/my/github-guide/`: `my-bar.js`, `my-inn.js` och `my-cafe.js`, en för varje värld. Där ändrar du skylten, specialen, menyn och öppettiderna. Uppdateringar från originalet rör aldrig den mappen, så det du skriver där får vara kvar.

Blir det fel visar webbläsaren en röd ruta. Det är nästan alltid ett citattecken eller ett kommatecken som saknas. Skriv `npm run check` i terminalen, så får du veta vilken fil och vilken rad det gäller. Inget är förstört: rätta raden och spara.

<details>
<summary>Grunderna: strängar och kommentarer</summary>

En **sträng** är text inom citattecken. Den syns på sidan:

```js
specialOfTheDay: 'Kardemummabulle',
```

Ändra texten mellan citattecknen, men låt citattecknen och kommatecknet i slutet av raden vara kvar. Kommatecknet skiljer raden från nästa.

En **kommentar** börjar med `//`. Den är till för den som läser koden och syns inte på sidan:

```js
// Today's special. Empty for now: write something between the quotes.
```

</details>

## Commit och push

En ändring går igenom fyra steg innan den finns på GitHub:

| Steg | Var ändringen finns efteråt | Så gör du i VS Code |
| --- | --- | --- |
| Spara | I filen på din dator. Git har inte sparat något | Ctrl+S (Mac: Cmd+S) |
| Stage | Vald att följa med i nästa commit. Fortfarande ingen commit | Source Control → `+` vid filen |
| Commit | I Git på din dator, som ett läge med en beskrivning | Skriv ett meddelande → Commit |
| Push | På GitHub | Sync Changes eller Push |

Source Control är ikonen med grenar i listen till vänster i VS Code. Filerna du har sparat men inte valt ligger under Changes. När du klickar på `+` flyttas de till Staged Changes. Bara det som ligger under Staged Changes följer med i commiten. Klicka på en fil för att se vad som har ändrats.

Har du inte valt något frågar VS Code "There are no staged changes to commit. Would you like to stage all your changes and commit them directly?". Svarar du Yes följer alla ändrade filer med.

<details>
<summary>Mer om stage</summary>

Med stage kan du dela upp det du har ändrat i flera commits. Har du ändrat både specialen och öppettiderna kan du välja en av dem, göra en commit, välja nästa och göra en till.

Du kan också välja enskilda rader: öppna filen från Changes, markera raderna och högerklicka på Stage Selected Ranges.

</details>

### En commit som är tillräckligt bra

- **En sak per commit.** Ändrar du specialen och öppettiderna blir det två commits. Då kan du ångra den ena utan att den andra försvinner, historiken går att läsa som en lista över vad som har hänt, och när något slutar fungera är det lättare att hitta vilken ändring det var.
- **Meddelandet säger vad commiten gör**, kort och på engelska, som om det fortsatte meningen "This commit will…": `Add cardamom bun to menu`, `Change opening hours`.
- **Den behöver inte vara perfekt.** Du kan alltid göra en ny commit som rättar.

### Skicka upp till GitHub

Klicka på Sync Changes i Source Control. Första gången öppnas webbläsaren och du loggar in på GitHub. Om en branch inte finns på GitHub än står det Publish Branch i stället.

### LF och CRLF

På Windows kan Git skriva något i stil med `LF will be replaced by CRLF the next time Git touches it`. Det handlar om hur radslut sparas, och Windows gör det på ett annat sätt än Mac och Linux. Det är ofarligt och du behöver inte göra något.

<details>
<summary>Samma sak i terminalen</summary>

```bash
git status                                   # vilka filer är ändrade
git add src/my/github-guide/my-bar.js        # stage: välj filen
git commit -m "Add cardamom bun to menu"     # gör en commit
git push                                     # skicka upp
```

</details>

## Branch

En **branch** är ett eget spår i historiken. Huvudspåret heter `main`. På en branch kan du ändra och göra commits utan att `main` påverkas, och när du är nöjd tar du in ändringarna i `main` med en merge.

I riktiga projekt gör man nästan allt på en branch, och `main` är det som fungerar.

**Skapa en branch:** klicka på branchnamnet nere till vänster i VS Code och välj Create new branch. Skriv ett namn och tryck Enter. VS Code byter till den nya branchen direkt.

**Byta branch:** klicka på branchnamnet nere till vänster och välj en branch i listan.

### Namn på branches

Ett vanligt sätt är att börja med vad branchen gör, följt av ett snedstreck: `feature/` för något nytt och `fix/` för en rättelse. Använd små bokstäver och bindestreck i stället för mellanslag: `feature/bar-special`. Fler förled finns i [Lathund: branchnamn](#lathund-branchnamn).

**I uppdragen ska världens namn stå i branchnamnet**, som ett eget ord: `bar`, `inn` eller `cafe`. Till exempel `feature/bar-special` eller `fix/inn-menu`. Det beror på att historiken är gemensam för alla tre världar, och appen ser på namnet vilken värld branchen hör till. Utan världen i namnet kan appen inte bocka av rätt uppdrag. Stora och små bokstäver spelar ingen roll, men namnet måste stå som ett eget ord: `bar-test` fungerar, `foobar` gör det inte.

<details>
<summary>Samma sak i terminalen</summary>

```bash
git switch -c feature/bar-special   # skapa en branch och byt till den
git switch main                     # byt tillbaka till main
git branch                          # visa dina branches
```

</details>

## Ångra

Allt i Git går att ångra. Vilket sätt du väljer beror på hur långt ändringen har kommit: om den bara är sparad, om den har gått igenom commit eller om den redan finns på GitHub. En sammanfattning står sist i avsnittet.

### Discard Changes

Slänger ändringarna i en fil och tar tillbaka hur den såg ut i senaste commit. Högerklicka på filen under Changes i Source Control och välj Discard Changes.

Det går inte säkert att få tillbaka det du har slängt. En fil som är helt ny (och aldrig har gått igenom commit) tas bort.

<details>
<summary>Samma sak i terminalen</summary>

```bash
git restore src/my/github-guide/my-bar.js
```

</details>

### Undo Last Commit

Tar bort den senaste commiten men behåller ändringarna, så att du kan rätta och göra en ny commit. I Source Control: klicka på de tre prickarna (More Actions) → Commit → Undo Last Commit. Ändringarna ligger kvar under Staged Changes.

Använd det bara på en commit som inte har skickats till GitHub. Har den redan skickats, använd Revert.

<details>
<summary>Samma sak i terminalen</summary>

```bash
git reset --soft HEAD~1
```

</details>

### Revert

En revert skapar en ny commit som tar bort ändringen från en tidigare commit. Den gamla commiten finns kvar i historiken, och den nya ligger efter den. Ingenting försvinner.

Ett exempel med specialen:

| Commit | Ändring | Specialen efteråt |
| --- | --- | --- |
| A | Specialen blir Kall soppa | Kall soppa |
| B, en revert av A | Kall soppa tas bort igen | tom |
| C, en revert av B | Kall soppa kommer tillbaka | Kall soppa |

Reverten är en vanlig commit, och du behöver inte göra någon commit efteråt. Vill du ha tillbaka ändringen gör du en revert av reverten, som C i exemplet.

Revert är det säkra sättet att ångra något som redan finns på GitHub. Andra kan ha hämtat den gamla commiten, och den ligger kvar för dem också.

VS Code har ingen knapp för revert. Det finns två sätt:

- **På GitHub:** öppna en pull request som är mergad. Längst ner finns knappen Revert. Den skapar en ny pull request med reverten, och den mergar du som vanligt. Knappen finns bara för pull requests som har mergats på GitHub.
- **I terminalen:** se rutan nedan. Där kan du ångra vilken commit som helst.

<details>
<summary>Samma sak i terminalen</summary>

```bash
git log --oneline                # hitta commitens kod, till exempel a1b2c3d
git revert --no-edit a1b2c3d     # gör en revert av den commiten
git push
```

Utan `--no-edit` öppnar Git en textredigerare för meddelandet. Ser du rader som börjar med `~`: skriv `:wq` och tryck Enter.

</details>

### Vilket ska jag välja?

| Ändringen är | Använd | Händer med historiken |
| --- | --- | --- |
| Sparad, men inte i en commit | Discard Changes | Ingenting, ändringen försvinner |
| I en commit, men inte på GitHub | Undo Last Commit | Commiten tas bort, ändringen ligger kvar |
| På GitHub | Revert | En ny commit som tar bort ändringen |

## Pull request och merge

En **pull request** (PR) är ett förslag: "ta in ändringarna från den här branchen i `main`". På PR:ens sida ser man vad som har ändrats och kan skriva kommentarer innan något händer. En **merge** är när ändringarna tas in.

I uppdragen gör du PR:er i din egen fork, från din branch till din egen `main`.

1. Skicka upp branchen (Publish Branch eller Sync Changes).
2. Öppna PR-sidan. Uppdraget har en färdig länk.
3. Kontrollera raden högst upp. Till vänster står base, dit ändringarna ska. Till höger står compare, varifrån de kommer. Både base och compare ska vara ditt repo.
4. Skriv en rubrik och klicka Create pull request.
5. Klicka Merge pull request och sedan Confirm merge.

**Se upp:** i en fork föreslår GitHub att PR:en ska till originalet. Står det `Digital-Kompetens/code-and-craft` vid base repository, byt till ditt eget repo. Originalet tar ändå bara emot PR:er från de som arbetar med det.

Efter merge kan GitHub visa knappen Delete branch. Det är ofarligt att ta bort branchen: allt finns kvar i `main`, och knappen Restore branch tar tillbaka den.

### De tre sätten att merga

Pilen bredvid den gröna knappen visar tre val:

| Val | Det som händer |
| --- | --- |
| Create a merge commit | Alla commits från branchen kommer med, plus en merge-commit som binder ihop |
| Squash and merge | Alla commits slås ihop till en enda |
| Rebase and merge | Commitsen läggs efter varandra på `main`, utan merge-commit |

**I uppdragen väljer du Create a merge commit.** Det är standardvalet, och appen känner bara igen en riktig merge-commit.

<details>
<summary>Mer om de tre sätten att merga</summary>

**Create a merge commit** behåller allt. Branchens commits kommer in som de är, och en extra commit, merge-commiten, visar var branchen gick in i `main`. En merge-commit har två föräldrar: den senaste commiten i `main` och den senaste i branchen. I historiken ser man att arbetet gjordes på en branch och när det kom in. Nackdelen är att historiken kan bli rörig när många arbetar samtidigt.

**Squash and merge** slår ihop alla commits i branchen till en enda commit på `main`. Det passar när branchen har många små commits som "fix typo" och "try again", och man bara vill visa resultatet. Branchens egna commits syns inte i `main`. Fortsätter man på samma branch efteråt kan det bli konflikter, så branchen brukar tas bort.

**Rebase and merge** lägger branchens commits en och en efter den senaste commiten i `main`, som om arbetet hade gjorts där från början. Historiken blir en rak linje utan merge-commits. Commitsen får nya koder, så de ser ut som nya commits. Det man ser i branchen och det som hamnar i `main` är alltså inte samma commits.

Vilket sätt som används är ett beslut för hela projektet, och en ägare kan stänga av de sätt projektet inte vill ha. Är du osäker, följ det som är förvalt.

</details>

## Fetch, Pull och Sync

VS Code har tre knappar för att hämta från GitHub. De är lätta att blanda ihop.

| Knapp | Gör | Ändrar dina filer |
| --- | --- | --- |
| Fetch | Kollar vad som finns på GitHub, till exempel nya commits och nya branches | Nej |
| Pull | Hämtar in ändringarna från GitHub i branchen du står på | Ja |
| Sync Changes | Gör Pull och sedan Push, för branchen du står på | Ja |

Fetch och Pull finns under de tre prickarna (More Actions) i Source Control. Sync Changes är knappen i Source Control och ikonen med två pilar nere till vänster. Siffrorna där, till exempel ↓1 ↑2, betyder en commit att hämta och två att skicka. De visar läget från senaste gången VS Code kollade, så gör Fetch om du vill vara säker.

**Appen ser bara det som Git på din dator vet om GitHub.** En push syns direkt. Men en merge som har gjorts på GitHub syns först när du har gjort Fetch eller Pull.

**En branch som bara finns på GitHub** syns inte i VS Code förrän du har gjort Fetch. Sync hämtar den inte. Gör Fetch, klicka på branchnamnet nere till vänster och välj den som börjar med `origin/`. VS Code skapar då branchen på din dator.

I Settings finns Git: Autofetch, som gör Fetch med jämna mellanrum. Den är avstängd från början.

<details>
<summary>Samma sak i terminalen</summary>

```bash
git fetch                       # kolla vad som finns på GitHub
git pull                        # hämta in i branchen du står på
git switch feature/bar-special  # byt till en branch som finns på GitHub
```

</details>

## Merge conflict

En **merge conflict** uppstår när två branches har ändrat samma rad på olika sätt. Git kan inte veta vilken som ska gälla, så du får välja. Det är inget fel, det händer hela tiden i projekt där flera arbetar.

I filen ser det ut så här:

```
<<<<<<< HEAD
  specialOfTheDay: 'Kardemummabulle',
=======
  specialOfTheDay: 'Kanelbulle',
>>>>>>> feature/bar-cinnamon
```

Överst står det som finns i branchen du står på (Current), under strecket det som kommer in (Incoming). VS Code visar knappar ovanför:

- Accept Current Change: behåll din.
- Accept Incoming Change: ta den som kommer in.
- Accept Both Changes: behåll båda och rätta själv.

Välj, spara filen och gör en commit. Då är mergen klar.

<details>
<summary>Samma sak i terminalen</summary>

```bash
git merge feature/bar-cinnamon   # ger en konflikt
# rätta filen och spara
git add src/my/github-guide/my-bar.js
git commit --no-edit
```

Vill du avbryta och börja om: `git merge --abort`.

</details>

## Hålla forken uppdaterad

Originalet fortsätter att ändras efter att du har gjort din fork. Det finns två sätt att få in ändringarna:

- **Sync fork:** på din forks sida, ovanför fillistan, finns rullgardinen Sync fork. Välj Update branch. Då hämtas det nya från originalets `main` till din `main` på GitHub. Gör sedan Pull i VS Code.
- **En leverans:** originalet lägger uppdateringar på branchen `delivery`. Du tar in den med en PR till din egen `main`. Uppdraget om leveranser har en färdig länk.

Uppdateringar från originalet rör aldrig `src/my/`. Har du ändrat filer utanför den mappen kan det bli en merge conflict när en uppdatering kommer. Det går att lösa, se [Merge conflict](#merge-conflict).

**Klicka aldrig på Discard.** Om Sync fork hittar en konflikt erbjuder GitHub att slänga dina egna commits. Det tar bort ditt arbete i forken. Välj att öppna en pull request i stället, eller be om hjälp.

## I riktiga projekt

Det här behövs inte för uppdragen, men du stöter på det när du börjar arbeta i projekt med andra.

### Organisationer

En **organisation** är ett konto på GitHub som ägs av flera personer, till exempel ett företag, en förening eller en kurs. Repona hör till organisationen och inte till en person, så arbetet finns kvar om någon slutar. Det är bra att ha minst två ägare.

Man blir medlem genom en inbjudan, som gäller i 7 dagar. En ägare kan skicka den igen under People → Failed invitations. En organisation kan kräva 2FA, och då måste du slå på det innan du kan tacka ja.

### Issues och projects

**Issues** är ärenden: en bugg, en idé eller något som ska göras. De kallas också tickets. I agila projekt skrivs de ofta som user stories, som beskriver vad någon behöver och varför. Issues ligger under fliken Issues i ett repo, och var och en kan ha kommentarer, etiketter och en person som ansvarar.

**Projects** är en tavla där issues flyttas mellan kolumner, till exempel Att göra, Pågår och Klart. En sådan tavla kallas ofta en **kanban-tavla**. Kanban används i agila metoder, sätt att leda projekt i små steg som är vanliga inom mjukvaruutveckling. Tavlan finns under fliken Projects.

Originalet har sina issues under fliken Issues. Där kan du se hur det ser ut i ett riktigt projekt.

### Skydda main

I ett projekt där flera arbetar brukar `main` skyddas, så att ändringar bara kan komma in med en pull request och ingen kan skriva över historiken. Det ställs in under Settings → Rules → Rulesets. I din egen fork ska `main` inte skyddas, eftersom du pushar direkt till `main` i uppdrag 2.

### Gränser att känna till

- Git varnar för filer över 50 MiB, och GitHub tar inte emot filer över 100 MiB. Via webbläsaren går det högst 25 MiB.
- Har du slagit på Block command line pushes that expose my email under Settings → Emails stoppas en push om commiten har din privata adress. Använd adressen som slutar på `@users.noreply.github.com`, se [Berätta för Git vem du är](#berätta-för-git-vem-du-är).

## Lathund: branchnamn

Förleden är vanliga, inte regler. Följ det projektet du arbetar i redan gör.

| Förled | Används när | Exempel |
| --- | --- | --- |
| `feature/` | Något nytt | `feature/bar-special` |
| `fix/` | En rättelse av något som inte fungerar (kallas ibland `bugfix/`) | `fix/inn-menu-price` |
| `hotfix/` | En rättelse som måste ut direkt, ofta förbi den vanliga ordningen | `hotfix/cafe-broken-page` |
| `docs/` | Dokumentation, till exempel en README | `docs/readme-start-here` |
| `refactor/` | Koden skrivs om utan att något ändras för den som använder sidan | `refactor/menu-component` |
| `test/` | Nya eller ändrade tester | `test/menu-prices` |
| `style/` | Utseende eller formatering, utan att något fungerar annorlunda | `style/bar-colours` |
| `chore/` | Underhåll, till exempel att uppdatera beroenden | `chore/update-vite` |
| `release/` | Förberedelse av en ny version | `release/1.1` |

Använd små bokstäver och bindestreck. I uppdragen ska världens namn stå som ett eget ord, se [Namn på branches](#namn-på-branches).

## Lathund: Git-kommandon

| Kommando | Gör |
| --- | --- |
| `git status` | Visar vilka filer som är ändrade och vilken branch du står på |
| `git add <fil>` | Stage: väljer filen till nästa commit |
| `git commit -m "Meddelande"` | Gör en commit av det som är valt |
| `git push` | Skickar dina commits till GitHub |
| `git fetch` | Kollar vad som finns på GitHub, utan att ändra dina filer |
| `git pull` | Hämtar in ändringarna från GitHub i branchen du står på |
| `git switch -c <namn>` | Skapar en branch och byter till den |
| `git switch <namn>` | Byter branch |
| `git branch` | Visar dina branches |
| `git merge <namn>` | Tar in en annan branch i den du står på |
| `git log --oneline` | Visar historiken, en commit per rad |
| `git restore <fil>` | Discard Changes: slänger ändringarna i filen |
| `git reset --soft HEAD~1` | Undo Last Commit: tar bort senaste commiten och behåller ändringarna |
| `git revert --no-edit <kod>` | Gör en revert av en commit |
| `git clone <adress>` | Hämtar ett repo från GitHub till din dator |
| `git config user.email` | Visar adressen Git skriver i dina commits |

## Om något blir fel

| Om det här händer | Testa det här | Läs mer |
| --- | --- | --- |
| `git`, `node` eller `npm` känns inte igen i terminalen | Installera programmet och starta om VS Code | [Första gången?](#första-gången) |
| GitHub säger "Email domain could not be verified" när du skapar konto | Använd en annan adress än Outlook eller Hotmail | [Skapa ett konto på GitHub](#skapa-ett-konto-på-github) |
| Webbläsaren visar en röd ruta efter att du har sparat | Skriv `npm run check` i terminalen. Den säger vilken rad det gäller | [Din fil i src/my](#din-fil-i-srcmy) |
| Fliken Actions visar en text om att workflows inte körs | Klicka på knappen och slå på Actions | [Actions och Pages](#actions-och-pages) |
| Ändringen syns inte på din sida på GitHub | Kontrollera att den finns i `main` på GitHub och att körningen i Actions är klar | [Actions och Pages](#actions-och-pages) |
| Körningen i Actions har ett rött kryss | Klicka på körningen och läs felet | [Actions och Pages](#actions-och-pages) |
| Git säger att LF kommer att ersättas med CRLF | Ingenting, det är ofarligt | [LF och CRLF](#lf-och-crlf) |
| VS Code säger att du måste ställa in `user.name` och `user.email` | Ställ in dem i terminalen | [Berätta för Git vem du är](#berätta-för-git-vem-du-är) |
| Dina commits på GitHub visar inte din bild | Använd en adress som finns på ditt konto, eller noreply-adressen | [Berätta för Git vem du är](#berätta-för-git-vem-du-är) |
| Git frågar efter lösenord, eller säger att lösenord inte stöds | Logga in via webbläsaren när VS Code frågar | [Konto och 2FA](#konto-och-2fa) |
| Commit-knappen gör ingenting, eller VS Code frågar om staged changes | Välj filerna med `+`, eller svara Yes | [Commit och push](#commit-och-push) |
| Push stoppas för att GitHub har något du inte har | Gör Pull först, sedan Push, eller använd Sync Changes | [Fetch, Pull och Sync](#fetch-pull-och-sync) |
| En branch som finns på GitHub syns inte i VS Code | Gör Fetch | [Fetch, Pull och Sync](#fetch-pull-och-sync) |
| Appen har inte bockat av en merge du har gjort på GitHub | Gör Fetch eller Pull | [Fetch, Pull och Sync](#fetch-pull-och-sync) |
| Appen bockar inte av din branch | Kontrollera att världens namn står i branchnamnet | [Namn på branches](#namn-på-branches) |
| PR:en ska till `Digital-Kompetens/code-and-craft` | Byt base repository till ditt eget repo | [Pull request och merge](#pull-request-och-merge) |
| Knappen Revert syns inte | PR:en har inte mergats på GitHub. Använd terminalen | [Revert](#revert) |
| Du har gjort en commit på fel branch | Gör Undo Last Commit, byt branch och gör en commit igen | [Undo Last Commit](#undo-last-commit) |
| En textredigerare med rader som börjar med `~` öppnas i terminalen | Skriv `:wq` och tryck Enter | [Revert](#revert) |
| Filen har rader med `<<<<<<<` och `>>>>>>>` | Det är en merge conflict. Välj vad som ska gälla | [Merge conflict](#merge-conflict) |
| Sync fork erbjuder att slänga dina commits (Discard) | Klicka inte. Öppna en pull request eller be om hjälp | [Hålla forken uppdaterad](#hålla-forken-uppdaterad) |
