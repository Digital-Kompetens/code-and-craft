# Handboken: Git och GitHub

## Innehåll

- [Om handboken](#om-handboken)
- [Första gången?](#första-gången)
- [Git och GitHub](#git-och-github)
- [Konto och 2FA](#konto-och-2fa)
- [Fork](#fork)
- [Actions och Pages](#actions-och-pages)
- [Clone](#clone)
- [Var finns vad?](#var-finns-vad)
- [Din fil i src/my](#din-fil-i-srcmy)
- [Commit och push](#commit-och-push)
- [Branch](#branch)
- [Ångra](#ångra)
- [Pull request och merge](#pull-request-och-merge)
- [Fetch, Pull och Sync](#fetch-pull-och-sync)
- [Merge conflict](#merge-conflict)
- [Hålla forken uppdaterad](#hålla-forken-uppdaterad)
- [I riktiga projekt](#i-riktiga-projekt)
- [Lathund: branchnamn](#lathund-branchnamn)
- [Lathund: Git-kommandon](#lathund-git-kommandon)
- [Om något blir fel](#om-något-blir-fel)

## Om handboken

Handboken förklarar Git och GitHub: vad det är, hur du gör och vad du kan testa när något blir fel. Den följer med dig under uppdragen i appen, om du gör dem, och finns kvar när du vill slå upp något efteråt.

Handboken är för alla som behöver den: dig som lär dig koda, dig som kan koda men inte har arbetat med Git, och dig som har arbetat med Git länge och behöver slå upp ett kommando du har glömt. Lathundarna sist i handboken är gjorda för det.

Exemplen kommer från **code-and-craft**, appen som hör till handboken, men förklaringarna gäller i alla projekt. I appen väljer du en av tre **världar**: Baren vid bältets ände, Värdshuset Halva Draken eller Kafé Paradox. Du kan välja den du gillar mest och öva flera gånger i samma projekt. Du övar genom att ändra skylten, menyn och dagens special i din egen kopia av appen, och ändringarna syns på sidan. Fem uppdrag leder dig från en egen kopia till din första merge conflict. Appen bockar av det den ser i Git, och resten bockar du av själv.

> **I uppdragen:** stycken som börjar så här gäller bara den som gör uppdragen i appen. Gör du inte uppdragen kan du hoppa över dem.

Avsnitten kommer i samma ordning som du stöter på dem i uppdragen. Du kan läsa uppifrån och ned eller hoppa direkt till det du undrar över.

Huvudtexten förutsätter att du kan grunderna i kod. Resten ligger i rutor som du fäller ut när du vill:

- **Grunderna** förklarar detaljerat, för dig som är ny och för dig som vill fräscha upp något du inte gjort på länge.
- **Samma sak i terminalen** visar kommandot för det som görs med knappar i texten.
- **Mer om …** går djupare, för den som är nyfiken.

Sist i handboken finns lathundar för branchnamn och Git-kommandon, och en tabell över vanliga problem och vad du kan testa.

Handboken finns också som Word-fil, som du kan skriva ut eller läsa utan internet: [Ladda ner handboken (.docx)](https://digital-kompetens.github.io/code-and-craft/github-guide-handbook.docx). I filen är alla rutor utfällda. Det är en första version, och tabellerna är lättare att läsa här än i filen.

Vill du öva på det du läser här, öppna [appen på originalets sida](https://digital-kompetens.github.io/code-and-craft/) och klicka Uppdrag. Uppdrag 1 gör du där, och resten i appen på din dator. Inget är låst, så du kan gå tillbaka, göra om ett uppdrag eller öva på det du vill. Uppdragen bygger på varandra, så första gången är det bra att ta dem i ordning. Bockarna gäller för den värld du har valt, så du kan göra uppdrag 2–5 en gång i varje värld.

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
| Git | Programmet som håller reda på alla versioner av dina filer | [git-scm.com](https://git-scm.com/downloads). På Mac frågar datorn om du vill installera Git första gången du skriver `git` | `git --version` |
| Node | Kör JavaScript utanför webbläsaren. Behövs för att starta sidan på din dator | [nodejs.org](https://nodejs.org/) | `node -v` |

På nodejs.org visar sidan först kommandon för att installera med ett verktyg. Längre ner finns en knapp för installationsprogrammet: Windows Installer (.msi) eller macOS Installer (.pkg). Välj den versionen som heter LTS. Det är den som får uppdateringar längst.

Starta om VS Code när du har installerat något, annars hittar terminalen i VS Code inte det nya programmet.

### Uppdatera en äldre version av Node

code-and-craft behöver Node 24 eller senare. Visar `node -v` ett lägre nummer behöver du uppdatera, och hur beror på hur Node kom in i datorn. Ta reda på det så här:

| Dator | Skriv i terminalen |
| --- | --- |
| Windows (PowerShell) | `Get-Command node` |
| Mac | `which node` |

Står det `fnm` eller `nvm` någonstans i svaret är Node installerat med ett verktyg, och då uppdaterar du med verktyget, till exempel `fnm install 24`. Annars laddar du ner installationsprogrammet från nodejs.org. Det ersätter den gamla versionen.

<details>
<summary>Mer om fnm och nvm</summary>

fnm och nvm är program som installerar Node åt dig och låter dig ha flera versioner samtidigt. Det behövs när olika projekt kräver olika versioner. Många projekt har en fil som heter `.nvmrc` med den version projektet vill ha, och verktyget kan byta till den automatiskt.

Är du ny räcker installationsprogrammet från nodejs.org. Verktygen är bra den dag du har flera projekt.

- fnm, för Windows, Mac och Linux: [github.com/Schniz/fnm](https://github.com/Schniz/fnm)
- nvm, för Mac och Linux: [github.com/nvm-sh/nvm](https://github.com/nvm-sh/nvm)
- nvm-windows, en egen variant för Windows: [github.com/coreybutler/nvm-windows](https://github.com/coreybutler/nvm-windows)

</details>

### Skapa ett konto på GitHub

Gå till [github.com](https://github.com/) och välj Sign up.

Använd en annan e-postadress än Outlook eller Hotmail. Sedan september 2026 går det inte att skapa nya konton med de adresserna, eftersom de har använts för bedrägerier. Du får då felet "Email domain could not be verified". Konton som redan finns fungerar som vanligt.

Användarnamnet syns i adressen till allt du gör, till exempel `https://github.com/ANVÄNDARNAMN`. Det är också det du visar en arbetsgivare när du söker jobb, så välj något du är bekväm med i ett arbetsliv. Det går att byta senare under Settings → Account, men gamla länkar kan sluta fungera.

## Git och GitHub

**Git** är ett program på din dator. Det sparar historiken för en mapp: varje gång du gör en **commit** sparar Git ett läge av alla filer, med en beskrivning. Du kan gå tillbaka till vilket läge som helst. Git fungerar utan internet och utan konto.

**GitHub** är en webbtjänst där man lägger Git-projekt, så att andra kan se dem och arbeta i dem. Där finns också sådant som Git inte har: pull requests, issues, Actions och Pages.

Ett projekt med Git kallas ett **repo** (repository). Samma repo kan finnas på GitHub och på din dator samtidigt. Det är du som bestämmer när de två ska bli likadana: med push skickar du dina commits till GitHub, och med pull hämtar du det som har hänt där.

| Git (på din dator) | GitHub (på webben) |
| --- | --- |
| commit, branch, merge, revert | pull request, fork, issues |
| fungerar utan internet | behöver internet och ett konto |
| VS Code och terminalen pratar med Git | du använder GitHub i webbläsaren |

Orden i tabellen förklaras ett i taget längre fram, när de behövs.

## Konto och 2FA

2FA står för two-factor authentication, tvåfaktorsautentisering på svenska. Det betyder att du loggar in med två saker: lösenordet och en kod från något du har, till exempel en app i mobilen. Den som kommer över ditt lösenord kommer ändå inte in.

GitHub kräver 2FA av konton som bidrar med kod. Du får ett mejl när det gäller dig, och sedan 45 dagar på dig. Därefter kan du skjuta upp det en dag i taget i högst en vecka, och sedan kommer du inte in förrän 2FA är på. Slå på det direkt, så blir du inte avbruten senare.

1. Gå till Settings → Password and authentication → Enable two-factor authentication.
2. Välj en app som ger koder, till exempel Microsoft Authenticator eller Google Authenticator, och skanna QR-koden på skärmen.
3. Ladda ner återställningskoderna (recovery codes) och spara dem på ett säkert ställe. De är din väg in om du tappar bort mobilen.

De första 28 dagarna efter att du har slagit på 2FA kontrollerar GitHub att det fungerar. Har du inte loggat in med 2FA under den tiden ber GitHub om det på dag 28.

Git tar inte emot ditt lösenord till GitHub. I stället loggar du in i webbläsaren, och sedan kommer datorn ihåg det. Det händer oftast två gånger: när VS Code hämtar listan över dina repon (se [Clone](#clone)), och första gången du skickar upp något (se [Skicka upp till GitHub](#skicka-upp-till-github)).

## Fork

En **fork** är din egen kopia av någon annans repo, på GitHub. Den är kopplad till originalet, repot du gjorde forken av.

Du gör en fork med knappen Fork uppe till höger på repots sida. På sidan Create a new fork:

- Owner: ditt konto.
- Repository name: lägg till något eget sist, till exempel ditt namn (`code-and-craft-kim`). Det kan vara vad som helst, så länge du ser att repot är ditt.
- Copy the `main` branch only: låt rutan vara ikryssad. Då får du bara huvudspåret, `main`, och det räcker. Vad en branch är står under [Branch](#branch).

![Sidan Create a new fork, med två markeringar.](images/github-guide/fork-copy-main-only.png)

*__1__ Rutan Copy the `main` branch only, ikryssad. __2__ Knappen Create fork.*

Det finns fler sätt att ta del av någon annans kod. Tabellen använder några ord som förklaras längre fram: en **clone** är en kopia av repot på din dator, att **pusha** är att skicka upp dina ändringar till GitHub, och en **pull request** är ett förslag om att ta in ändringar.

| Sätt | Eget repo på GitHub | Kan hämta uppdateringar från originalet | Kan föreslå ändringar till originalet |
| --- | --- | --- | --- |
| Fork | Ja | Ja | Ja |
| Clone av originalet | Nej, du arbetar i originalet | Ja | Ja, om du är collaborator (se nedan) |
| Mall (Use this template) | Ja | Nej | Nej |
| Zip (Code → Download ZIP) | Nej, bara filerna, utan Git | Nej | Nej |

**Fork är det enda sättet som ger både ett eget repo och uppdateringar från originalet.** I ditt eget repo kan du pusha, göra pull requests och publicera en egen webbsida med Pages, GitHubs tjänst för webbsidor (se [Actions och Pages](#actions-och-pages)). Och kopplingen till originalet finns kvar, så du kan hämta uppdateringar när de kommer.

Med en clone av originalet arbetar du direkt i någon annans repo. Hämta uppdateringar kan du alltid. Pusha och föreslå ändringar kan du bara om ägaren har bjudit in dig som **collaborator**, en person som får ändra i repot. Så arbetar många team: alla gör clone av samma repo. Fork används när man inte är inbjuden, till exempel i öppen källkod.

Med en mall får du ett eget repo, men ingen koppling till originalet, så där kommer inga uppdateringar.

> **I uppdragen:** du gör en fork av code-and-craft. Testa det i uppdrag 1, Eget ställe.

## Actions och Pages

**Actions** är automatik på GitHub. Du skriver ner vad som ska hända och när, och GitHub kör det på sina egna datorer. En sådan beskrivning heter en **workflow** och ligger i mappen `.github/workflows/`.

En workflow kan starta när någon pushar, när en pull request öppnas, på en viss tid eller när du klickar på en knapp. Vanliga exempel:

- **Tester körs vid varje push och pull request.** Går ett test sönder syns det direkt, innan ändringen kommer in i `main` och ut till dem som använder sidan.
- **Sidan byggs och publiceras** när något kommer in i `main`. I code-and-craft gör workflowen `deploy.yml` det.

Actions är gratis för publika repon.

**Pages** visar en webbsida direkt från ett repo. Sidan får en adress som `https://ANVÄNDARNAMN.github.io/REPONAMN/`.

I en fork är Actions avstängt från början, så att ingen workflow startar innan du vet vad den gör. Så här slår du på det:

1. Öppna fliken Actions i din fork och klicka på "I understand my workflows, go ahead and enable them".
2. Gå till Settings → Pages. Under Build and deployment väljer du Source: GitHub Actions.
3. Gå tillbaka till fliken Actions, välj workflowen som publicerar sidan och klicka Run workflow. I code-and-craft heter den "Deploy to GitHub Pages".

![Fliken Actions i en fork, med tre markeringar.](images/github-guide/actions-run-workflow.png)

*__1__ Deploy to GitHub Pages i listan till vänster, med Pull request checks under. __2__ Knappen Run workflow. __3__ Den gröna knappen Run workflow i rutan som öppnas.*

I listan till vänster finns också Pull request checks. Den startar av sig själv när du öppnar en pull request, så den behöver du inte köra.

En körning tar ett par minuter. Under tiden visar fliken Actions en gul cirkel som snurrar. En grön bock betyder att sidan är publicerad, ett rött kryss att något gick fel. Klicka på körningen för att se vad.

En fork har kvar originalets länk under About, till höger på repots förstasida. Byt den till din egen sida, annars är det lätt att klicka sig till originalets sida och undra varför din ändring inte syns: klicka på kugghjulet vid About, kryssa i Use your GitHub Pages website och spara.

**Varför syns inte min ändring på sidan?** Sidan visar bara det som finns i `main` på GitHub. En ändring syns när den är i en commit, har kommit upp till GitHub och har kommit in i `main`, och när Actions är klar.

> **I uppdragen:** din fork ligger på `https://github.com/ANVÄNDARNAMN/REPONAMN`, och din sida får adressen `https://ANVÄNDARNAMN.github.io/REPONAMN/`. REPONAMN är namnet du gav din fork. Det är repot på ditt eget konto du arbetar i, inte originalet, `Digital-Kompetens/code-and-craft`. Testa det i uppdrag 1, Eget ställe.

## Clone

En **clone** är en kopia av ett repo från GitHub på din dator, med hela historiken. Har du en fork gör du clone av **din egen fork**, inte av originalet. Då är kopian på din dator kopplad till din fork, och det du skickar upp hamnar där.

Forken och clonen är alltså två olika kopior. Forken är ditt repo på GitHub. Clonen är kopian på din dator, och den syns aldrig på GitHub. På ditt konto på GitHub finns bara forken, och det du gör i clonen kommer dit när du skickar upp det.

VS Code behöver logga in på GitHub för att kunna visa listan över dina repon. Första gången kommer det därför några rutor där du loggar in. Så här gör du clone, och rutorna kommer i den här ordningen:

1. I VS Code: öppna Command Palette (Ctrl+Shift+P, på Mac Cmd+Shift+P), skriv Git: Clone och välj Clone from GitHub.
2. VS Code säger "The extension 'GitHub' wants to sign in using GitHub". Välj Allow.
3. Webbläsaren öppnas. Logga in på GitHub om du inte redan är inloggad, och klicka Authorize Visual Studio Code. Det kan också komma en ruta som heter Connect to GitHub. Välj då Sign in with your browser.
4. Tillbaka i VS Code visas dina repon. Välj din fork, till exempel `ANVÄNDARNAMN/code-and-craft-kim`.
5. Välj var på datorn projektet ska ligga. Git skapar en mapp med repots namn där.
6. Välj Open när VS Code frågar.
7. VS Code frågar "Do you trust the authors of the files in this folder?". Välj Yes, I trust the authors. VS Code frågar så för varje ny mapp, eftersom ett projekt kan innehålla kod som körs. Här är det din egen fork av ett repo du vet vad det är.

<details>
<summary>Så ser rutorna ut</summary>

I samma ordning som stegen:

![Steg 2: VS Code frågar om tillägget GitHub får logga in.](images/github-guide/vscode-sign-in-allow.png)

*Ramen: knappen Allow.*

![Steg 3: sidan Authorize Visual Studio Code i webbläsaren, med vad VS Code får komma åt och knappen för att godkänna.](images/github-guide/github-authorize-vscode.png)

![Steg 3: rutan Connect to GitHub, med knapparna Sign in with your browser och Sign in with a code.](images/github-guide/vscode-connect-to-github.png)

![Steg 4: VS Code listar dina repon.](images/github-guide/vscode-clone-pick-repo.png)

*Ramen: forken `guiding-ligth/code-and-craft-my`.*

![Steg 7: VS Code frågar Do you trust the authors of the files in this folder.](images/github-guide/vscode-trust-authors.png)

*Ramen: knappen Yes, I trust the authors.*

</details>

Kommer det en notis om att logga in för GitHub Actions kan du stänga den. Den kommer från ett tillägg i VS Code som du inte behöver.

Har du redan kopierat adressen från den gröna knappen Code på forkens sida kan du klistra in den i stället för att välja Clone from GitHub. Efter Git: Clone visas ett textfält överst och valen under det. Klistra in adressen i textfältet och tryck Enter. Då kommer inloggningen först när du skickar upp något.

VS Code arbetar alltid i en mapp, och den mappen är projektet. Filerna syns till vänster, och terminalen i VS Code startar i samma mapp. Stänger du VS Code öppnar du projektet igen med File → Open Folder och mappen.

### Starta sidan på din dator

Öppna terminalen i VS Code (Terminal → New Terminal) och skriv:

```bash
npm install
npm run dev
```

`npm install` hämtar projektets **beroenden** (dependencies): kod som andra har skrivit och som projektet bygger på. Listan står i filen `package.json`, och koden hamnar i mappen `node_modules`. code-and-craft använder bland annat:

- `react`, som bygger sidan av komponenter, små delar som skylten och menyn.
- `vite`, som startar sidan på din dator och bygger den färdiga sidan.

I andra projekt är det vanligt med beroenden för till exempel datum och tider eller för att byta mellan sidor. Du behöver bara köra `npm install` första gången och när listan har ändrats. Mappen `node_modules` följer inte med till GitHub, eftersom den kan skapas igen när som helst.

`npm run dev` startar sidan och visar en adress, oftast `http://localhost:5173`. Öppna den i webbläsaren. `localhost` betyder din egen dator, så sidan syns bara för dig. Den uppdateras varje gång du sparar en fil. Du stoppar den med Ctrl+C i terminalen.

<details>
<summary>Samma sak i terminalen</summary>

```bash
git clone https://github.com/ANVÄNDARNAMN/REPONAMN.git
cd REPONAMN
code .
```

Byt ANVÄNDARNAMN mot ditt användarnamn och REPONAMN mot namnet på din fork. `cd` betyder att gå in i en mapp. `code .` öppnar mappen du står i med VS Code. På Mac fungerar `code` först när du har öppnat Command Palette i VS Code och kört Shell Command: Install 'code' command in PATH.

</details>

> **I uppdragen:** du gör clone av din fork och startar sidan i slutet av uppdrag 1, Eget ställe.

## Var finns vad?

När du gör uppdragen finns samma app på flera ställen. De ser likadana ut, så det är lätt att tro att du tittar på din egen sida när du inte gör det.

| Ställe | Adress | Vad det är | När du använder det |
| --- | --- | --- | --- |
| Originalet | `github.com/Digital-Kompetens/code-and-craft` | Repot som alla gör fork av | Bara när du gör din fork. Du ändrar aldrig något där |
| Originalets sida | `digital-kompetens.github.io/code-and-craft` | Appen byggd från originalet. Appen bockar inte av något här | För att se hur appen ser ut, och i uppdrag 1 innan du har en egen sida |
| Din fork | `github.com/ANVÄNDARNAMN/REPONAMN` | Din kopia på GitHub | För pull requests, merge, revert och Actions |
| Din kod på datorn | Mappen du gjorde clone till | Din kopia på datorn, med Git | Här ändrar du filer och gör commits |
| Din sida på datorn | `http://localhost:5173` | Appen, byggd från koden på datorn | När du arbetar, från uppdrag 2. Visar ändringen så fort du sparar |
| Din publicerade sida | `ANVÄNDARNAMN.github.io/REPONAMN` | Appen, byggd från `main` i din fork | För att visa andra. Uppdateras först efter push och en körning i Actions |

Du ändrar på datorn och skickar upp ändringen till din fork med push. Därifrån bygger Actions din publicerade sida från `main`. Originalet påverkas aldrig av det du gör.

> **I uppdragen:** dina egna bockar i appen sparas för varje adress, och varje adress har ett eget jobb. På originalets sida gör du uppdrag 1. Din publicerade sida visar resultatet, och där finns inga uppdrag. På din dator, `localhost:5173`, gör du resten. En ruta överst i panelen visar var du är. Appens statusrad säger också var du är: står det Publicerad sida tittar du på en sida på GitHub.

## Din fil i src/my

I code-and-craft ligger dina egna filer i `src/my/github-guide/`: `my-bar.js`, `my-inn.js` och `my-cafe.js`, en för varje värld. Där ändrar du skylten, specialen, menyn och öppettiderna. Uppdateringar från originalet rör aldrig den mappen, så det du skriver där får vara kvar.

Knappen Röntgensyn högst upp i appen visar vilken rad i filen som styr skylten, specialen, menyn och öppettiderna. Knappen Visa var i ett uppdrag visar bara den sak som raden i checklistan gäller.

Blir det fel visar webbläsaren en röd ruta. Det är nästan alltid ett citattecken eller ett kommatecken som saknas. Skriv `npm run check` i terminalen, så får du veta vilken fil och vilken rad det gäller. Inget är förstört: rätta raden och spara.

<details>
<summary>Grunderna: strängar och kommentarer</summary>

Filen är ett JavaScript-objekt: en lista med namn och värden inom klammerparenteser `{ }`. Början av `my-bar.js` ser ut så här:

```js
export default {
  // The name on the sign.
  name: 'Baren vid bältets ände',

  // Today's special. Empty for now: write something between the quotes.
  specialOfTheDay: '',
```

En **sträng** är text inom citattecken, till exempel `'Baren vid bältets ände'`. Den syns på sidan. Ändra texten mellan citattecknen, men låt citattecknen och kommatecknet i slutet av raden vara kvar. Kommatecknet skiljer raden från nästa.

En **kommentar** börjar med `//`. Den är till för den som läser koden och syns inte på sidan.

</details>

> **I uppdragen:** du ändrar en sträng i din världs fil. Testa det i uppdrag 2, Första skiftet.

## Commit och push

### Berätta för Git vem du är

Git skriver ett namn och en e-postadress i varje commit. Du ställer in dem en gång per dator, i terminalen. Har du inte gjort det säger VS Code till första gången du gör en commit.

```bash
git config --global user.name "Ditt namn"
git config --global user.email "din-adress"
```

Allt i ett publikt repo syns för alla, även e-postadressen i varje commit. Vill du inte visa din riktiga adress kan du använda den adress GitHub ger dig. Den står under Settings → Emails och slutar på `@users.noreply.github.com`.

Adressen är också det som kopplar en commit till ditt konto på GitHub. Är den en av adresserna på ditt konto (eller noreply-adressen) visar GitHub din bild och ditt användarnamn vid commiten. Annars står bara namnet där, utan länk.

<details>
<summary>Mer om var du ser uppgifterna</summary>

| Var | Så ser du det |
| --- | --- |
| Terminalen | `git config user.name` och `git config user.email` |
| En commit i terminalen | `git log` visar raden `Author: Namn <adress>` |
| En commit i VS Code | Håll muspekaren över en commit i Source Control Graph, historiken längst ner i Source Control |
| En commit på GitHub | Klicka på länken med antalet commits ovanför fillistan. Bild och namn står vid varje commit |

</details>

### Från sparad fil till GitHub

En ändring går igenom fyra steg innan den finns på GitHub:

| Steg | Var ändringen finns efteråt | Så gör du i VS Code |
| --- | --- | --- |
| Spara | I filen på din dator. Git har inte sparat något | Ctrl+S (Mac: Cmd+S) |
| Stage | Vald att följa med i nästa commit. Fortfarande ingen commit | Source Control → `+` vid filen |
| Commit | I Git på din dator, som ett läge med en beskrivning | Skriv ett meddelande → Commit |
| Push | På GitHub | Sync Changes |

Source Control är ikonen med grenar i listen i kanten av VS Code. Filerna du har sparat ligger under Changes. När du klickar på `+` vid en fil flyttas den till Staged Changes. Klicka på en fil för att se vad som har ändrats.

![Source Control i VS Code, med fyra markeringar.](images/github-guide/vscode-source-control-commit.png)

*__1__ Ikonen Source Control. __2__ Plustecknet vid filen under Changes. __3__ Rutan för meddelandet. __4__ Knappen Commit.*

Commit tar med det som ligger under Staged Changes. Har du valt en fil följer bara den med, och resten ligger kvar under Changes.

Har du inte valt något beror det på inställningarna i VS Code. Antingen frågar VS Code "There are no staged changes to commit. Would you like to stage all your changes and commit them directly?", och svarar du Yes följer alla ändrade filer med. Eller så följer allt med direkt, utan att VS Code frågar. Det gör det om du någon gång har svarat Always. `+` behövs alltså inte när allt ska med. Vill du ta med allt fast du har valt en fil: klicka på de tre prickarna (More Actions) → Commit → Commit All.

<details>
<summary>Mer om stage</summary>

Med stage kan du dela upp det du har ändrat i flera commits. Har du ändrat både specialen och öppettiderna kan du välja en av dem, göra en commit, välja nästa och göra en till.

Du kan också välja enskilda rader: öppna filen från Changes, markera raderna och högerklicka på Stage Selected Ranges.

</details>

### En commit som är tillräckligt bra

- **En sak per commit.** Ändrar du specialen och öppettiderna blir det två commits. Då kan du ångra den ena utan att den andra försvinner, historiken går att läsa som en lista över vad som har hänt, och när något slutar fungera är det lättare att hitta vilken ändring det var.
- **Meddelandet säger vad commiten gör**, kort och på engelska, som är vanligast i projekt. Skriv det som om det fortsatte meningen "This commit will…": `Add cardamom bun to menu`, `Change opening hours`.
- **Den behöver inte vara perfekt.** Du kan alltid göra en ny commit som rättar.

### Skicka upp till GitHub

Klicka på Sync Changes i Source Control. Finns branchen du står på inte på GitHub än står det Publish Branch i stället.

Första gången öppnas webbläsaren, och du loggar in på GitHub en gång till. På Windows heter sidan Authorize Git Credential Manager. Det är Git som ska få skicka upp, och Git har en egen inloggning, skild från den i VS Code. Klicka Authorize git-ecosystem. Sedan kommer datorn ihåg det.

![Sidan Authorize Git Credential Manager i webbläsaren, med kontot guiding-ligth och knappen Authorize git-ecosystem.](images/github-guide/github-authorize-git-credential-manager.png)

<details>
<summary>Samma sak i terminalen</summary>

```bash
git status                                   # vilka filer är ändrade
git add src/my/github-guide/my-bar.js        # stage: välj filen
git commit -m "Add cardamom bun to menu"     # gör en commit
git push                                     # skicka upp
```

</details>

### Push stoppas med permission denied

Ibland säger VS Code "Can't push refs to remote. Try running "Pull" first to integrate your changes.", fast Pull inte hjälper. Öppna loggen: View → Output och välj Git i listan till höger. Står det `permission denied` där har Git loggat in med ett annat konto på GitHub, till exempel ett konto från skolan eller jobbet, och det kontot får inte ändra i din fork. Inloggningen i VS Code spelar ingen roll här, eftersom det är Git som skickar upp.

![VS Code visar felet Can't push refs to remote. Try running Pull first to integrate your changes, med knapparna Open Git Log, Show Command Output och Cancel.](images/github-guide/vscode-error-cant-push.png)

Tala om för Git vilket konto repot ska använda. Skriv i terminalen, med ditt användarnamn och ditt repos namn:

```bash
git remote set-url origin https://ANVÄNDARNAMN@github.com/ANVÄNDARNAMN/REPONAMN.git
git push
```

Webbläsaren öppnas, och du loggar in med rätt konto. Är webbläsaren redan inloggad med fel konto: använd ett privat fönster, eller välj Sign in with a code. Ändringen gäller bara det här repot.

<details>
<summary>Mer om var inloggningen sparas</summary>

På Windows sparar Git inloggningen i Windows Autentiseringshanteraren (Credential Manager), under Windows-autentiseringsuppgifter. Tar du bort posten `git:https://github.com` där frågar Git efter inloggning igen vid nästa push. Det gäller då alla repon på datorn.

</details>

### LF och CRLF

På Windows kan Git skriva något i stil med `LF will be replaced by CRLF the next time Git touches it`. Det handlar om hur radslut sparas, och Windows gör det på ett annat sätt än Mac och Linux. Det är ofarligt och du behöver inte göra något.

> **I uppdragen:** i uppdrag 2 gör du commit och push direkt till `main` i din fork, så att ändringen syns på din sida med en gång. I riktiga projekt arbetar man på en branch, och det gör du från uppdrag 3. Testa det i uppdrag 2, Första skiftet.

## Branch

En **branch** är ett eget spår i historiken. Huvudspåret heter `main`. På en branch kan du ändra och göra commits utan att `main` påverkas, och när du är nöjd tar du in ändringarna i `main` med en **merge**.

I riktiga projekt gör man nästan allt på en branch, och `main` är det som fungerar.

**Skapa en branch:** klicka på branchnamnet nere till vänster i VS Code och välj Create new branch. Skriv ett namn och tryck Enter. Den nya branchen utgår från branchen du står på, med allt som finns där, och VS Code byter till den direkt.

**Byta branch:** klicka på branchnamnet nere till vänster och välj en branch i listan.

### Namn på branches

Ett vanligt sätt är att börja med vad branchen gör, följt av ett snedstreck: `feature/` för något nytt och `fix/` för en rättelse. Använd små bokstäver och bindestreck i stället för mellanslag: `feature/bar-special`. Fler förled finns i [Lathund: branchnamn](#lathund-branchnamn).

> **I uppdragen:** världens namn ska stå i branchnamnet, som ett eget ord: `bar`, `inn` eller `cafe`. Till exempel `feature/bar-special` eller `fix/inn-menu`. Historiken är gemensam för alla tre världar, och appen ser på namnet vilken värld branchen hör till. Utan världen i namnet kan appen inte bocka av rätt uppdrag. Stora och små bokstäver spelar ingen roll, men namnet måste stå som ett eget ord: `bar-test` fungerar, `foobar` gör det inte. Testa det i uppdrag 3, Egen branch.

<details>
<summary>Samma sak i terminalen</summary>

```bash
git switch -c feature/bar-special          # skapa en branch och byt till den
git push -u origin feature/bar-special     # skicka upp den första gången
git switch main                            # byt tillbaka till main
git branch                                 # visa dina branches
```

Första gången du skickar upp en ny branch behöver Git veta vart den ska, därför `-u origin`. Sedan räcker `git push`. Vad `origin` är står under [Fetch, Pull och Sync](#fetch-pull-och-sync).

</details>

## Ångra

Nästan allt i Git går att ångra. Undantaget är ändringar som inte är i en commit än. Vilket sätt du väljer beror på hur långt ändringen har kommit: om den bara är sparad, om den är i en commit eller om den redan finns på GitHub. En sammanfattning står sist i avsnittet.

### Discard Changes

Slänger ändringarna i en fil och tar tillbaka hur den såg ut i senaste commit. Håll musen över filen under Changes i Source Control och klicka på den böjda pilen, eller högerklicka på filen och välj Discard Changes. VS Code frågar om du är säker, och du svarar med Discard File.

Det du slänger går inte att få tillbaka. En fil som är helt ny, och aldrig har varit i en commit, tas bort.

<details>
<summary>Samma sak i terminalen</summary>

```bash
git restore src/my/github-guide/my-bar.js
```

</details>

### Undo Last Commit

Tar bort den senaste commiten men behåller ändringarna, så att du kan rätta och göra en ny commit. I Source Control: klicka på de tre prickarna (More Actions) → Commit → Undo Last Commit. Ändringarna ligger kvar under Staged Changes.

Rättar du något efter Undo hamnar den nya ändringen under Changes, medan den gamla ligger kvar under Staged Changes. Samma fil kan då stå på båda ställena. Commit tar bara med det som är staged, så klicka `+` vid filen under Changes innan du gör en commit, eller välj Commit All.

Använd det bara på en commit som inte har skickats till GitHub. Har den redan skickats, använd Revert.

<details>
<summary>Samma sak i terminalen</summary>

```bash
git reset --soft HEAD~1    # HEAD~1 betyder commiten före den senaste
```

</details>

### Revert

En revert skapar en ny commit som tar bort ändringen från en tidigare commit. Den gamla commiten finns kvar i historiken, och den nya ligger efter den. Ingenting försvinner.

Ett exempel med specialen:

| Commit | Ändring | Specialen efteråt |
| --- | --- | --- |
| A | Specialen blir Kall soppa | Kall soppa |
| B, en revert av A | Kall soppa tas bort | tom |
| C, en revert av B | Kall soppa kommer tillbaka | Kall soppa |

Reverten är en vanlig commit, och du behöver inte göra någon commit efteråt. Vill du ha tillbaka ändringen gör du en revert av reverten, som C i exemplet.

Revert är det säkra sättet att ångra något som redan finns på GitHub. Andra kan ha hämtat commiten. Tar du bort den i stället för att göra en revert blir din historik och deras olika, och det blir krångligt att få ihop dem igen.

VS Code har ingen knapp för revert. Det finns två sätt:

- **På GitHub:** öppna en pull request som är mergad (se [Pull request och merge](#pull-request-och-merge)). Knappen Revert står på raden där det står att den mergades, till exempel "merged commit … into main". Den skapar en ny pull request med reverten, och den mergar du som vanligt. Knappen finns bara för pull requests som har mergats på GitHub. Du hittar en mergad pull request under fliken Pull requests, filtret Closed.

  När du klickar Revert skapar GitHub direkt en branch med reverten, till exempel `revert-1-feature/bar-menu`, där siffran är numret på pull requesten. Går du från sidan innan du har skapat pull requesten kan knappen vara borta när du kommer tillbaka. Branchen finns kvar: fliken Pull requests → New pull request, och välj den vid compare.

  ![En mergad pull request på GitHub.](images/github-guide/github-revert-button.png)

  *Ramen: knappen Revert på raden merged commit into main.*
- **I terminalen:** se rutan nedan. Där kan du ångra vilken commit som helst.

<details>
<summary>Samma sak i terminalen</summary>

```bash
git log --oneline                # hitta commitens id, till exempel a1b2c3d
git revert --no-edit a1b2c3d     # gör en revert av den commiten
git push
```

Varje commit har ett id (en hash), en lång rad bokstäver och siffror. `git log --oneline` visar de första sju tecknen, och de räcker.

Är commiten en merge-commit behöver Git veta vilken sida som ska gälla: `git revert -m 1 --no-edit a1b2c3d`. Då ångras det som branchen tog in.

Utan `--no-edit` öppnar Git en textredigerare för meddelandet. Ser du rader som börjar med `~`: tryck Esc, skriv `:wq` och tryck Enter.

</details>

### Vilket ska jag välja?

| Ändringen är | Använd | Händer med historiken |
| --- | --- | --- |
| Sparad, men inte i en commit | Discard Changes | Ingenting, ändringen försvinner |
| I senaste commiten, men inte på GitHub | Undo Last Commit | Commiten tas bort, ändringen ligger kvar |
| På GitHub | Revert | En ny commit som tar bort ändringen |

> **I uppdragen:** du testar Discard Changes och Undo Last Commit i uppdrag 3, Egen branch och Revert i uppdrag 4, Hoppsan.

## Pull request och merge

En **pull request** (PR) är ett förslag: "ta in ändringarna från den här branchen i `main`". På PR:ens sida ser man vad som har ändrats och kan skriva kommentarer innan något händer. En **merge** är när ändringarna tas in.

1. Skicka upp branchen (Publish Branch eller Sync Changes).
2. Gå till repot på GitHub. Efter en push visar GitHub ofta en gul ruta med knappen Compare & pull request. Annars: fliken Pull requests → New pull request.
3. Kontrollera raden högst upp. Till vänster står base, dit ändringarna ska. Till höger står compare, varifrån de kommer.
4. Skriv en rubrik och klicka Create pull request.
5. Klicka Merge pull request och sedan Confirm merge.

**Se upp i en fork:** GitHub föreslår att PR:en ska till originalet. Står originalet vid base repository och du vill ändra i din egen fork, byt till ditt eget repo.

![Sidan Open a pull request i en fork. Under står en gul ruta om att originalet bara tar emot pull requests från collaborators.](images/github-guide/pr-base-repository.png)

*Ramen: base repository står på originalet, `Digital-Kompetens/code-and-craft`.*

Efter merge kan GitHub visa knappen Delete branch. Det är ofarligt att ta bort branchen: allt finns kvar i `main`, och knappen Restore branch tar tillbaka den.

> **I uppdragen:** du gör PR:er i din egen fork, från din branch till din egen `main`. Både base och compare ska vara ditt repo. GitHub föreslår `Digital-Kompetens/code-and-craft` vid base repository, så byt till ditt eget repo. Originalet tar ändå bara emot PR:er från dem som arbetar med det. Testa det i uppdrag 4, Hoppsan.

### De tre sätten att merga

Pilen bredvid den gröna knappen visar tre val:

| Val | Det som händer |
| --- | --- |
| Create a merge commit | Alla commits från branchen kommer med, plus en merge-commit som binder ihop |
| Squash and merge | Alla commits slås ihop till en enda |
| Rebase and merge | Commitsen läggs efter varandra på `main`, utan merge-commit |

Create a merge commit är förvalt, men GitHub kommer ihåg vilket sätt du valde senast. Kontrollera vad knappen säger innan du klickar.

![En öppen pull request.](images/github-guide/pr-merge-button.png)

*Ramen: knappen Merge pull request och pilen bredvid, som visar de tre sätten att merga.*

> **I uppdragen:** välj Create a merge commit, så att knappen säger Merge pull request. Appen känner bara igen en riktig merge-commit.

<details>
<summary>Mer om de tre sätten att merga</summary>

**Create a merge commit** behåller allt. Branchens commits kommer in som de är, och en extra commit, merge-commiten, visar var branchen gick in i `main`. En merge-commit har två föräldrar: den senaste commiten i `main` och den senaste i branchen. I historiken ser man att arbetet gjordes på en branch och när det kom in. Nackdelen är att historiken kan bli rörig när många arbetar samtidigt.

**Squash and merge** slår ihop alla commits i branchen till en enda commit på `main`. Det passar när branchen har många små commits som "fix typo" och "try again", och man bara vill visa resultatet. Branchens egna commits syns inte i `main`. Fortsätter man på samma branch efteråt kan det bli konflikter, så branchen brukar tas bort.

**Rebase and merge** lägger branchens commits en och en efter den senaste commiten i `main`, som om arbetet hade gjorts där från början. Historiken blir en rak linje utan merge-commits. Commitsen får nya id, så de ser ut som nya commits. Det man ser i branchen och det som hamnar i `main` är alltså inte samma commits.

Vilket sätt som används är ett beslut för hela projektet, och en ägare kan stänga av de sätt projektet inte vill ha. Är du osäker, följ det som är förvalt.

</details>

## Fetch, Pull och Sync

VS Code har tre knappar för att hämta från GitHub. De är lätta att blanda ihop.

| Knapp | Gör | Ändrar dina filer |
| --- | --- | --- |
| Fetch | Hämtar nytt från GitHub till Git på din dator, till exempel nya commits och nya branches | Nej |
| Pull | Hämtar och tar in ändringarna från GitHub i branchen du står på | Ja |
| Sync Changes | Gör Pull och sedan Push, för branchen du står på | Ja |

Fetch och Pull finns under de tre prickarna (More Actions) i Source Control. Sync Changes är knappen i Source Control och ikonen med två pilar nere till vänster. Siffrorna där, till exempel ↓1 ↑2, betyder en commit att hämta och två att skicka. De visar läget från senaste gången VS Code hämtade, så gör Fetch om du vill vara säker.

![Statusraden nere till vänster i VS Code: branchen main, ikonen med två pilar för Sync Changes, och inga fel eller varningar.](images/github-guide/vscode-status-bar-sync.png)

**origin** är namnet Git ger repot du gjorde clone av, i uppdragen din fork. `origin/main` är alltså `main` på GitHub, så som Git på din dator senast såg den.

**En branch som bara finns på GitHub** syns inte i VS Code förrän du har gjort Fetch. Sync hämtar den inte. Gör Fetch, klicka på branchnamnet nere till vänster och välj den som börjar med `origin/`. VS Code skapar då branchen på din dator.

I Settings finns Git: Autofetch, som gör Fetch med jämna mellanrum. Den är avstängd från början.

> **I uppdragen:** appen ser bara det som Git på din dator vet om GitHub. En push syns direkt. Men en merge som har gjorts på GitHub syns först när du har gjort Fetch eller Pull. Testa det i uppdrag 4, Hoppsan.

<details>
<summary>Samma sak i terminalen</summary>

```bash
git fetch                       # hämta nytt från GitHub, utan att ändra dina filer
git pull                        # hämta och ta in i branchen du står på
git switch feature/bar-special  # byt till en branch som finns på GitHub
```

</details>

## Merge conflict

En **merge conflict** uppstår när två branches har ändrat samma rad på olika sätt. Git kan inte veta vilken som ska gälla, så du får välja. Det är inget fel, det händer hela tiden i projekt där flera arbetar.

### I VS Code

Byt till branchen som ska ta emot ändringarna. Klicka på de tre prickarna (More Actions) i Source Control → Branch → Merge… och välj branchen som ska in. Blir det en konflikt hamnar filen under Merge Changes, och i filen ser det ut så här:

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

![En merge conflict i VS Code, med tre markeringar.](images/github-guide/vscode-merge-conflict.png)

*__A__ Knapparna Accept Current Change, Accept Incoming Change, Accept Both Changes och Compare Changes. __B__ Current: det som finns i `main`, specialen soppa. __C__ Incoming: det som kommer in från `feature/cafe-pie`, specialen paj.*

Välj och spara filen. Klicka sedan på `+` vid filen under Merge Changes och på Continue, som gör commiten. Då är mergen klar. I äldre versioner av VS Code heter knappen Commit.

Medan konflikten pågår visar sidan på din dator en röd ruta, eftersom markeringarna inte är giltig kod. Den försvinner när du har valt och sparat.

Nere till höger i filen finns knappen Resolve in Merge Editor. Den öppnar en vy med tre rutor: det som kommer in, det du har och resultatet längst ner. Där väljer du med Accept Incoming eller Accept Current, eller skriver själv i resultatet, och klickar Complete Merge. Det gör samma sak som knapparna i filen.

Vill du avbryta och börja om: öppna Command Palette och välj Git: Abort Merge.

### På GitHub

Har en pull request en konflikt står det "This branch has conflicts that must be resolved" på PR-sidan. Klicka på Resolve conflicts. Filen öppnas med samma markeringar som ovan. Ta bort raden du inte vill ha och markeringarna, klicka Mark as resolved och sedan Commit merge. Därefter kan du merga PR:en som vanligt.

Knappen finns bara för enkla konflikter. Är den grå får du lösa konflikten i VS Code.

> **I uppdragen:** två branches ändrar samma special. Testa det i uppdrag 5, Bråk om specialen.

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

Originalet fortsätter att ändras efter att du har gjort din fork. Du hämtar ändringarna med **Sync fork**: på din forks sida, ovanför fillistan, finns rullgardinen Sync fork. Välj Update branch. Då hämtas det nya från originalets `main` till din `main` på GitHub. Gör sedan Pull i VS Code.

<!-- 1.1: add delivery here. A delivery is an update that the original puts on the branch `delivery`. The PR goes from the original's `delivery` to your own `main`, so it is the one exception to "both base and compare should be your repo" in Pull request och merge. -->

Har uppdateringen ändrat `package.json`, kör `npm install` igen, så att nya beroenden kommer med.

Uppdateringar från originalet rör aldrig `src/my/`. Har du ändrat filer utanför den mappen kan det bli en merge conflict när en uppdatering kommer. Det går att lösa, se [Merge conflict](#merge-conflict).

**Klicka aldrig på Discard … commits i Sync fork.** Om Sync fork hittar en konflikt erbjuder GitHub att slänga dina egna commits. Det tar bort ditt arbete i forken. Välj att öppna en pull request i stället, eller be om hjälp. (Det är inte samma sak som Discard Changes i VS Code, som bara slänger osparade ändringar i en fil.)

## I riktiga projekt

Det här stöter du på när du börjar arbeta i projekt med andra.

### Organisationer

En **organisation** är ett konto på GitHub som ägs av flera personer, till exempel ett företag, en förening eller en kurs. Repona hör till organisationen och inte till en person, så arbetet finns kvar om någon slutar. Det är bra att ha minst två ägare.

Man blir medlem genom en inbjudan, som gäller i 7 dagar. En ägare kan skicka den igen under People → Failed invitations. En organisation kan kräva 2FA, och då måste du slå på det innan du kan tacka ja.

### Issues och projects

**Issues** är ärenden: en bugg, en idé eller något som ska göras. De kallas också tickets. I agila projekt skrivs de ofta som user stories, som beskriver vad någon behöver och varför. Issues ligger under fliken Issues i ett repo, och var och en kan ha kommentarer, etiketter och en person som ansvarar.

**Projects** är en tavla där issues flyttas mellan kolumner, i GitHubs mall Todo, In Progress och Done. En sådan tavla kallas ofta en **kanban-tavla**. Kanban används i agila metoder, sätt att leda projekt i små steg som är vanliga inom mjukvaruutveckling. Tavlan finns under fliken Projects, och samma issues kan också visas som en tabell.

code-and-craft har sina issues under fliken Issues i originalet. Där kan du se hur det ser ut i ett riktigt projekt.

### Skydda main

I ett projekt där flera arbetar brukar `main` skyddas, så att ändringar bara kan komma in med en pull request och ingen kan skriva över historiken. Det ställs in under Settings → Rules → Rulesets.

> **I uppdragen:** skydda inte `main` i din fork, eftersom du pushar direkt till `main` i uppdrag 2.

### Gränser att känna till

- GitHub varnar när du pushar en fil över 50 MiB och tar inte emot filer över 100 MiB. Via webbläsaren går det högst 25 MiB.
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
| `git push -u origin <namn>` | Skickar upp en ny branch första gången |
| `git fetch` | Hämtar nytt från GitHub, utan att ändra dina filer |
| `git pull` | Hämtar och tar in ändringarna från GitHub i branchen du står på |
| `git switch -c <namn>` | Skapar en branch och byter till den |
| `git switch <namn>` | Byter branch |
| `git branch` | Visar dina branches |
| `git merge <namn>` | Tar in en annan branch i den du står på |
| `git merge --abort` | Avbryter en merge som har gett en konflikt |
| `git log --oneline` | Visar historiken, en commit per rad, med id |
| `git restore <fil>` | Discard Changes: slänger ändringarna i filen |
| `git reset --soft HEAD~1` | Undo Last Commit: tar bort senaste commiten och behåller ändringarna |
| `git revert --no-edit <id>` | Gör en revert av en commit. För en merge-commit: lägg till `-m 1` |
| `git clone <adress>` | Hämtar ett repo från GitHub till din dator |
| `git config user.email` | Visar adressen Git skriver i dina commits |

## Om något blir fel

| Om det här händer | Testa det här | Läs mer |
| --- | --- | --- |
| `git`, `node` eller `npm` känns inte igen i terminalen | Installera programmet och starta om VS Code | [Första gången?](#första-gången) |
| GitHub säger "Email domain could not be verified" när du skapar konto | Använd en annan adress än Outlook eller Hotmail | [Skapa ett konto på GitHub](#skapa-ett-konto-på-github) |
| Webbläsaren visar en röd ruta efter att du har sparat | Skriv `npm run check` i terminalen. Den säger vilken rad det gäller | [Din fil i src/my](#din-fil-i-srcmy) |
| Sidan på din dator visar inte en ändring efter Pull, merge, Undo eller Discard | Ladda om sidan med F5 | [Starta sidan på din dator](#starta-sidan-på-din-dator) |
| Fliken Actions visar en text om att workflows inte körs | Klicka på knappen och slå på Actions | [Actions och Pages](#actions-och-pages) |
| Ändringen syns inte på din sida på GitHub | Kontrollera att den finns i `main` på GitHub och att körningen i Actions är klar | [Actions och Pages](#actions-och-pages) |
| Körningen i Actions har ett rött kryss | Klicka på körningen och läs felet | [Actions och Pages](#actions-och-pages) |
| Git säger att LF kommer att ersättas med CRLF | Ingenting, det är ofarligt | [LF och CRLF](#lf-och-crlf) |
| VS Code säger att du måste ställa in `user.name` och `user.email` | Ställ in dem i terminalen | [Berätta för Git vem du är](#berätta-för-git-vem-du-är) |
| Dina commits på GitHub visar inte din bild | Använd en adress som finns på ditt konto, eller noreply-adressen | [Berätta för Git vem du är](#berätta-för-git-vem-du-är) |
| Git frågar efter lösenord, eller säger att lösenord inte stöds | Logga in via webbläsaren när den öppnas | [Konto och 2FA](#konto-och-2fa) |
| VS Code frågar om staged changes när du gör en commit | Välj filerna med `+`, eller svara Yes | [Från sparad fil till GitHub](#från-sparad-fil-till-github) |
| En ändring kom inte med i commiten | Den låg under Changes. Klicka `+` vid filen och gör en commit till | [Från sparad fil till GitHub](#från-sparad-fil-till-github) |
| Push stoppas för att GitHub har något du inte har | Gör Pull först, sedan Push, eller använd Sync Changes | [Fetch, Pull och Sync](#fetch-pull-och-sync) |
| Push stoppas med "Can't push refs to remote", och Pull hjälper inte | Läs loggen under View → Output → Git. Står det `permission denied`, ange ditt konto i adressen | [Push stoppas med permission denied](#push-stoppas-med-permission-denied) |
| `git push` säger att branchen saknar upstream | Skriv `git push -u origin <namn>` första gången | [Branch](#branch) |
| En branch som finns på GitHub syns inte i VS Code | Gör Fetch | [Fetch, Pull och Sync](#fetch-pull-och-sync) |
| Appen har inte bockat av en merge du har gjort på GitHub | Gör Fetch eller Pull | [Fetch, Pull och Sync](#fetch-pull-och-sync) |
| Appen bockar inte av din branch | Kontrollera att världens namn står i branchnamnet | [Namn på branches](#namn-på-branches) |
| PR:en ska till `Digital-Kompetens/code-and-craft` | Byt base repository till ditt eget repo | [Pull request och merge](#pull-request-och-merge) |
| Knappen Revert syns inte | Har du redan klickat på den: gör en pull request från `revert-…`-branchen. Annars har PR:en inte mergats på GitHub. Använd terminalen | [Revert](#revert) |
| `git revert` säger att commiten är en merge | Lägg till `-m 1` | [Revert](#revert) |
| Du har gjort en commit på fel branch | Gör Undo Last Commit, byt branch och gör en commit igen | [Undo Last Commit](#undo-last-commit) |
| En textredigerare med rader som börjar med `~` öppnas i terminalen | Tryck Esc, skriv `:wq` och tryck Enter | [Revert](#revert) |
| Filen har rader med `<<<<<<<` och `>>>>>>>` | Det är en merge conflict. Välj vad som ska gälla | [Merge conflict](#merge-conflict) |
| Sync fork erbjuder att slänga dina commits (Discard … commits) | Klicka inte. Öppna en pull request eller be om hjälp | [Hålla forken uppdaterad](#hålla-forken-uppdaterad) |
