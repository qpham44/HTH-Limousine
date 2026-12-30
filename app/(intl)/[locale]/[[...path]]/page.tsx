import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { addedLocales, paths } from '@/lib/i18n';
import { alternates, isReady, pagePairs } from '@/lib/routeMap';
import { clientMessages, seoOverride, server } from '@/lib/translations.server';
import { pageOpenGraph } from '@/lib/seo';
import Translations from '@/components/site/Translations';
import HomePage from '@/components/pages/HomePage';
import { FleetIndexPage, fleetIndexMetadata, VehiclePage, vehicleMetadata } from '@/components/pages/FleetPages';
import { RoutesIndexPage, routesIndexMetadata, RouteDetailPage, routeMetadata } from '@/components/pages/RoutePages';
import { JournalIndexPage, journalIndexMetadata, ArticlePage, articleMetadata } from '@/components/pages/JournalPages';
import { AboutPage, aboutMetadata, BookingPage, bookingMetadata, ContactPage, contactMetadata, RatesPage, ratesMetadata } from '@/components/pages/StaticPages';
import { PrivacyPage, privacyMetadata } from '@/components/pages/PrivacyPage';
import ServicePage, { serviceMetadata } from '@/components/services/ServicePage';

type Params = { locale: typeof addedLocales[number]; path?: string[] };
type Props = { params: Promise<Params> };
export const dynamicParams = false;

const pages = new Map(pagePairs.flatMap(({ vi, en }) => en ? [[en.slice(4), vi] as const] : []));
const pairs = new Map(pagePairs.map((p) => [p.vi, p]));

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const locale = params.locale as Params['locale'];
  const ready = Array.from(pages).filter(([, vi]) => isReady(locale, pairs.get(vi)!));
  return ready.map(([key]) => ({ path: key ? key.split('/') : [] }));
}

function resolve({ locale, path = [] }: Params) {
  const key = path.join('/');
  const vi = pages.get(key);
  if (!addedLocales.includes(locale) || !vi || !isReady(locale, pairs.get(vi)!)) notFound();
  const slug = vi.split('/').at(-1)!;
  const detail = (Page: typeof VehiclePage, metadata: typeof vehicleMetadata) => ({
    content: <Page locale={locale} slug={slug} />,
    metadata: () => metadata(slug, locale),
  });
  const index = (Page: typeof HomePage, metadata: typeof fleetIndexMetadata) => ({
    content: <Page locale={locale} />,
    metadata: () => metadata(locale),
  });
  switch (path[0]) {
    case undefined: return index(HomePage, homeMetadata);
    case 'about': return index(AboutPage, aboutMetadata);
    case 'book': return index(BookingPage, bookingMetadata);
    case 'contact': return index(ContactPage, contactMetadata);
    case 'privacy': return index(PrivacyPage, privacyMetadata);
    case 'rates': return index(RatesPage, ratesMetadata);
    case 'fleet': return path.length === 1 ? index(FleetIndexPage, fleetIndexMetadata) : detail(VehiclePage, vehicleMetadata);
    case 'routes': return path.length === 1 ? index(RoutesIndexPage, routesIndexMetadata) : detail(RouteDetailPage, routeMetadata);
    case 'guides': return path.length === 1 ? index(JournalIndexPage, journalIndexMetadata) : detail(ArticlePage, articleMetadata);
    default: return detail(ServicePage, serviceMetadata);
  }
}

function homeMetadata(locale: Parameters<typeof fleetIndexMetadata>[0]): Metadata {
  const { text } = server(locale);
  const title = text('HTH Limousine · Chauffeured cars in Ho Chi Minh City');
  return {
    title: { absolute: title },
    description: text('Chauffeured D’Car limousines and 4 to 45-seat vehicles in Ho Chi Minh City. Airport transfers, hourly and daily hire, corporate contracts, intercity trips.'),
    alternates: { canonical: paths.home(locale), languages: alternates('/') },
    openGraph: pageOpenGraph({
      locale, title, path: paths.home(locale),
      description: text('The first company to bring the D’Car limousine to Vietnam. Airport transfers, hourly and daily hire, corporate contracts and intercity trips.'),
    }),
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const input = await params;
  const meta = resolve(input).metadata();
  const { title, description } = seoOverride(input.locale, '/' + (input.path ?? []).join('/'));
  const og = meta.openGraph;
  return {
    ...meta,
    title: title ? { absolute: title } : meta.title,
    description: description ?? meta.description,
    openGraph: { ...og, title: title ?? og?.title, description: description ?? og?.description },
  };
}

export default async function Page({ params }: Props) {
  const input = await params;
  const { content } = resolve(input);
  const section = input.path?.[0];
  const messages = !section ? clientMessages(input.locale, 'home', 'booking', 'journey')
    : section === 'routes' && input.path?.length === 1 ? clientMessages(input.locale, 'journey')
    : section === 'book' ? clientMessages(input.locale, 'booking')
    : section === 'about' ? clientMessages(input.locale, 'about')
    : section === 'guides' && input.path?.length === 2 ? clientMessages(input.locale, 'guides')
    : null;
  return messages ? <Translations messages={messages}>{content}</Translations> : content;
}
