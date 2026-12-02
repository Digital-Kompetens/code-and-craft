# Code & Craft

En träningsapp för Git och GitHub. Du gör en egen kopia av ett påhittat ställe i en av tre världar och övar i din egen takt. Du kan inte förstöra något: allt går att ändra tillbaka.

| Värld | Värd | Stämning |
| --- | --- | --- |
| Baren vid bältets ände | SERV-7, en servicebot som har sett allt | Rymd, torr humor |
| Värdshuset Halva Draken | Mäster Brokk, dramatisk värdshusvärd | Fantasy, storslaget |
| Kafé Paradox | Madame Paradox, baristan som minns dig fast ni inte har träffats | Tid och tyngdkraft är frivilliga |

Alla tre världarna har samma kod. Det enda som skiljer är texterna och utseendet.

## Kom igång

- **[Handboken: Git och GitHub](handbooks/github-guide.md)** förklarar allt och går att läsa för sig.
- **Uppdragen** är övningarna, i ordning:
  - [Uppdrag 1: Eget ställe](src/modules/github-guide/missions/01-own-place.md): fork och en egen sida, allt på GitHub
  - [Uppdrag 2: Första skiftet](src/modules/github-guide/missions/02-first-change.md): clone, din första ändring, commit och push
  - [Uppdrag 3: Egen branch](src/modules/github-guide/missions/03-own-branch.md): branch och att ångra lokalt
  - [Uppdrag 4: Hoppsan](src/modules/github-guide/missions/04-oops.md): pull request, merge, pull och revert
  - [Uppdrag 5: Bråk om specialen](src/modules/github-guide/missions/05-special-dispute.md): merge conflict
  - Uppdrag 6, Ny leverans, kommer i nästa version.

## Köra sidan på din egen dator

Kräver Node 24 eller senare.

```bash
npm install
npm run dev
```

Öppna adressen som visas, oftast `http://localhost:5173`. Sidan uppdateras när du sparar.

| Kommando | Gör |
| --- | --- |
| `npm run dev` | Startar sidan lokalt |
| `npm run check` | Kontrollerar dina filer i `src/my/` |
| `npm run build` | Kontrollerar och bygger den färdiga sidan |
| `npm test` | Kör testerna |

Licens: MIT. Se [LICENSE](LICENSE).
