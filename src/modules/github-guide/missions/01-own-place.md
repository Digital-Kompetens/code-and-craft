# Eget ställe

Du gör en egen kopia av code-and-craft på GitHub och slår på en egen sida som visar den. Allt görs i webbläsaren. När du är klar har du en adress till din sida som du kan öppna var som helst.

Uppdragen bygger på varandra, så ta dem i tur och ordning första gången. Inget är låst: du kan gå tillbaka, göra om ett uppdrag eller öva på det du vill. De två runda bockarna nedan bockar appen av när du öppnar din egen sida. På originalets sida gör du det själv.

## Det här behövs

Ett konto på GitHub, inloggat i webbläsaren. Har du inget, se [Skapa ett konto på GitHub](../../../../handbooks/github-guide.md#skapa-ett-konto-på-github).

## Checklista

- Gör en fork av [code-and-craft](https://github.com/Digital-Kompetens/code-and-craft) med knappen Fork. Låt rutan Copy the `main` branch only vara ikryssad <!-- git: fork -->
- Kontrollera att du är i din fork: uppe till vänster står ditt användarnamn, inte `Digital-Kompetens/code-and-craft`. Det är där du arbetar från och med nu
- Slå på Actions: fliken Actions i din fork → I understand my workflows, go ahead and enable them
- Välj källa för Pages: Settings → Pages → Source: GitHub Actions
- Publicera sidan: fliken Actions → Deploy to GitHub Pages → Run workflow
- Öppna din sida när körningen har fått en grön bock. Adressen står under Settings → Pages <!-- git: pages -->
- Byt länken under About till din egen sida: kugghjulet vid About på forkens förstasida → kryssa i Use your GitHub Pages website → Save changes

## Om något blir fel

- **Knappen Fork leder till ett repo du redan har.** Du har redan en fork. Använd den.
- **Run workflow syns inte.** Välj Deploy to GitHub Pages i listan till vänster först.
- **Körningen fick ett rött kryss.** Kontrollera att Source är GitHub Actions under Settings → Pages. Öppna sedan körningen och klicka Re-run all jobs. Se [Actions och Pages](../../../../handbooks/github-guide.md#actions-och-pages).
- **Sidan visar 404.** Den första publiceringen kan ta en stund. Vänta en minut och ladda om.
- **Du vet inte vilken sida du tittar på.** Se [Var finns vad?](../../../../handbooks/github-guide.md#var-finns-vad).
- **Länken under About går till originalets sida**, `digital-kompetens.github.io/code-and-craft`. Byt länken, se sista punkten i checklistan.

[Läs mer om fork i handboken](../../../../handbooks/github-guide.md#fork)
