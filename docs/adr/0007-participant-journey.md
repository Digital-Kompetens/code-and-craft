# 0007: The participant's journey, and where the checkmarks live

Date: 2026-12-05. Status: accepted.

## Context

Checkmarks are saved in the browser (`localStorage`), one set per address. The port is part of the address, so `localhost:5173` and `localhost:5174` are two different places. A participant meets three addresses: the original's site, their own published site and the app on their own computer.

In test round 2.0 the tester ticked mission 1 on the original, opened their own site and did not know where to go on. Mission 1 promised an own copy, but the clone came in mission 2. The steps of a mission were in "Visa hur" at the bottom of the panel, and the tester did not know it was there. Nobody wants to do the same thing twice, or to wonder which place is the right one.

## Decision

Each address has one job:

| Address | Job | Checkmarks |
| --- | --- | --- |
| The original's site | Mission 1 only | Square, ticked by the participant |
| The participant's own site | Showing the result | None; the panel shows only a note |
| The app on their computer (`localhost:5173`) | Home, from mission 2 | Round and square |

### Three notes, one shape

Each address has a note in the missions panel with the same shape: a thick frame, a tinted background, an icon, a title and the list of the three places with "du är här" on the current one. The places differ in icon, title and colour, so colour is never the only difference:

| Place | Icon | Title | Shown |
| --- | --- | --- | --- |
| Original | Flag | Här börjar du: originalet | Every mission |
| Own site | Globe | Det här är din publicerade sida | Instead of the missions |
| Computer | Laptop | Nu är du hemma: din dator | Mission 1 only |

A note is shown where the participant arrives. On the computer that is mission 1. In missions 2 to 5 the participant has already landed, and a note on every mission would become something you stop reading. Going back to mission 1 shows it again.

The place colours belong to the app, not to the world, like the colours of the checkmarks: the same in every world, at least 7:1 against every world's paper.

### Mission 1

Mission 1 ends on the computer, in nine lines: fork (with something of your own at the end of the name), Actions, Pages, opening the own site, the link under About ("on the repo's front page, under the tab Code"), clone, `npm install` and `npm run dev` with `localhost:5173` opened, and choosing a world in the app on the computer. The last line says why: the computer does not remember the world chosen on the original's site.

### Prefilled on the computer

The first time the app on the computer sees a fork, mission 1 is ticked in advance, in every world: the app could not run there without the fork and the clone. The ticks are square, and the note says so and that any line can be unticked. The line about the world is left empty (`<!-- where: home -->`), so the first thing you do at home is a step of your own. The panel opens on mission 1, so the participant sees it done and moves on by choice. The progress remembers that it was prefilled (`prefilled: true`), so a line that is unticked stays unticked.

### Visa hur under the list

The folds `Visa hur på GitHub`, `Visa hur i VS Code` and `Visa kommandot i terminalen` come right after the checklist, before I par and Om något blir fel. The text of missions 1 and 3 says so in one sentence. Mission 3 is where you start again after a natural pause, so the reminder comes twice and is not on every mission. A "Visa hur" on every checklist line was considered. It puts the help exactly where you get stuck, but every line would need its own steps, so it waits for version 1.1.

### The port is locked

`vite.config.js` sets `strictPort`. If port 5173 is taken, Vite stops with an error instead of quietly moving to 5174, where all the checkmarks would be gone. Mission 1 explains the error under Om något blir fel.

### README and handbook

They link to the app on the original's site, not to the mission files. The mission files are for the app; on GitHub they are a readable copy. In the handbook the link comes last in Om handboken, so nobody follows it before reading what the handbook is.

## Consequences

- A new mission or step is checked against the table above before it is written: which address is the participant on, and where is the tick saved?
- `pages` is no longer used in a mission. The hosts still use it on the published site.
- Mission 1 and mission 2 have new checklists. Square checkmarks saved before this change can land on the wrong lines (see the addition of 2026-12-03 in ADR 0002). There is no course running yet.
- Someone who runs the original itself on their computer (not a fork) gets no note and no prefill. That is a developer, not a participant.
