// =====================================================================
// Reads a mission file (Markdown in a fixed format) into an object that
// the missions panel can show and the content check can check.
// The format is described in docs/adr/0002-mission-format.md.
//
// Plain JavaScript without JSX, so that scripts/check-content.js can use
// the same reader in Node. Only the little Markdown the missions use is
// understood: headings, paragraphs, lists, code blocks, quotes, and
// inline code, bold and links.
// =====================================================================

// The fixed ## headings, in the order they must come.
export const SECTIONS = [
  { heading: 'Det här behövs', key: 'needs' },
  { heading: 'Checklista', key: 'checklist' },
  { heading: 'Visa hur på GitHub', key: 'github' },
  { heading: 'Visa hur i VS Code', key: 'vscode' },
  { heading: 'Visa kommandot i terminalen', key: 'terminal' },
  { heading: 'I par', key: 'pair' },
  { heading: 'Om något blir fel', key: 'trouble' },
];

// The quote right after the title that explains {world} and {myFile}.
// It is for readers on GitHub; the panel fills in the names instead.
const PLACEHOLDER_NOTE = /^Platshållare:/;

// A checklist line can end with <!-- git: name -->, <!-- show: name -->
// and <!-- where: home -->.
// A git marker may carry one word after the name: <!-- git: branch soup -->.
// where: home is a line done on the participant's computer, so it is never
// ticked in advance (docs/adr/0007-participant-journey.md).
const MARKER = /<!--\s*(git|show|where):\s*([\w-]+(?:[ \t]+[\w-]+)?)\s*-->/g;

// A line that starts an optional step. It does not count toward "done".
const OPTIONAL = /^Frivilligt\b/;

// Turns lines into blocks: paragraph, list, ordered list, code, quote.
export function parseBlocks(lines) {
  const blocks = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === '') {
      i++;
    } else if (line.startsWith('```')) {
      const lang = line.slice(3).trim();
      const code = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) code.push(lines[i++]);
      i++; // the closing ```
      blocks.push({ type: 'code', lang, text: code.join('\n') });
    } else if (/^- /.test(line)) {
      const items = [];
      while (i < lines.length && /^- /.test(lines[i])) items.push(lines[i++].slice(2));
      blocks.push({ type: 'list', items });
    } else if (/^\d+\. /.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) items.push(lines[i++].replace(/^\d+\. /, ''));
      blocks.push({ type: 'ordered', items });
    } else if (line.startsWith('>')) {
      const text = [];
      while (i < lines.length && lines[i].startsWith('>')) text.push(lines[i++].replace(/^>\s?/, ''));
      blocks.push({ type: 'quote', text: text.join(' ') });
    } else {
      const text = [];
      while (
        i < lines.length &&
        lines[i].trim() !== '' &&
        !/^(```|- |\d+\. |>|#)/.test(lines[i])
      ) {
        text.push(lines[i++]);
      }
      if (text.length === 0) text.push(lines[i++]); // a stray heading: keep it as text
      blocks.push({ type: 'paragraph', text: text.join(' ') });
    }
  }
  return blocks;
}

// One checklist line: the text without the markers, and what the markers say.
function parseChecklistItem(raw) {
  const item = { text: raw, git: null, show: null, where: null, optional: false };
  for (const [, kind, name] of raw.matchAll(MARKER)) item[kind] = name.split(/\s+/).join(' ');
  item.text = raw.replace(MARKER, '').trim();
  item.optional = OPTIONAL.test(item.text);
  return item;
}

// A paragraph that is nothing but a link to the handbook.
const HANDBOOK_LINK = /^\[([^\]]+)\]\(([^)]*handbooks\/[^)]+)\)$/;

// Returns { title, placeholderNote, intro, sections, checklist, handbookLink, problems }.
// problems is a list of Swedish messages about the format, empty if all is well.
export function parseMission(source) {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const problems = [];
  const mission = {
    title: '',
    placeholderNote: null,
    intro: [],
    sections: {},
    checklist: [],
    handbookLink: null,
    problems,
  };

  // Split into the part before the first ## and one part per ## heading.
  const parts = [{ heading: null, lines: [] }];
  for (const line of lines) {
    if (line.startsWith('# ') && !mission.title) {
      mission.title = line.slice(2).trim();
    } else if (line.startsWith('## ')) {
      parts.push({ heading: line.slice(3).trim(), lines: [] });
    } else {
      parts[parts.length - 1].lines.push(line);
    }
  }
  if (!mission.title) problems.push('Titeln saknas. Första raden ska börja med "# ".');

  // The intro, with the placeholder note taken out.
  for (const block of parseBlocks(parts[0].lines)) {
    if (block.type === 'quote' && PLACEHOLDER_NOTE.test(block.text)) mission.placeholderNote = block.text;
    else mission.intro.push(block);
  }

  // The ## sections: known names, in the right order.
  let lastIndex = -1;
  for (const part of parts.slice(1)) {
    const index = SECTIONS.findIndex((s) => s.heading === part.heading);
    if (index === -1) {
      problems.push(`Rubriken "## ${part.heading}" finns inte i formatet. Tillåtna: ${SECTIONS.map((s) => s.heading).join(', ')}.`);
      continue;
    }
    if (index <= lastIndex) problems.push(`Rubriken "## ${part.heading}" står i fel ordning eller två gånger.`);
    lastIndex = Math.max(lastIndex, index);
    mission.sections[SECTIONS[index].key] = parseBlocks(part.lines);
  }

  // The link to the handbook is the last paragraph in the file.
  const lastPart = parts[parts.length - 1];
  const lastKey = SECTIONS.find((s) => s.heading === lastPart.heading)?.key;
  const lastBlocks = lastKey ? mission.sections[lastKey] : mission.intro;
  const last = lastBlocks[lastBlocks.length - 1];
  const linkMatch = last?.type === 'paragraph' && last.text.match(HANDBOOK_LINK);
  if (linkMatch) {
    mission.handbookLink = { text: linkMatch[1], href: linkMatch[2] };
    lastBlocks.pop();
  } else {
    problems.push('Länken till handboken saknas. Sista raden ska vara en länk, till exempel [Läs mer i handboken](../../../../handbooks/github-guide.md#fork).');
  }

  // The checklist.
  const list = (mission.sections.checklist ?? []).find((block) => block.type === 'list');
  if (!list) problems.push('"## Checklista" saknas eller har ingen lista med "- ".');
  else mission.checklist = list.items.map(parseChecklistItem);

  return mission;
}

// Every link in a mission file, as { text, href }, for the content check.
export function findLinks(source) {
  return [...source.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map(([, text, href]) => ({ text, href }));
}

// The anchor GitHub gives a heading: lower case, spaces become hyphens,
// punctuation is removed, letters like å, ä and ö stay. Headings with the
// same anchor get -1, -2 and so on. Used by the panel and the content check.
export function headingAnchor(heading) {
  return heading
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s/g, '-');
}

// All anchors in a Markdown file, in GitHub's way. Code blocks are skipped.
export function anchorsIn(markdown) {
  const seen = new Map();
  const anchors = new Set();
  const text = markdown.replace(/```[\s\S]*?```/g, '');
  for (const [, heading] of text.matchAll(/^#{1,6} (.+)$/gm)) {
    const base = headingAnchor(heading);
    const count = seen.get(base) ?? 0;
    anchors.add(count === 0 ? base : `${base}-${count}`);
    seen.set(base, count + 1);
  }
  return anchors;
}
