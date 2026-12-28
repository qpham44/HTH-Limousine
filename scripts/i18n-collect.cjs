// Preloaded into `next build` by i18n-extract.mjs: notes every English string the
// translator is asked for while the five added languages are being rendered.
const fs = require('node:fs');
const file = process.env.I18N_COLLECT;
if (file) {
  const seen = new Set();
  // Sentences already filled with values must not come back as new source text.
  globalThis.__i18nMade = (text) => seen.add(text);
  globalThis.__i18nCollect = (text, where = '') => {
    if (seen.has(text)) return;
    seen.add(text);
    fs.appendFileSync(file, JSON.stringify({ text, where }) + '\n');
  };
}
