# Code & Craft

Guide för personer med NPF som lär sig systemutveckling och programmering. Byggd av personer med NPF, för personer med NPF. Alla är välkomna, men här är det vi som är normen.

Version 1.0 handlar om Git, GitHub och versionshantering. Fler guider är under utveckling.

I guiden om Git och GitHub gör du en egen kopia av en app med tre världar. Varje värld har en värd. En panel med uppdrag och en handbok visar steg för steg hur du arbetar med Git och GitHub och vad du gör när något blir fel. Allt sker i din egen kopia, så du kan prova dig fram utan att originalet påverkas.

**Ska du göra uppdragen? Börja i [appen på originalets sida](https://digital-kompetens.github.io/code-and-craft/)** och klicka Uppdrag. Uppdrag 1 gör du där och resten i appen på din dator. Allt förklaras också i [handboken](handbooks/github-guide.md), som går att läsa för sig.

![Appen i världen Baren vid bältets ände. Till vänster scenen med skylten, öppettiderna, menyn och servicebotten SERV-7, som säger något i en pratbubbla. Till höger panelen Uppdrag med uppdrag 1, Eget ställe: en kort beskrivning, en länk till handboken, vad som behövs och början på checklistan.](docs/images/app-missions-panel.png)

## Världarna

| Värld | Värd | Stämning |
| --- | --- | --- |
| Baren vid bältets ände | SERV-7, en servicebot som har sett allt | Rymd, torr humor |
| Värdshuset Halva Draken | Mäster Brokk, dramatisk värdshusvärd | Fantasy, storslaget |
| Kafé Paradox | Madame Paradox, baristan som minns dig fast ni inte har träffats | Tid och tyngdkraft är frivilliga |

Världarna har samma planritning men olika inredning. Komponenterna (JSX) och logiken (JavaScript) är desamma, medan färger, typsnitt och former (CSS), texter och bilder skiljer sig åt.

## Vad du lär dig

Fem uppdrag tar dig från en egen kopia till din första krock mellan två ändringar (merge conflict):

1. Eget ställe: en kopia på GitHub (fork), en egen publicerad sida (Actions och Pages) och en kopia på din dator (clone).
2. Första skiftet: spara en ändring (commit) och skicka upp den (push).
3. Egen branch: arbeta på en egen gren (branch) och ångra (Undo Last Commit, Discard Changes).
4. Hoppsan: föreslå en ändring och ta in den (pull request och merge), och backa den sedan (revert).
5. Bråk om specialen: två ändringar på samma rad (merge conflict), och du väljer vilken som gäller.

Ändringarna syns direkt i scenen, och appen bockar av det den ser i Git. Under Git-historik ser du allt du har gjort.

## Tillgänglighet

- Inga uppdrag är låsta. Du kan gå tillbaka, göra om och öva på det du vill.
- Nästan allt går att ångra. Handboken visar hur, och vilka ändringar som inte går att få tillbaka.
- Kontrast minst 7:1, och rörelse går att stänga av.
- Byggd för att fungera med skärmläsare, men inte testad med en än.
- Tangentbordet fungerar i det mesta av appen och utvecklas fortfarande.
- Handboken går att läsa för sig, med fällbara rutor för den som vill veta mer eller börja från grunden.

## För utvecklare

React 19 och Vite 8, publicerad på GitHub Pages med Actions. Kräver Node 24 eller senare (`.nvmrc`).

```bash
npm install
npm run dev
```

Appen startar på `http://localhost:5173` och uppdateras när du sparar. Porten är låst. Är den upptagen stoppar Vite hellre än att byta port, eftersom bockarna sparas per adress (se `docs/adr/0007-participant-journey.md`). Under `npm run dev` läser `vite-plugins/git-data.js` repots Git och uppdaterar appen efter varje commit. Kör du originalet och inte en fork får du ingen hemruta och inga förifyllda bockar.

| Kommando | Gör |
| --- | --- |
| `npm run dev` | Startar appen lokalt |
| `npm run check` | Kontrollerar uppdragen, handboken, länkarna och filerna i `src/my/` |
| `npm run build` | Kontrollerar och bygger den färdiga sidan |
| `npm test` | Kör testerna |

`src/modules/` har en mapp per guide och `src/shared/` det som delas. `src/my/` innehåller deltagarens egna filer, som originalet aldrig ändrar. Handböckerna ligger i `handbooks/`, besluten i `docs/adr/` och orden i `CONTEXT.md`. `.github/workflows/deploy.yml` publicerar `main` och tar sökvägen från repots namn, så en fork fungerar utan ändringar. Ändringar till `main` går via pull request.

Alla rättigheter förbehålls. Du får forka repot och öva i din egen fork. Se [LICENSE](LICENSE).
