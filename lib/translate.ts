import ready from '@/i18n/ready.json';
import type { Locale } from './i18n';

export type Messages = Readonly<Record<string, string>>;
type Values = Record<string, string | number>;
export type Translate = (source: string, values?: Values) => string;

export const isTranslated = (locale: Locale) => locale !== 'vi' && locale !== 'en';
export const sourceLocale = (locale: Locale) => locale === 'vi' ? 'vi' : 'en';
export const intlLocale = (locale: Locale) => locale === 'vi' ? 'vi-VN' : locale === 'en' ? 'en-US' : locale;

// Use on display records only. Never feed translated values back to filters or indexes.
const structural = /^(?:id|key|slug|href|src|url|path|type|kind|mode|variant|icon|imagePath|locale|htmlLang|vi|en|servicesIds|rateFilter|rateColumn|prices|published|updatedAt|color|target|regionId|className|anchor|hash|still|bookHref|otherLanguage|otherLanguageName)$/;
const resource = /^(?:[\/#]|(?:https?:|mailto:|tel:|data:)|\S+\.(?:webp|png|jpg|svg|mp4|glb)$)/i;

// Set only while scripts/i18n-extract.mjs records the source strings.
let where = '';
const recorder = globalThis as { __i18nCollect?: (text: string, where: string) => void; __i18nMade?: (text: string) => void };

export function translator(locale: Locale, messages: Messages = {}) {
  const active = isTranslated(locale);
  const text: Translate = (source, values) => {
    if (active) recorder.__i18nCollect?.(source, where);
    const entry = active ? messages[source] : undefined;
    const translated = typeof entry === 'string' && entry ? entry : source;
    // Rich links stay intact in the dictionary. Change just the internal destination.
    const linked = active ? translated.replace(/(\]\(|href=["'])\/en(?=[\/?#)"'])(\/guides\/([\w-]+))?/g, (whole, open, guide, slug) =>
      // A guide not translated yet stays a link to the English one.
      guide && !(ready as Partial<Record<Locale, string[]>>)[locale]?.includes(slug) ? whole : `${open}/${locale}${guide ?? ''}`) : translated;
    if (translated !== source) recorder.__i18nMade?.(linked);
    if (!values) return linked;
    const filled = linked.replace(/\{(\w+)\}/g, (token, key) => String(values[key] ?? token));
    recorder.__i18nMade?.(filled);
    return filled;
  };

  function field<T>(name: string, value: T): T {
    const outer = where;
    where = outer ? outer + '.' + name : name;
    const result = data(value);
    where = outer;
    return result;
  }

  function data<T>(value: T): T {
    if (!active) return value;
    if (typeof value === 'string') return (resource.test(value) || !/\p{L}/u.test(value) ? value : text(value)) as T;
    if (Array.isArray(value)) return value.map(data) as T;
    if (value && typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype) {
      return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, structural.test(k) || (Array.isArray(v) && ['routes', 'vehicles', 'related'].includes(k)) || ((k === 'route' || k === 'duration') && 'prices' in value) ? v : field(k, v)])) as T;
    }
    return value;
  }
  return { text, data };
}
