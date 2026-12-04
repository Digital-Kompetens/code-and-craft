# Första skiftet

> Platshållare: `{world}` är din värld (`bar`, `inn` eller `cafe`) och `{myFile}` är din fil (`my-bar.js`, `my-inn.js` eller `my-cafe.js`). I appen står rätt namn redan ifyllt.

Du kommer att få göra din första ändring: dagens special. Sedan sparar du den med en commit och skickar upp den, så att den syns på din publicerade sida. Här gör du det direkt i `main`. I riktiga projekt arbetar man på en branch, och det gör du från uppdrag 3.

## Det här behövs

Uppdrag 1 klart. Din fork öppen i VS Code och appen igång med `npm run dev` i terminalen. Har du stängt VS Code sedan sist öppnar du mappen igen, skriver `npm run dev` i terminalen och öppnar `localhost:5173`.

## Checklista

- Skriv dagens special i `src/my/github-guide/{myFile}` och spara <!-- show: special -->
- Gör en commit med ett meddelande som `Add today's special` <!-- git: commit -->
- Skicka upp den med Sync Changes <!-- git: push -->
- Öppna din publicerade sida när körningen i Actions är klar och ladda om den. Där syns specialen nu
- Frivilligt: klicka Git-historik uppe i appen. Där syns din commit, med specialen före och efter

## Visa hur i VS Code

1. Öppna `src/my/github-guide/{myFile}`. Skriv något mellan citattecknen på raden `specialOfTheDay` och spara. Specialen syns direkt i appen på din dator.
2. Source Control → `+` vid filen → skriv meddelandet → Commit. `+` behövs inte om VS Code tar med allt direkt, se [Från sparad fil till GitHub](../../../../handbooks/github-guide.md#från-sparad-fil-till-github).
3. Sync Changes. Första gången öppnas webbläsaren igen, med Authorize Git Credential Manager på Windows. Klicka Authorize.
4. Öppna fliken Actions i din fork på GitHub. När körningen har fått en grön bock öppnar du din publicerade sida och laddar om den.

## Visa kommandot i terminalen

`npm run dev` håller terminalen upptagen. Öppna en ny terminal för det här:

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
- **Specialen syns inte på din publicerade sida.** Ladda om sidan. Kontrollera sedan att körningen i Actions är klar, och att du tittar på din egen sida och inte originalets. Se [Actions och Pages](../../../../handbooks/github-guide.md#actions-och-pages) och [Var finns vad?](../../../../handbooks/github-guide.md#var-finns-vad).
- **Push stoppas med "Can't push refs to remote", och Pull hjälper inte.** Öppna View → Output → Git. Står det `permission denied` har Git loggat in med ett annat konto. Se [Push stoppas med permission denied](../../../../handbooks/github-guide.md#push-stoppas-med-permission-denied).

[Läs mer om commit och push i handboken](../../../../handbooks/github-guide.md#commit-och-push)
