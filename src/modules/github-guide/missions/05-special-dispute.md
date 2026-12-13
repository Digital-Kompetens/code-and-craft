# Bråk om specialen

> Platshållare: `{world}` är din värld (`bar`, `inn` eller `cafe`) och `{myFile}` är din fil (`my-bar.js`, `my-inn.js` eller `my-cafe.js`). I appen står rätt namn redan ifyllt.

Två branches vill ha olika special. Den första kommer in utan problem, men den andra har ändrat samma rad, och Git kan inte veta vilken som ska gälla. Det är en merge conflict, och du väljer.

## Det här behövs

Uppdrag 2 klart. VS Code med din fork öppen, på `main`, och sidan igång med `npm run dev`. Gör Pull först, så att `main` är uppdaterad.

Allt utom sista steget händer på din dator. Brancherna behöver inte skickas upp till GitHub.

## Checklista

- Skapa branchen `feature/{world}-soup`: klicka på `main` nere till vänster → Create new branch <!-- git: branch soup -->
- Byt specialen i `{myFile}` till en soppa, spara och gör en commit <!-- show: special -->
- Byt tillbaka till `main`: klicka på branchnamnet nere till vänster och välj `main`. Specialen blir som förut
- Skapa branchen `feature/{world}-pie` på samma sätt <!-- git: branch pie -->
- Byt specialen till en paj, spara och gör en commit <!-- show: special -->
- Byt tillbaka till `main` igen
- Merga in soppan: Source Control → de tre prickarna (More Actions) → Branch → Merge… → välj `feature/{world}-soup`. Det går utan konflikt, och specialen blir soppan <!-- git: merge soup -->
- Merga in pajen på samma sätt, med `feature/{world}-pie`. Nu blir det en konflikt i `{myFile}`
- Välj vilken special som ska gälla, spara, klicka `+` vid filen under Merge Changes och sedan Continue. Det gör commiten för mergen <!-- git: merge pie --> <!-- show: special -->
- Skicka upp `main` med Sync Changes och se specialen på din sida
- Frivilligt: gör konflikten i par med någon. Se I par längst ner

## Visa hur i VS Code

Båda brancherna ska utgå från `main`. Kontrollera därför att det står `main` nere till vänster innan du skapar en branch.

Vid konflikten visar VS Code knappar ovanför raderna:

- Accept Current Change: behåll det som finns i `main`, soppan.
- Accept Incoming Change: ta det som kommer in, pajen.
- Accept Both Changes: behåll båda raderna och rätta själv, så att bara en `specialOfTheDay` blir kvar.

Spara filen. Klicka `+` vid filen under Merge Changes och sedan Continue (i äldre versioner av VS Code heter knappen Commit). Meddelandet är redan ifyllt.

Knappen Resolve in Merge Editor nere till höger öppnar en vy med tre rutor. Du behöver den inte här.

## Visa kommandot i terminalen

```bash
git switch -c feature/{world}-soup
# byt specialen till en soppa och spara
git commit -am "Make soup today's special"
git switch main
git switch -c feature/{world}-pie
# byt specialen till en paj och spara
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
- **Du hamnade i vyn med tre rutor (Merge Editor).** Klicka Accept Incoming eller Accept Current i en av de övre rutorna, eller skriv i Result längst ner. Klicka sedan Complete Merge. Se [Merge conflict](../../../../handbooks/github-guide.md#i-vs-code).
- **Sidan visar inte specialen du valde.** En merge ändrar filen utan att du skriver i den. Ladda om sidan med F5.

## I par

Frivilligt. Den ena bjuder in den andra som collaborator i sin fork (Settings → Collaborators). Var och en gör sin branch på sin dator och skickar upp den. Sedan mergar ni dem med två pull requests. Den som mergar den andra får konflikten och löser den med Resolve conflicts på GitHub. Se [Merge conflict på GitHub](../../../../handbooks/github-guide.md#på-github).

[Läs mer om merge conflict i handboken](../../../../handbooks/github-guide.md#merge-conflict)
