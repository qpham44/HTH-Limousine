import { fleet } from '@/data/fleet';
import { services } from '@/data/services';
import { routes } from '@/data/routes';
import { articles } from '@/data/journal';
import { ratesUpdated } from '@/data/rates';
import { addedLocales, hasGuide, hrefLang, type Locale } from '@/lib/i18n';
import type { SwitchPair } from '@/lib/switchPath';

/**
 * Every page and its counterpart in the other language.
 *
 * Server only: it reads every guide. Two things depend on this: the hreflang pair in each page's metadata, and the
 * language switch in the header, which should land you on the same page rather
 * than dumping you on the home page.
 */
export interface PagePair {
  vi: string;
  /** Missing when the page exists in Vietnamese only. */
  en?: string;
  /** Set on guides, which each added language gains one by one. */
  guide?: { en?: { slug: string } };
  /** ISO date the content last changed. Missing when it is not known: never guess it. */
  updated?: string;
}

const newestGuide = articles.map((a) => a.published ?? '').sort().at(-1) || undefined;

export const pagePairs: PagePair[] = [
  { vi: '/', en: '/en', updated: ratesUpdated },
  { vi: '/doi-xe', en: '/en/fleet' },
  { vi: '/tuyen-duong', en: '/en/routes' },
  { vi: '/bang-gia', en: '/en/rates', updated: ratesUpdated },
  { vi: '/ve-chung-toi', en: '/en/about' },
  { vi: '/lien-he', en: '/en/contact' },
  { vi: '/dat-xe', en: '/en/book' },
  { vi: '/cam-nang', en: '/en/guides', updated: newestGuide },
  { vi: '/chinh-sach-bao-mat', en: '/en/privacy' },
  ...services.map((s) => ({ vi: `/${s.slug}`, en: `/en/${s.en.slug}`, updated: s.rateFilter ? ratesUpdated : undefined })),
  ...fleet.map((v) => ({ vi: `/doi-xe/${v.slug}`, en: `/en/fleet/${v.slug}`, updated: v.rateColumn ? ratesUpdated : undefined })),
  ...routes.map((r) => ({ vi: `/tuyen-duong/${r.slug}`, en: `/en/routes/${r.en.slug}`, updated: r.updated ?? ratesUpdated })),
  ...articles.map((a) => ({
    vi: `/cam-nang/${a.slug}`,
    en: a.en ? `/en/guides/${a.en.slug}` : undefined,
    guide: a.en && { en: { slug: a.en.slug } },
    updated: a.published,
  })),
];

const viToEn = new Map(pagePairs.flatMap((p) => (p.en ? [[p.vi, p.en] as const] : [])));
/** Whether a page exists in one of the added languages. */
export const isReady = (locale: Locale, pair: PagePair): boolean => Boolean(pair.en && (!pair.guide || hasGuide(locale, pair.guide)));
const byEn = new Map(pagePairs.flatMap((p) => (p.en ? [[p.en, p] as const] : [])));

/** What the header's language menu needs, and nothing more: it travels with every page. */
export const switchPairs: SwitchPair[] = pagePairs.flatMap((p) =>
  p.en ? [p.guide ? [p.vi, p.en, addedLocales.filter((l) => isReady(l, p))] : [p.vi, p.en]] as SwitchPair[] : []);

export function alternates(viPath: string): Record<string, string> {
  const en = viToEn.get(viPath);
  const languages: Record<string, string> = { 'vi-VN': viPath };
  if (en) {
    languages.en = en;
    for (const locale of addedLocales) if (isReady(locale, byEn.get(en)!)) languages[hrefLang(locale)] = '/' + locale + en.slice(3);
  }
  languages['x-default'] = en ?? viPath;
  return languages;
}
