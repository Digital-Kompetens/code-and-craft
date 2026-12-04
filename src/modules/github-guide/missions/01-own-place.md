# Eget ställe

Du kommer att få göra en egen kopia av code-and-craft, publicera den som en egen sida och starta den på din dator. Osäker på ett steg? Visa hur ligger direkt under listan, steg för steg.

Inget är låst, så du kan gå tillbaka, göra om ett uppdrag eller öva på det du vill. Uppdragen bygger på varandra, så första gången är det bra att ta dem i ordning.

## Det här behövs

Ett konto på GitHub, inloggat i webbläsaren. Har du inget, se [Skapa ett konto på GitHub](../../../../handbooks/github-guide.md#skapa-ett-konto-på-github). På datorn behövs VS Code, Git och Node 24 eller senare, se [Första gången?](../../../../handbooks/github-guide.md#första-gången).

## Checklista

- Gör en fork av [code-and-craft](https://github.com/Digital-Kompetens/code-and-craft) med knappen Fork. Lägg till något eget sist i namnet, till exempel ditt namn. Låt rutan Copy the `main` branch only vara ikryssad <!-- git: fork -->
- I din fork (ditt användarnamn står uppe till vänster): fliken Actions → I understand my workflows, go ahead and enable them
- Settings → Pages → Source: GitHub Actions
- Fliken Actions → Deploy to GitHub Pages → Run workflow
- Öppna din sida när körningen har fått en grön bock. Adressen står under Settings → Pages
- Byt länken under About till din sida. About finns på repots förstasida, under fliken Code: kugghjulet → Use your GitHub Pages website → Save changes
- Gör en clone av din fork och öppna den i VS Code
- Starta appen: `npm install` och sedan `npm run dev` i terminalen. Öppna `localhost:5173`
- Välj din värld i appen på datorn. Den minns inte vad du valde på originalets sida <!-- where: home -->

## Visa hur på GitHub

1. Öppna [code-and-craft](https://github.com/Digital-Kompetens/code-and-craft) och klicka Fork uppe till höger. Vid Repository name lägger du till något eget sist, till exempel `code-and-craft-kim`. Det kan vara vad som helst, så länge du ser att det är ditt. Låt Copy the `main` branch only vara ikryssad och klicka Create fork.
2. Nu är du i din fork: uppe till vänster står ditt användarnamn och namnet du valde. Klicka fliken Actions och sedan I understand my workflows, go ahead and enable them.
3. Klicka fliken Settings och sedan Pages i menyn till vänster. Under Build and deployment väljer du Source: GitHub Actions.
4. Klicka fliken Actions. Välj Deploy to GitHub Pages i listan till vänster, klicka Run workflow och sedan den gröna knappen Run workflow.
5. Vänta tills körningen har fått en grön bock. Det tar ungefär en minut. Gå till Settings → Pages. Där står adressen till din sida, med knappen Visit site.
6. Klicka fliken Code. Till höger står About med ett kugghjul. Klicka kugghjulet, kryssa i Use your GitHub Pages website och klicka Save changes.

## Visa hur i VS Code

1. Command Palette (Ctrl+Shift+P, på Mac Cmd+Shift+P) → Git: Clone → Clone from GitHub. Första gången loggar du in, så att VS Code får hämta dina repon från GitHub: Allow i VS Code, sedan Authorize Visual Studio Code i webbläsaren. Välj din fork i listan, välj en mapp och Open. Svara Yes, I trust the authors. Alla rutorna i ordning står under [Clone](../../../../handbooks/github-guide.md#clone).
2. Terminal → New Terminal. Skriv `npm install` och tryck Enter. När det är klart skriver du `npm run dev`.
3. Håll ned Ctrl (på Mac Cmd) och klicka på adressen `http://localhost:5173/` i terminalen. Appen öppnas i webbläsaren.
4. Välj din värld uppe i appen.

## Visa kommandot i terminalen

Byt ANVÄNDARNAMN mot ditt användarnamn och REPONAMN mot namnet på din fork:

```bash
git clone https://github.com/ANVÄNDARNAMN/REPONAMN.git
cd REPONAMN
npm install
npm run dev
```

## Om något blir fel

- **Knappen Fork leder till ett repo du redan har.** Du har redan en fork. Använd den.
- **Run workflow syns inte.** Välj Deploy to GitHub Pages i listan till vänster först.
- **Körningen fick ett rött kryss.** Kontrollera att Source är GitHub Actions under Settings → Pages. Öppna sedan körningen och klicka Re-run all jobs. Se [Actions och Pages](../../../../handbooks/github-guide.md#actions-och-pages).
- **Sidan visar 404.** Den första publiceringen kan ta en stund. Vänta en minut och ladda om.
- **Länken under About går till originalets sida**, `digital-kompetens.github.io/code-and-craft`. Byt länken, se raden om About i checklistan.
- **Terminalen säger `Port 5173 is already in use`, följt av många rader som börjar med `at`.** Det ser värre ut än det är. Appen är redan igång i en annan terminal. Använd den, eller stäng den med Ctrl+C och starta igen. Appen byter inte port själv, eftersom dina bockar sparas för just adressen `localhost:5173`.
- **Du vet inte vilken sida du tittar på.** Se [Var finns vad?](../../../../handbooks/github-guide.md#var-finns-vad).

[Läs mer om fork i handboken](../../../../handbooks/github-guide.md#fork)
