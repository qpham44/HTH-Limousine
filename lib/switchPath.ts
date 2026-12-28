import type { Locale } from './i18n';

/** [Vietnamese path, English path, added languages that have the page; all of them when missing]. */
export type SwitchPair = [vi: string, en: string, ready?: Locale[]];

/**
 * The same page in another language. The table comes from the server
 * (lib/routeMap.ts → switchPairs): importing the page data here would send the
 * text of every guide to every visitor.
 *
 * A guide the other language does not have falls back to its guide index.
 */
export function switchPath(path: string, from: Locale, to: Locale, pairs: SwitchPair[]): string {
  const clean = path.replace(/\/$/, '') || '/';
  if (from === to) return clean;
  const en = from === 'vi'
    ? pairs.find(([vi]) => vi === clean)?.[1] ?? (clean.startsWith('/cam-nang/') ? '/en/guides' : '/en')
    : '/en' + clean.slice(from.length + 1);
  const pair = pairs.find((p) => p[1] === en);
  if (to === 'vi') return pair?.[0] ?? '/';
  if (to !== 'en' && pair?.[2] && !pair[2].includes(to)) return `/${to}/guides`;
  return '/' + to + en.slice(3);
}
