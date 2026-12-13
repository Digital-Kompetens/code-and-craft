# Egen branch

> Platshållare: `{world}` är din värld (`bar`, `inn` eller `cafe`) och `{myFile}` är din fil (`my-bar.js`, `my-inn.js` eller `my-cafe.js`). I appen står rätt namn redan ifyllt.

Du provar en ny rätt på en egen branch, så att `main` inte påverkas förrän du är nöjd. På vägen testar du två sätt att ångra: Undo Last Commit, som tar tillbaka en commit, och Discard Changes, som slänger en ändring som inte är i en commit än. Osäker på ett steg? Visa hur ligger direkt under listan, steg för steg.

## Det här behövs

Uppdrag 2 klart. VS Code med din fork öppen och sidan igång med `npm run dev`.

## Checklista

- Skapa branchen `feature/{world}-menu` <!-- git: branch -->
- Lägg till en rätt i menyn i `src/my/github-guide/{myFile}` och spara <!-- show: menu -->
- Gör en commit med ett meddelande som `Add a dish to the menu`
- Ångra commiten med Undo Last Commit. Ändringen ligger kvar under Staged Changes
- Ändra priset och spara. Den nya ändringen hamnar under Changes, så klicka `+` vid filen innan du gör en commit igen. Annars kommer bara den första ändringen med
- Ändra öppettiderna och spara. Slå sedan bort ändringen med Discard Changes. Öppettiderna blir som förut <!-- show: hours -->

## Visa hur i VS Code

1. Klicka på `main` nere till vänster → Create new branch → skriv `feature/{world}-menu` och tryck Enter.
2. I `{myFile}`: kopiera ett helt block `{ ... },` i `menu` och klistra in det under. Byt namn, beskrivning och pris.
3. Source Control → `+` vid filen → meddelande → Commit.
4. Source Control → de tre prickarna (More Actions) → Commit → Undo Last Commit.
5. Ändra priset och spara. Nu står filen både under Staged Changes (rätten) och under Changes (priset). Klicka `+` vid filen under Changes och gör en commit.
6. Ändra öppettiderna och spara. Håll musen över filen under Changes och klicka på den böjda pilen (Discard Changes), eller högerklicka på filen → Discard Changes. VS Code frågar om du är säker. Klicka Discard File.

## Visa kommandot i terminalen

```bash
git switch -c feature/{world}-menu
# lägg till en rätt i menyn och spara
git add src/my/github-guide/{myFile}
git commit -m "Add a dish to the menu"
git reset --soft HEAD~1          # Undo Last Commit
# ändra priset och spara
git add src/my/github-guide/{myFile}
git commit -m "Add a dish to the menu"
# ändra öppettiderna och spara
git restore src/my/github-guide/{myFile}   # Discard Changes
```

## Om något blir fel

- **Appen bockar inte av din branch.** Kontrollera att `{world}` står som ett eget ord i branchnamnet. Se [Namn på branches](../../../../handbooks/github-guide.md#namn-på-branches).
- **Du gjorde en commit på `main` i stället.** Gör Undo Last Commit, byt till din branch och gör en commit där. Se [Undo Last Commit](../../../../handbooks/github-guide.md#undo-last-commit).
- **Priset kom inte med i commiten.** Det låg under Changes. Klicka `+` vid filen och gör en commit till. Se [Undo Last Commit](../../../../handbooks/github-guide.md#undo-last-commit).
- **Sidan visar inte ändringen.** Undo Last Commit och Discard Changes ändrar filen utan att du skriver i den. Ladda om sidan med F5.
- **Webbläsaren visar en röd ruta efter att du har lagt till en rätt.** Ofta saknas ett kommatecken efter `}`. Skriv `npm run check`.

[Läs mer om branches och att ångra i handboken](../../../../handbooks/github-guide.md#branch)
