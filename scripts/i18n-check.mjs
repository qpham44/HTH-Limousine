/** Compares each i18n/<locale>.json with the English source. Exit 1 when something is missing or a number, link or placeholder changed. */
import fs from 'node:fs';
import path from 'node:path';
const dir = path.resolve(import.meta.dirname, '../i18n');
const read = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
const source = new Set(read('source.en.json').map((x) => x.text));
const marks = /\{\w+\}|<\/?[a-zA-Z][^>]*>|\]\([^)]*\)|https?:\/\/[^\s)"]+|\*\*|^#+ |\|/gm;
const parts = (s) => (s.match(marks) ?? []).sort().join(' ');
const numbers = (s) => (s.replace(marks, ' ').match(/\d+(?:[.,]\d{3})*(?:[.,]\d+)?/g) ?? []).map((n) => n.replace(/[.,]/g, '').replace(/^0+(?=\d)/, ''));
let failed = false;
for (const locale of process.argv[2] ? process.argv.slice(2) : ['ko', 'zh', 'ja', 'ru', 'th']) {
  const table = read(`${locale}.json`);
  const missing = [...source].filter((s) => !table[s]);
  const unknown = Object.keys(table).filter((s) => !source.has(s));
  const changed = Object.entries(table).filter(([en, to]) => {
    const left = numbers(to);
    return parts(en) !== parts(to) || numbers(en).some((n) => { const i = left.indexOf(n); if (i >= 0) left.splice(i, 1); return i < 0; });
  });
  if (missing.length || changed.length) failed = true;
  console.log(`${locale}: ${Object.keys(table).length} done, ${missing.length} missing, ${unknown.length} unused, ${changed.length} with a changed number, link or placeholder`);
  for (const [en, to] of changed.slice(0, 5)) console.log('  ', en.slice(0, 90), '=>', to.slice(0, 90));
}
process.exit(failed ? 1 : 0);
