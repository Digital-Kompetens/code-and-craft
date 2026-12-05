# 0004: X-ray, the light version

Date: 2026-12-03

## Context

Participants change their own file in `src/my/github-guide/` and should see where the change shows up on the page, and where in the file it is. Version 1 has a light version of X-ray (Röntgensyn) for that. The full version, with components and calls, comes later. The look was settled in the concept image (version 4): the scene is dimmed, and each thing is marked with a white dashed frame with a dark edge and camera corners, so it shows on any scene and does not depend on colour.

## Decision

- **X-ray is shared, the targets belong to the guide.** `src/shared/xray/XRay.jsx` draws the marks, the labels and the control. Each guide says what can be marked: here `src/modules/github-guide/xray/targets.js` (`name`, `hours`, `menu`, `special`, with the field in the participant's file and where it is in the scene).
- **The line number is read from the file itself.** The participant's files are imported as text (`?raw`), and `findLine()` finds the line where the field starts. When the file is saved, Vite sends the new text and the number follows, even when lines have been added above. A number written by hand would be wrong after the first edit. If the field is missing, the label says so and that the page shows the standard value.
- **The label says the file, the line and the field**: "my-bar.js, rad 19 · `specialOfTheDay`". The field is what you search for in VS Code. Each label says everything on its own, also to a screen reader. The folder is in the note: "Det markerade ändrar du i `src/my/github-guide/`".
- **Two ways in.** The Röntgensyn button marks everything the participant can change. "Visa var" on a checklist line (`<!-- show: name -->`, ADR 0002) marks only that thing. Clicking "Visa var" again, Stäng av, the button or Esc turns it off. Changing mission does not.
- **The button sits in the top bar**, between Uppdrag and Inställningar, with the other tools, so it can always be seen, even when the scene is taller than the window or the panel takes room. A first version had it on the scene, where it ended up below the edge of the window on laptops. While X-ray is on, a note says so, with Stäng av: bottom left of the scene on the counter, where every world has empty space, and at the bottom of the window on screens up to 64rem, where the scene is taller than the window. The scene then gets room below it, so that the last thing in it can be scrolled up above the note.
- **When the missions panel covers the scene** (windows up to 1100px: the panel, 440px, the widest phone layout, 640px, and a scrollbar), "Visa var" closes the panel and the note gets "Tillbaka till uppdraget", which opens the panel at the same line again. Otherwise "Visa var" would mark something hidden behind the panel.
- **The marks are measured from the real elements**, so they follow every layout and world. Each label has a fixed place, set per target in `targets.js` (`place`): the name sign's centred below it, the opening hours' and the menu's below on the left, today's special's to the left of its frame. The same place every time, so the participant knows where to look. Only if that place is taken or off the scene does X-ray try below, above or on the thing's own edge. The scene keeps room for a label between signs (`--label-room` in `base.css`) with X-ray off too, so nothing moves when it is turned on; on a small window the scene gets taller and the page scrolls, and no sign gets its own scroll box.
- **No copy button for the path.** Finding the line yourself in VS Code is part of learning to find your way in code.
- X-ray is off when the page loads. It looks the same in every world, because it shows the tool and not the world. The fade can be turned off with the motion setting.
