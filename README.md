# Code & Craft

En träningsapp för Git och GitHub. Du gör en egen kopia av ett påhittat ställe i en av tre världar och övar i din egen takt. Du kan inte förstöra något: allt går att ändra tillbaka.

| Värld | Värd | Stämning |
| --- | --- | --- |
| Baren vid bältets ände | SERV-7, en servicebot som har sett allt | Rymd, torr humor |
| Värdshuset Halva Draken | Mäster Brokk, dramatisk värdshusvärd | Fantasy, storslaget |
| Kafé Paradox | Madame Paradox, baristan som minns dig fast ni inte har träffats | Tid och tyngdkraft är frivilliga |

Alla tre världarna har samma kod. Det enda som skiljer är texterna och utseendet.

![Appen i världen Baren vid bältets ände. Till vänster scenen med skylten, öppettiderna, menyn och servicebotten SERV-7, som säger något i en pratbubbla. Till höger panelen Uppdrag med uppdrag 1, Eget ställe: en kort beskrivning, en länk till handboken, vad som behövs och början på checklistan.](docs/images/app-missions-panel.png)

## Börja här

1. Öppna appen på [digital-kompetens.github.io/code-and-craft](https://digital-kompetens.github.io/code-and-craft/) och välj en värld högst upp. Panelen Uppdrag till höger visar uppdrag 1.
2. Gör uppdrag 1, Eget ställe. Du gör en egen kopia av appen, en fork, och får en egen sida. Allt görs i webbläsaren, och du behöver bara ett konto på GitHub.
3. Fortsätt med uppdragen på din egen sida. Där bockar appen av det den ser i Git. Från uppdrag 2 arbetar du också på din egen dator.

[Handboken: Git och GitHub](handbooks/github-guide.md) förklarar allt och går att läsa för sig, före, under eller efter uppdragen. Varje uppdrag länkar till rätt avsnitt.

## Uppdragen som text

Samma uppdrag som i panelen, för dig som hellre läser dem på GitHub:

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
