/**
 * Writes i18n/source.en.json (every English string the added languages can show)
 * and i18n/client-keys.json (the ones interactive components need in the browser).
 *
 *   node scripts/i18n-extract.mjs          full: runs a build and records what is asked for
 *   node scripts/i18n-extract.mjs --reuse  keeps the last recording, rescans the code only
 *
 * A build only renders the first state of each widget, so the browser components
 * are also read as code for errors, popups and later steps.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const ts = require('typescript');
const root = path.resolve(import.meta.dirname, '..');
const at = (...p) => path.join(root, ...p);
const seenFile = at('.next-i18n-seen.jsonl');

if (!process.argv.includes('--reuse')) {
  fs.rmSync(seenFile, { force: true });
  const run = spawnSync(process.execPath, ['--require', at('scripts/i18n-collect.cjs'), at('node_modules/next/dist/bin/next'), 'build'], {
    cwd: root, stdio: 'inherit',
    env: { ...process.env, I18N_COLLECT: seenFile, NODE_OPTIONS: `--require "${at('scripts/i18n-collect.cjs').replace(/\\/g, '/')}"` },
  });
  if (run.status) process.exit(run.status);
}

/** Browser strings per area. `only` limits big data files to the fields the widget reads. */
const J = 'components/journey/';
const areas = {
  ui: ['components/site/Header.tsx', 'components/site/Dock.tsx', 'components/site/MobileBar.tsx', { file: 'lib/i18n.ts', dictionary: 'en' }],
  booking: ['components/booking/BookingModule.tsx', 'components/booking/PlaceInput.tsx', 'components/booking/DatePicker.tsx', 'components/booking/TimePicker.tsx',
    'components/booking/QuoteMap.tsx', 'lib/quote.ts', { file: 'data/fleet.ts', only: ['nameEn'] }],
  home: ['components/home/RatesBoard.tsx', { file: 'data/rates.ts', only: ['short'], call: 'row', args: [1, 3] }],
  journey: [J + 'JourneyStage.tsx', J + 'JourneyStage3D.tsx', J + 'JourneyStageMapbox.tsx', J + 'model.ts', 'data/journeys.ts', 'data/journeyExtras.ts', 'lib/quote.ts',
    { file: 'data/fleet.ts', only: ['nameEn'] }, 'data/journey/landmarks.json', 'data/journey/peaks.json'],
  about: ['components/about/AboutFilm.tsx', 'components/home/Timeline.tsx'],
  guides: ['components/journal/ReadingBar.tsx'],
};
const structural = /^(?:id|key|slug|href|src|url|path|type|kind|mode|variant|icon|locale|htmlLang|className|anchor|hash|otherLanguage|otherLanguageName)$/;
const readable = (s) => /\p{L}/u.test(s) && !/^(?:[/#]|(?:https?:|mailto:|tel:|data:)|\S+\.(?:webp|png|jpg|svg|mp4|glb)$)/i.test(s);

function scan(entry) {
  const { file, only, dictionary, call, args } = typeof entry === 'string' ? { file: entry } : entry;
  const out = [];
  const add = (s, where) => { if (readable(s)) out.push({ text: s, where: `${path.basename(file).replace(/\.\w+$/, '')}.${where}` }); };
  if (file.endsWith('.json')) {
    const walk = (v) => { if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) k === 'en' && typeof x === 'string' ? add(x, 'en') : walk(x); };
    walk(JSON.parse(fs.readFileSync(at(file), 'utf8')));
    return out;
  }
  const tree = ts.createSourceFile(file, fs.readFileSync(at(file), 'utf8'), ts.ScriptTarget.Latest, true, file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const strings = (node, where) => {
    if (ts.isStringLiteralLike(node)) return add(node.text, where);
    if (ts.isPropertyAssignment(node)) {
      const k = node.name.getText().replace(/['"]/g, '');
      return structural.test(k) ? undefined : strings(node.initializer, `${where}.${k}`);
    }
    // A comparison inside the call, such as mode === 'x' ? …, is logic, not text.
    if (ts.isBinaryExpression(node)) return undefined;
    ts.forEachChild(node, (c) => strings(c, where));
  };
  const visit = (node) => {
    if (dictionary) {
      if (ts.isVariableDeclaration(node) && node.name.getText() === dictionary && node.initializer) return strings(node.initializer, 'site');
    } else if (ts.isPropertyAssignment(node)) {
      const k = node.name.getText().replace(/['"]/g, '');
      if (only ? only.includes(k) : k === 'en' || /En$/.test(k)) strings(node.initializer, k);
    } else if (call && ts.isCallExpression(node) && node.expression.getText() === call) {
      for (const i of args) if (node.arguments[i]) strings(node.arguments[i], call);
    } else if (!only && ts.isCallExpression(node) && /^(?:text|translate|data)$/.test(node.expression.getText()) && node.arguments[0]) {
      strings(node.arguments[0], 'text');
    }
    ts.forEachChild(node, visit);
  };
  visit(tree);
  return out;
}

const found = new Map();
const keys = {};
for (const [area, entries] of Object.entries(areas)) {
  const list = entries.flatMap(scan);
  keys[area] = [...new Set(list.map((x) => x.text))].sort();
  for (const x of list) if (!found.has(x.text)) found.set(x.text, { ...x, group: area });
}

/* Find the file each recorded string comes from, so a translator sees its context. */
const files = ['components', 'data', 'lib', 'app'].flatMap((dir) => fs.readdirSync(at(dir), { recursive: true }).map((f) => `${dir}/${String(f).replace(/\\/g, '/')}`)).filter((f) => /\.tsx?$/.test(f));
const bodies = files.map((f) => [f, fs.readFileSync(at(f), 'utf8').replace(/\\'/g, "'").replace(/\\u2019/g, '’')]);
const groupOf = (f, where) => /title|description/i.test(where) && !/Pages?\.tsx/.test(f) ? 'seo' : /guides|journal|reader/i.test(f) ? 'guides' : /routes|Route/.test(f) ? 'routes' : /fleet/i.test(f) ? 'fleet' : /service/i.test(f) ? 'services' : /rate/i.test(f) ? 'rates' : 'static';
const recorded = fs.existsSync(seenFile) ? fs.readFileSync(seenFile, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : [];
for (const { text, where } of recorded) {
  if (found.has(text) || !readable(text)) continue;
  const f = bodies.find(([, b]) => b.includes(text))?.[0] ?? '';
  found.set(text, { text, where: `${path.basename(f).replace(/\.\w+$/, '')}.${where || 'text'}`, group: groupOf(f, where) });
}

const order = ['ui', 'booking', 'home', 'rates', 'fleet', 'routes', 'services', 'static', 'seo', 'journey', 'about', 'guides'];
const list = [...found.values()].sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group));
fs.writeFileSync(at('i18n/source.en.json'), JSON.stringify(list, null, 1) + '\n');
fs.writeFileSync(at('i18n/client-keys.json'), JSON.stringify(keys, null, 1) + '\n');
const count = Object.fromEntries(order.map((g) => [g, list.filter((x) => x.group === g).length]));
console.log(list.length, 'strings,', list.reduce((n, x) => n + x.text.split(/\s+/).length, 0), 'words', count);
