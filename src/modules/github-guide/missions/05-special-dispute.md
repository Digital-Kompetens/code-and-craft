# Bråk om specialen

> Platshållare: `{world}` är din värld (`bar`, `inn` eller `cafe`) och `{myFile}` är din fil (`my-bar.js`, `my-inn.js` eller `my-cafe.js`). I appen står rätt namn redan ifyllt.

Två branches vill ha olika special. Den första kommer in utan problem, men den andra har ändrat samma rad, och Git kan inte veta vilken som ska gälla. Det är en merge conflict, och du väljer.

## Det här behövs

Uppdrag 2 klart. VS Code med din fork öppen, på `main`, och sidan igång med `npm run dev`. Gör Pull först, så att `main` är uppdaterad.

## Checklista

- Skapa branchen `feature/{world}-soup` från `main`. Byt specialen till en soppa och gör en commit
- Byt till `main`. Skapa branchen `feature/{world}-pie`. Byt specialen till en paj och gör en commit
- Byt till `main` och merga in `feature/{world}-soup`. Det går utan konflikt
- Merga in `feature/{world}-pie`. Nu blir det en konflikt i `{myFile}`
- Välj vilken special som ska gälla, spara, klicka `+` vid filen och gör en commit <!-- show: special -->
- Skicka upp `main` med Sync Changes och se specialen på din sida

## Visa hur i VS Code

1. Kontrollera att du står på `main`. Skapa en branch med branchnamnet nere till vänster → Create new branch.
2. Byt specialen, spara, `+`, Commit. Gör samma sak för den andra branchen, och utgå från `main` båda gångerna.
3. Byt till `main`. Source Control → de tre prickarna (More Actions) → Branch → Merge… → välj branchen.
4. Vid konflikten: välj Accept Current Change, Accept Incoming Change eller Accept Both Changes ovanför raderna. Spara.
5. Klicka `+` vid filen under Merge Changes och sedan Commit.

## Visa kommandot i terminalen

```bash
git switch -c feature/{world}-soup
git commit -am "Make soup today's special"
git switch main
git switch -c feature/{world}-pie
git commit -am "Make pie today's special"
git switch main
git merge feature/{world}-soup
git merge feature/{world}-pie     # konflikt
# rätta filen och spara
git add src/my/github-guide/{myFile}
git commit --no-edit
git push
```

## Om något blir fel

- **Det blev ingen konflikt.** Båda branches måste utgå från samma `main` och ändra samma rad. Kontrollera att du bytte till `main` innan du skapade den andra.
- **Du vill börja om.** Command Palette → Git: Abort Merge. Allt blir som före mergen. Se [Merge conflict](../../../../handbooks/github-guide.md#merge-conflict).
- **Webbläsaren visar en röd ruta under konflikten.** Det är markeringarna `<<<<<<<` i filen. Den försvinner när du har valt och sparat.

Vill ni göra det i par: den ena bjuder in den andra som collaborator i sin fork (Settings → Collaborators). Var och en gör sin branch på sin dator och skickar upp den, och sedan mergar ni dem med två pull requests. Den andra får konflikten och löser den med Resolve conflicts på GitHub.

[Läs mer om merge conflict i handboken](../../../../handbooks/github-guide.md#merge-conflict)
