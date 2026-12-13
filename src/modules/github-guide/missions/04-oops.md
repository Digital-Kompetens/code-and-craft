# Hoppsan

> Platshållare: `{world}` är din värld (`bar`, `inn` eller `cafe`), `{myFile}` är din fil (`my-bar.js`, `my-inn.js` eller `my-cafe.js`), `{owner}` är ditt användarnamn på GitHub och `{repo}` är namnet på ditt repo, till exempel `code-and-craft-kim`. I appen står rätt namn redan ifyllt.

Den nya rätten från uppdrag 3 kommer in i `main` med en pull request och en merge. Sedan visar det sig att den inte skulle ut än. Du ångrar den med en revert, och ser att ingenting försvinner ur historiken.

## Det här behövs

Uppdrag 3 klart, med branchen `feature/{world}-menu` på din dator.

## Checklista

- Skicka upp branchen `feature/{world}-menu` med Publish Branch i VS Code <!-- git: push menu -->
- Gå till din fork på GitHub och klicka Compare & pull request
- Byt base repository till ditt eget repo, `{owner}/{repo}`. GitHub föreslår originalet
- Skriv en rubrik och klicka Create pull request
- Klicka Merge pull request (Create a merge commit) och sedan Confirm merge <!-- git: merge -->
- Byt till `main` i VS Code och gör Pull <!-- git: pull -->
- Hoppsan, rätten skulle inte ut än. Reverten görs på GitHub, inte i VS Code: klicka Revert på sidan för pull requesten, på raden där det står att den mergades. Det öppnar en ny pull request. Klicka Create pull request, Merge pull request och Confirm merge
- Gör Pull i `main` igen. Rätten är borta från menyn, men finns kvar i historiken. Syns den kvar på sidan, ladda om med F5 <!-- git: revert -->
- Frivilligt: gör en revert av reverten på samma sätt och gör Pull, så kommer rätten tillbaka

## Visa hur på GitHub

1. Gå till din fork, github.com/{owner}/{repo}. Efter Publish Branch står en gul ruta om att `feature/{world}-menu` har fått en push. Klicka Compare & pull request i den. Syns den inte: fliken Pull requests → New pull request.
2. Överst står base repository: `Digital-Kompetens/code-and-craft`. Klicka på den och välj `{owner}/{repo}`. Sidan laddas om.
3. Kontrollera raden: base `main` till vänster, compare `feature/{world}-menu` till höger. Står compare på något annat, välj branchen där.
4. Skriv en rubrik och klicka Create pull request.
5. Klicka Merge pull request och sedan Confirm merge. Står det Squash and merge eller Rebase and merge på knappen, välj Create a merge commit med pilen bredvid.
6. Reverten: rulla ner till raden där det står att pull requesten mergades och klicka Revert. Gå inte från sidan som öppnas. Klicka Create pull request, Merge pull request och Confirm merge.

## Visa hur i VS Code

Pull requesten, mergen och reverten görs på GitHub. I VS Code gör du bara det här:

1. Source Control → Publish Branch.
2. Efter mergen på GitHub: klicka på branchnamnet nere till vänster → `main`. Source Control → de tre prickarna (More Actions) → Pull.
3. Efter reverten på GitHub: Pull igen.

## Visa kommandot i terminalen

```bash
git push -u origin feature/{world}-menu
# pull request och merge görs på GitHub
git switch main
git pull
# revert i terminalen i stället för knappen på GitHub:
git log --oneline                 # hitta merge-commiten
git revert -m 1 --no-edit <id>
git push
```

## Om något blir fel

- **Du hittar inte sidan där du skapar pull requesten.** Öppna länken [github.com/{owner}/{repo}/compare/main...feature/{world}-menu](https://github.com/{owner}/{repo}/compare/main...feature/{world}-menu). Den går direkt dit, med ditt eget repo som base.
- **PR:en ska till `Digital-Kompetens/code-and-craft`.** Byt base repository till ditt eget repo. Se [Pull request och merge](../../../../handbooks/github-guide.md#pull-request-och-merge).
- **Appen har inte bockat av mergen.** En merge på GitHub syns i appen först efter Fetch eller Pull. Se [Fetch, Pull och Sync](../../../../handbooks/github-guide.md#fetch-pull-och-sync).
- **Knappen säger Squash and merge eller Rebase and merge.** Välj Create a merge commit med pilen bredvid. Appen känner bara igen en merge-commit.
- **Du har stängt sidan för pull requesten.** Fliken Pull requests i din fork → Closed. Där ligger den mergade.
- **Du gick från sidan efter att ha klickat Revert, och nu är knappen borta.** GitHub skapade en branch när du klickade, till exempel `revert-1-feature/{world}-menu` (siffran är numret på pull requesten). Fliken Pull requests → New pull request. Byt base repository till ditt eget repo och välj `revert-…`-branchen vid compare. Se [Revert](../../../../handbooks/github-guide.md#revert).
- **Knappen Revert syns inte, och du har inte klickat på den.** Den finns bara på pull requests som har mergats på GitHub. Använd terminalen. Se [Revert](../../../../handbooks/github-guide.md#revert).
- **Menyn ändras inte efter Pull.** Pull ändrar filen utan att du skriver i den. Ladda om sidan med F5.

[Läs mer om att ångra med revert i handboken](../../../../handbooks/github-guide.md#revert)
