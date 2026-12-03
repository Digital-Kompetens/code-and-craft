# Code & Craft

En träningsapp för Git och GitHub. Du gör en egen kopia av ett påhittat ställe i en av tre världar och övar i din egen takt. Du kan inte förstöra något: allt går att ändra tillbaka.

| Värld | Värd | Stämning |
| --- | --- | --- |
| Baren vid bältets ände | SERV-7, en servicebot som har sett allt | Rymd, torr humor |
| Värdshuset Halva Draken | Mäster Brokk, dramatisk värdshusvärd | Fantasy, storslaget |
| Kafé Paradox | Madame Paradox, baristan som minns dig fast ni inte har träffats | Tid och tyngdkraft är frivilliga |

Alla tre världarna har samma kod. Det enda som skiljer är texterna och utseendet.

## Börja här

Du arbetar alltid i en egen kopia av code-and-craft, aldrig i originalet. Originalet är repot du läser nu, `Digital-Kompetens/code-and-craft`, och det är förlagan som alla kopierar.

**Var är jag?** Titta uppe till vänster på GitHub. Står originalets namn där är du i originalet. Står ditt eget användarnamn före code-and-craft är du i din kopia. Är du redan där, hoppa till steg 3.

### 1. Det här behövs

| När | Vad | Hjälp |
| --- | --- | --- |
| Uppdrag 1 | Ett konto på GitHub och en webbläsare | [Skapa ett konto på GitHub](handbooks/github-guide.md#skapa-ett-konto-på-github) |
| Från uppdrag 2 | VS Code, Git och Node 24 eller senare, installerade på din dator | [Första gången?](handbooks/github-guide.md#första-gången) |

Du behöver inte installera något för att göra uppdrag 1.

### 2. Gör en egen kopia: uppdrag 1

Följ [uppdrag 1, Eget ställe](src/modules/github-guide/missions/01-own-place.md). Du gör en fork, alltså en egen kopia av repot på GitHub, och slår på en egen sida där appen visas. Allt görs i webbläsaren.

När du är klar har du två saker som är dina:

- din kopia på GitHub, `github.com/ANVÄNDARNAMN/code-and-craft`
- din sida, `ANVÄNDARNAMN.github.io/code-and-craft`

`ANVÄNDARNAMN` är ditt namn på GitHub. Har du döpt om din kopia står det nya namnet i stället för `code-and-craft`.

### 3. Fortsätt i din egen kopia

Öppna din egen sida. Panelen Uppdrag till höger visar uppdragen. Gå vidare till uppdrag 2. Där hämtar du din kopia till datorn och arbetar i VS Code. Från och med nu bockar appen av det den ser i Git.

Så här ser appen ut, med panelen Uppdrag öppen:

![Appen i världen Baren vid bältets ände. Till vänster scenen med skylten, öppettiderna, menyn och servicebotten SERV-7, som säger något i en pratbubbla. Till höger panelen Uppdrag med uppdrag 1, Eget ställe: en kort beskrivning, en länk till handboken, vad som behövs och början på checklistan.](docs/images/app-missions-panel.png)

Vill du se appen innan du har gjort en kopia finns originalets sida på [digital-kompetens.github.io/code-and-craft](https://digital-kompetens.github.io/code-and-craft/). Den är bara till för att titta: där kan appen inte bocka av något åt dig.

### Handboken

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
