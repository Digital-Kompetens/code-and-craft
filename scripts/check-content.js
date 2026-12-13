// =====================================================================
// Checks the content files before the site is built.
// Runs automatically before every build (see "prebuild" in package.json)
// and can be run by hand with: npm run check
//
// It checks:
// - the participant's files in src/my/github-guide/ (my-bar.js and so on)
// - the worlds' standard values in src/modules/github-guide/worlds/
// - the missions in src/modules/github-guide/missions/ (the format in
//   docs/adr/0002-mission-format.md)
// - the links in the handbooks in handbooks/
// - that the texts name the original's owner as package.json does
//   (see docs/adr/0003-original-repo.md)
//
// The messages are in Swedish because they are meant for the person
// editing the files. The code comments are in English.
// =====================================================================

import { readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { parseMission, findLinks, anchorsIn } from '../src/shared/missions/parseMission.js';
import { GIT_CHECKS, GIT_CHECKS_WITH_WORD, parseCheck } from '../src/modules/github-guide/git/checks.js';
import { XRAY_NAMES } from '../src/modules/github-guide/xray/targets.js';
import { ORIGINAL } from '../src/shared/original-repo.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const worldsDir = path.join(root, 'src', 'modules', 'github-guide', 'worlds');
const myDir = path.join(root, 'src', 'my', 'github-guide');
const missionsDir = path.join(root, 'src', 'modules', 'github-guide', 'missions');
const handbooksDir = path.join(root, 'handbooks');
const problems = [];

const isText = (value) => typeof value === 'string';
const relative = (file) => path.relative(root, file).split(path.sep).join('/');

// The fields that both kinds of files can have. Used for both checks.
function checkEditableFields(world, add, { required }) {
  if (required || world.name !== undefined) {
    if (!isText(world.name) || world.name.trim() === '') add('"name" saknas eller är tom. Skriv ett namn mellan citattecknen.');
  }
  if (world.specialOfTheDay !== undefined && !isText(world.specialOfTheDay)) {
    add('"specialOfTheDay" ska vara en text inom citattecken, till exempel \'Soppa\'.');
  }
  if (world.openingHours !== undefined) {
    if (!Array.isArray(world.openingHours)) {
      add('"openingHours" ska vara en lista inom hakparenteser [ ].');
    } else {
      world.openingHours.forEach((row, i) => {
        if (!row || !isText(row.days) || !isText(row.time)) add(`Öppettid nummer ${i + 1} behöver både "days" och "time".`);
      });
    }
  }
  if (required || world.menu !== undefined) {
    if (!Array.isArray(world.menu) || world.menu.length === 0) {
      add('"menu" ska vara en lista med minst en rätt.');
    } else {
      const names = new Set();
      world.menu.forEach((item, i) => {
        if (!item || !isText(item.name) || !isText(item.description) || !isText(item.price)) {
          add(`Rätt nummer ${i + 1} i menyn behöver "name", "description" och "price".`);
          return;
        }
        if (names.has(item.name)) add(`Två rätter heter "${item.name}". Ge dem olika namn.`);
        names.add(item.name);
      });
    }
  }
}

function checkWorld(world, add) {
  if (!world || typeof world !== 'object') {
    add('Filen måste börja med "export default {" och sluta med "};".');
    return;
  }
  for (const key of ['id', 'tagline']) {
    if (!isText(world[key]) || world[key].trim() === '') add(`"${key}" saknas eller är tom.`);
  }
  if (!world.host || !isText(world.host.name) || !isText(world.host.role)) {
    add('"host" behöver både "name" och "role".');
  }
  if (!world.lines || !isText(world.lines.missingHours) || !isText(world.lines.missingSpecial) || !isText(world.lines.allGood)) {
    add('"lines" behöver "missingHours", "missingSpecial" och "allGood".');
  }
  checkEditableFields(world, add, { required: true });
}

function checkMine(mine, add) {
  if (!mine || typeof mine !== 'object') {
    add('Filen måste börja med "export default {" och sluta med "};".');
    return;
  }
  checkEditableFields(mine, add, { required: false });
}

// Imports one file and runs a check on it. A syntax error gets a line number.
async function checkFile(file, check) {
  const where = relative(file);
  const add = (message) => problems.push(`${where}: ${message}`);
  try {
    const module = await import(pathToFileURL(file).href);
    check(module.default, add);
    return module.default;
  } catch (error) {
    // Node does not include the line number when an import fails,
    // so ask "node --check" where the syntax error is.
    const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
    const line = (result.stderr || '').match(/:(\d+)\s*\n/);
    const atLine = line ? ` rad ${line[1]} (eller raden ovanför)` : '';
    problems.push(
      `${where}${atLine}: filen går inte att läsa (${error.message}). ` +
        'Vanliga orsaker: ett kommatecken saknas i slutet av en rad, ett citattecken saknas, eller en } eller ] har försvunnit.',
    );
    return undefined;
  }
}

const worldFiles = (await readdir(worldsDir)).filter((f) => f.endsWith('.js') && f !== 'index.js');
const ids = new Map();
for (const file of worldFiles) {
  const world = await checkFile(path.join(worldsDir, file), checkWorld);
  const id = world?.id;
  if (id && ids.has(id)) problems.push(`${relative(path.join(worldsDir, file))}: id "${id}" används redan i ${ids.get(id)}.`);
  if (id) ids.set(id, file);
}

// The participant's files are optional: a missing file means standard values.
const myFiles = existsSync(myDir) ? (await readdir(myDir)).filter((f) => /^my-.+\.js$/.test(f)) : [];
for (const file of myFiles) {
  const id = file.slice('my-'.length, -'.js'.length);
  if (!ids.has(id)) {
    const known = [...ids.keys()].map((k) => `my-${k}.js`).join(', ');
    problems.push(`${relative(path.join(myDir, file))}: det finns ingen värld som heter "${id}". Filerna heter ${known}.`);
    continue;
  }
  await checkFile(path.join(myDir, file), checkMine);
}

// ---------- Missions and handbooks ----------

const PLACEHOLDERS = ['world', 'myFile', 'owner', 'repo'];
const anchorCache = new Map();

async function anchorsOf(file) {
  if (!anchorCache.has(file)) anchorCache.set(file, anchorsIn(await readFile(file, 'utf8')));
  return anchorCache.get(file);
}

// A link must lead to a file that exists, and an #anchor to a heading in it.
async function checkLink(fromFile, { text, href }, add) {
  if (/^(https?:|mailto:)/.test(href)) return;
  const [target, anchor] = href.split('#');
  const file = target ? path.resolve(path.dirname(fromFile), decodeURI(target)) : fromFile;
  if (!existsSync(file)) {
    add(`länken "${text}" går till ${target}, som inte finns.`);
    return;
  }
  if (anchor && file.endsWith('.md') && !(await anchorsOf(file)).has(decodeURI(anchor))) {
    add(`länken "${text}" går till #${anchor}, men ${relative(file)} har ingen sådan rubrik.`);
  }
}

const missionFiles = existsSync(missionsDir) ? (await readdir(missionsDir)).filter((f) => f.endsWith('.md')).sort() : [];
for (const file of missionFiles) {
  const full = path.join(missionsDir, file);
  const add = (message) => problems.push(`${relative(full)}: ${message}`);
  const source = await readFile(full, 'utf8');
  if (!/^\d{2}-[a-z0-9-]+\.md$/.test(file)) add('filnamnet ska börja med två siffror och ett bindestreck, till exempel 03-own-branch.md.');

  const mission = parseMission(source);
  mission.problems.forEach(add);
  for (const item of mission.checklist) {
    if (item.show && !XRAY_NAMES.includes(item.show)) {
      add(`<!-- show: ${item.show} --> finns inte. Röntgensyn kan visa: ${XRAY_NAMES.join(', ')}.`);
    }
    if (item.where && item.where !== 'home') {
      add(`<!-- where: ${item.where} --> finns inte. Det enda som finns är <!-- where: home -->.`);
    }
    if (!item.git) continue;
    const { name, word, extra } = parseCheck(item.git);
    if (!GIT_CHECKS.includes(name)) {
      add(`<!-- git: ${item.git} --> finns inte. Appen kan se: ${GIT_CHECKS.join(', ')}.`);
    } else if (extra || (word && !GIT_CHECKS_WITH_WORD.includes(name))) {
      add(`<!-- git: ${item.git} -->: bara ${GIT_CHECKS_WITH_WORD.slice(0, -1).join(', ')} och ${GIT_CHECKS_WITH_WORD.at(-1)} kan ha ett ord efter namnet, och bara ett.`);
    }
  }

  const used = [...new Set([...source.matchAll(/\{([a-zA-Z]+)\}/g)].map((m) => m[1]))];
  for (const name of used.filter((n) => !PLACEHOLDERS.includes(n))) add(`{${name}} är ingen platshållare. Det finns ${PLACEHOLDERS.map((p) => `{${p}}`).join(', ')}.`);
  const missing = used.filter((n) => PLACEHOLDERS.includes(n) && !mission.placeholderNote?.includes(`{${n}}`));
  if (missing.length) add(`förklara ${missing.map((n) => `{${n}}`).join(' och ')} i stycket "> Platshållare:" direkt efter titeln.`);

  for (const link of findLinks(source)) await checkLink(full, link, add);
}

// Every "owner/repo" and "owner.github.io/repo" in the texts must name
// the original's owner from package.json, or a stand-in for the reader's
// own name. After the organisation is renamed, this lists every text
// that still has the old name.
const OWNER_STAND_INS = ['användarnamn', '{owner}'];
const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const OWNER_MENTION = new RegExp(
  `(?<![\\p{L}\\p{N}_.\\-])([\\p{L}\\p{N}][\\p{L}\\p{N}\\-]*)(?:\\.github\\.io)?\\/${escapeRegExp(ORIGINAL.name)}(?![\\p{L}\\p{N}_\\-])`,
  'gu',
);
// The owner alone, without the repo after it, would not be found after a
// rename, so it is always written together with the repo.
const OWNER_ALONE = new RegExp(
  `(?<![\\p{L}\\p{N}_.\\-/])${escapeRegExp(ORIGINAL.owner)}(?!(?:\\.github\\.io)?\\/${escapeRegExp(ORIGINAL.name)})(?![\\p{L}\\p{N}_\\-])`,
  'giu',
);
function checkOwnerMentions(source, add) {
  if (OWNER_ALONE.test(source)) {
    add(`skriv ${ORIGINAL.owner} tillsammans med repot, som ${ORIGINAL.owner}/${ORIGINAL.name}, så att kontrollen hittar det efter ett namnbyte.`);
  }
  OWNER_ALONE.lastIndex = 0;
  for (const [, owner] of source.matchAll(OWNER_MENTION)) {
    const lower = owner.toLowerCase();
    if (lower === ORIGINAL.owner.toLowerCase() || OWNER_STAND_INS.includes(lower)) continue;
    add(`"${owner}/${ORIGINAL.name}" stämmer inte med originalet i package.json (${ORIGINAL.owner}/${ORIGINAL.name}).`);
  }
}

for (const file of missionFiles) {
  const full = path.join(missionsDir, file);
  checkOwnerMentions(await readFile(full, 'utf8'), (message) => problems.push(`${relative(full)}: ${message}`));
}
for (const extra of ['README.md', 'CONTEXT.md']) {
  const full = path.join(root, extra);
  if (existsSync(full)) checkOwnerMentions(await readFile(full, 'utf8'), (message) => problems.push(`${extra}: ${message}`));
}

const handbookFiles = existsSync(handbooksDir) ? (await readdir(handbooksDir)).filter((f) => f.endsWith('.md')) : [];
for (const file of handbookFiles) {
  const full = path.join(handbooksDir, file);
  const add = (message) => problems.push(`${relative(full)}: ${message}`);
  const raw = await readFile(full, 'utf8');
  checkOwnerMentions(raw, add);
  // Every picture needs a text for screen readers: ![what it shows](path).
  if (/!\[\s*\]\(/.test(raw)) add('en bild saknar alt-text. Skriv vad bilden visar mellan [ och ].');
  const source = raw.replace(/```[\s\S]*?```/g, '').replace(/<!--[\s\S]*?-->/g, '');
  for (const link of findLinks(source)) await checkLink(full, link, add);
}

// Pictures in handbooks/images/<module>/ that no handbook uses are left
// over, and would still have to be retaken when GitHub changes.
const imagesRoot = path.join(handbooksDir, 'images');
if (existsSync(imagesRoot)) {
  const used = new Set();
  for (const file of handbookFiles) {
    const text = await readFile(path.join(handbooksDir, file), 'utf8');
    for (const [, href] of text.matchAll(/!\[[^\]]*\]\(([^)\s]+)\)/g)) used.add(path.join(handbooksDir, href));
  }
  for (const folder of await readdir(imagesRoot)) {
    const dir = path.join(imagesRoot, folder);
    for (const image of await readdir(dir)) {
      const full = path.join(dir, image);
      if (!used.has(full)) problems.push(`${relative(full)}: bilden används inte i någon handbok. Ta bort den eller lägg in den.`);
    }
  }
}

if (problems.length > 0) {
  console.error('\nInnehållskontrollen hittade något att rätta:\n');
  for (const p of problems) console.error(`  - ${p}`);
  console.error('\nRätta raden, spara och försök igen. Inget är förstört.\n');
  process.exit(1);
}

console.log(
  `Innehållskontrollen: allt ser bra ut (${worldFiles.length} världar, ${myFiles.length} egna filer, ` +
    `${missionFiles.length} uppdrag, ${handbookFiles.length} handbok).`,
);
