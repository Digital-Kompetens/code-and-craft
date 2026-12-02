# Hoppsan

> Platshållare: `{world}` är din värld (`bar`, `inn` eller `cafe`), `{myFile}` är din fil (`my-bar.js`, `my-inn.js` eller `my-cafe.js`) `{owner}` är ditt användarnamn på GitHub och `{repo}` är namnet på ditt repo, oftast `code-and-craft`. I appen står rätt namn redan ifyllt.

Den nya rätten från uppdrag 3 kommer in i `main` med en pull request och en merge. Sedan visar det sig att den inte skulle ut än. Du ångrar den med en revert, och ser att ingenting försvinner ur historiken.

## Det här behövs

Uppdrag 3 klart, med branchen `feature/{world}-menu` på din dator.

## Checklista

- Skicka upp branchen `feature/{world}-menu` med Publish Branch
- Öppna en pull request i din egen fork: [github.com/{owner}/{repo}/compare/main...feature/{world}-menu](https://github.com/{owner}/{repo}/compare/main...feature/{world}-menu)
- Kontrollera att både base och compare är ditt repo
- Merga med Merge pull request (Create a merge commit) <!-- git: merge -->
- Byt till `main` i VS Code och gör Pull <!-- git: pull -->
- Hoppsan, rätten skulle inte ut än. Klicka Revert längst ner på den mergade pull requesten och merga den nya pull requesten
- Gör Pull i `main` igen. Rätten är borta från menyn, men finns kvar i historiken <!-- git: revert -->
- Frivilligt: gör en revert av reverten på samma sätt, så kommer rätten tillbaka

## Visa hur i VS Code

1. Source Control → Publish Branch.
2. Öppna länken i checklistan, skriv en rubrik och klicka Create pull request.
3. Klicka Merge pull request och Confirm merge.
4. Klicka på branchnamnet nere till vänster → `main`. Source Control → de tre prickarna (More Actions) → Pull.
5. Efter reverten på GitHub: Pull igen.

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

- **PR:en ska till `Digital-Kompetens/code-and-craft`.** Byt base repository till ditt eget repo, eller använd länken i checklistan. Se [Pull request och merge](../../../../handbooks/github-guide.md#pull-request-och-merge).
- **Appen har inte bockat av mergen.** En merge på GitHub syns i appen först efter Fetch eller Pull. Se [Fetch, Pull och Sync](../../../../handbooks/github-guide.md#fetch-pull-och-sync).
- **Knappen säger Squash and merge eller Rebase and merge.** Välj Create a merge commit med pilen bredvid. Appen känner bara igen en merge-commit.
- **Knappen Revert syns inte.** Den finns bara på pull requests som har mergats på GitHub. Använd terminalen. Se [Revert](../../../../handbooks/github-guide.md#revert).

[Läs mer om att ångra med revert i handboken](../../../../handbooks/github-guide.md#revert)
