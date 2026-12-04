# Code & Craft

En app med guider för vuxna som lär sig koda. Den är byggd för att rymma fler guider, och den första handlar om Git och GitHub. Där gör man en egen kopia av ett påhittat ställe i en av tre världar och övar i sin egen takt. Allt görs i den egna kopian, så originalet påverkas inte, och det som finns i en commit går att få tillbaka.

**Ska du göra uppdragen? Börja i [appen på originalets sida](https://digital-kompetens.github.io/code-and-craft/)** och klicka Uppdrag. Uppdrag 1 gör du där. Allt förklaras också i [handboken](handbooks/github-guide.md), som går att läsa för sig.

![Appen i världen Baren vid bältets ände. Till vänster scenen med skylten, öppettiderna, menyn och servicebotten SERV-7, som säger något i en pratbubbla. Till höger panelen Uppdrag med uppdrag 1, Eget ställe: en kort beskrivning, en länk till handboken, vad som behövs och början på checklistan.](docs/images/app-missions-panel.png)

| Värld | Värd | Stämning |
| --- | --- | --- |
| Baren vid bältets ände | SERV-7, en servicebot som har sett allt | Rymd, torr humor |
| Värdshuset Halva Draken | Mäster Brokk, dramatisk värdshusvärd | Fantasy, storslaget |
| Kafé Paradox | Madame Paradox, baristan som minns dig fast ni inte har träffats | Tid och tyngdkraft är frivilliga |

Alla tre världarna har samma kod. Det enda som skiljer är texterna och utseendet.

## Vad man lär sig

I guiden om Git och GitHub tar fem uppdrag en från en egen kopia av projektet till sin första merge conflict: fork, clone, commit och push, branch, pull request och merge, att ångra, och att lösa en konflikt. Ändringarna syns direkt i scenen, och appen bockar av det den ser i Git.

## Anpassat för fler

- Inga uppdrag är låsta. Man kan gå tillbaka, göra om och öva på det man vill.
- Nästan allt går att ångra. Handboken visar hur, och vilka ändringar som inte går att få tillbaka.
- Kontrast minst 7:1, fungerar med skärmläsare, och rörelse går att stänga av.
- Handboken går att läsa för sig, med fällbara rutor för den som vill veta mer eller börja från grunden.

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

Alla rättigheter förbehålls. Du får forka repot och öva i din egen fork. Se [LICENSE](LICENSE).
