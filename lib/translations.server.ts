import ko from '@/i18n/ko.json';
import zh from '@/i18n/zh.json';
import ja from '@/i18n/ja.json';
import ru from '@/i18n/ru.json';
import th from '@/i18n/th.json';
import overrides from '@/i18n/seo-overrides.json';
import keys from '@/i18n/client-keys.json';
import { photoAltEn } from '@/data/photoAltEn';
import { translator, type Messages } from './translate';
import { type Locale, t, localised } from './i18n';

const dictionaries: Partial<Record<Locale, Messages>> = { ko, zh, ja, ru, th };
export const server = (locale: Locale) => translator(locale, dictionaries[locale]);
export const copyForLocale = (locale: Locale) => t(locale, dictionaries[locale]);

/** Photo description in the page's language, from the Vietnamese one. */
export const photoAlt = (alt: string, locale: Locale) => (locale === 'vi' ? alt : server(locale).text(photoAltEn[alt] ?? alt));

export function displayItem<T extends { en?: Partial<T> }>(item: T, locale: Locale): T {
  return locale === 'vi' ? item : { ...localised(item, locale), ...server(locale).data(item.en) };
}

type Override = { title?: string; description?: string; h1?: string };
const pages: Partial<Record<Locale, Record<string, Override>>> = overrides;
export function seoOverride(locale: Locale, path: string): Override {
  return pages[locale]?.[path.replace(/^\/(?:ko|zh|ja|ru|th)(?=\/|$)/, '') || '/'] ?? {};
}

// Only the active interactive widgets need a dictionary in the browser.
export function clientMessages(locale: Locale, ...areas: (keyof typeof keys)[]) {
  const dict = dictionaries[locale] ?? {};
  const selected: Record<string, string> = {};
  for (const area of areas) {
    for (const key of keys[area] as string[]) if (dict[key]) selected[key] = dict[key];
  }
  return selected;
}
