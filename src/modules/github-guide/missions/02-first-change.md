# Första skiftet

> Platshållare: `{world}` är din värld (`bar`, `inn` eller `cafe`) och `{myFile}` är din fil (`my-bar.js`, `my-inn.js` eller `my-cafe.js`). I appen står rätt namn redan ifyllt.

Du hämtar din fork till datorn, startar sidan och gör din första ändring: dagens special. Sedan sparar du den med en commit och skickar upp den, så att den syns på din sida på GitHub. Här gör du det direkt i `main`. I riktiga projekt arbetar man på en branch, och det gör du från uppdrag 3.

## Det här behövs

Uppdrag 1 klart, så att du har en fork med en egen sida. VS Code, Git och Node 24 eller senare, se [Första gången?](../../../../handbooks/github-guide.md#första-gången).

## Checklista

- Gör clone av din fork och öppna den i VS Code
- Starta sidan med `npm install` och `npm run dev`, och välj din värld i appen
- Skriv dagens special i `src/my/github-guide/{myFile}` och spara <!-- show: special -->
- Gör en commit med ett meddelande som `Add today's special` <!-- git: commit -->
- Skicka upp den med Sync Changes <!-- git: push -->
- Se specialen på din sida på GitHub när körningen i Actions är klar

## Visa hur i VS Code

1. Command Palette (Ctrl+Shift+P, på Mac Cmd+Shift+P) → Git: Clone → Clone from GitHub. Första gången loggar du in: Allow i VS Code, sedan Authorize Visual Studio Code i webbläsaren. Välj din fork i listan, välj en mapp och Open. Svara Yes, I trust the authors. Alla rutorna i ordning står under [Clone](../../../../handbooks/github-guide.md#clone).
2. Terminal → New Terminal. Skriv `npm install` och sedan `npm run dev`. Öppna adressen som visas.
3. Öppna `src/my/github-guide/{myFile}`. Skriv något mellan citattecknen på raden `specialOfTheDay` och spara.
4. Source Control → `+` vid filen → skriv meddelandet → Commit. `+` behövs inte om VS Code tar med allt direkt, se [Från sparad fil till GitHub](../../../../handbooks/github-guide.md#från-sparad-fil-till-github).
5. Sync Changes. Första gången öppnas webbläsaren igen, med Authorize Git Credential Manager på Windows. Klicka Authorize.

## Visa kommandot i terminalen

```bash
git clone https://github.com/ANVÄNDARNAMN/code-and-craft.git
cd code-and-craft
npm install
npm run dev
```

`npm run dev` håller terminalen upptagen. Öppna en ny terminal för resten:

```bash
# skriv dagens special i {myFile} och spara
git add src/my/github-guide/{myFile}
git commit -m "Add today's special"
git push
```

## Om något blir fel

- **Webbläsaren visar en röd ruta.** Skriv `npm run check` i terminalen. Den säger vilken rad det gäller. Se [Din fil i src/my](../../../../handbooks/github-guide.md#din-fil-i-srcmy).
- **VS Code ber dig ställa in `user.name` och `user.email`.** Se [Berätta för Git vem du är](../../../../handbooks/github-guide.md#berätta-för-git-vem-du-är).
- **Git säger att LF kommer att ersättas med CRLF.** Det är ofarligt.
- **Specialen syns inte på din sida.** Kontrollera att körningen i Actions är klar, och att du tittar på din egen sida och inte originalets. Se [Actions och Pages](../../../../handbooks/github-guide.md#actions-och-pages) och [Var finns vad?](../../../../handbooks/github-guide.md#var-finns-vad).
- **Push stoppas med "Can't push refs to remote", och Pull hjälper inte.** Öppna View → Output → Git. Står det `permission denied` har Git loggat in med ett annat konto. Se [Push stoppas med permission denied](../../../../handbooks/github-guide.md#push-stoppas-med-permission-denied).

[Läs mer om commit och push i handboken](../../../../handbooks/github-guide.md#commit-och-push)
