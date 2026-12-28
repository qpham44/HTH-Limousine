import { server, displayItem, copyForLocale } from '@/lib/translations.server';
import { Cormorant_Garamond, Montserrat } from 'next/font/google';
import { site } from '@/lib/site';
import { htmlLang, paths, type Locale } from '@/lib/i18n';
import { switchPairs } from '@/lib/routeMap';
import { services } from '@/data/services';
import { fleet } from '@/data/fleet';
import { routes } from '@/data/routes';
import Header from '@/components/site/Header';
import Splash from '@/components/site/Splash';
import Footer from '@/components/site/Footer';
import MobileBar from '@/components/site/MobileBar';
import Dock from '@/components/site/Dock';
import Reveal from '@/components/site/Reveal';
import Motion from '@/components/site/Motion';
import Analytics from '@/components/site/Analytics';

/**
 * Montserrat, kept from the existing site and self-hosted by next/font.
 * The `vietnamese` subset is not optional: without it every stacked diacritic
 * falls back to a system face and the text renders in two typefaces.
 */
export const montserrat = Montserrat({
  subsets: ['vietnamese', 'latin'],
  // 700 is declared nowhere in the stylesheets, and each weight is bytes
  // on the critical path in both the latin and vietnamese subsets.
  weight: ['400', '500', '600'],
  variable: '--font-montserrat',
  display: 'swap',
});

/**
 * Cormorant Garamond, used only by the HTH atlas for its title, place names
 * and sea labels. Not preloaded: the browser fetches it only on pages that
 * actually render serif text, so every other page pays nothing for it.
 */
export const cormorant = Cormorant_Garamond({
  subsets: ['vietnamese', 'latin'],
  weight: ['500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
  preload: false,
});

export function localBusinessLd(locale: Locale) {
  return {
    inLanguage: locale === 'vi' || locale === 'en' ? undefined : htmlLang(locale),
    '@context': 'https://schema.org',
    '@type': 'AutoRental', '@id': `${site.url}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: locale !== 'vi' ? site.url + paths.home(locale) : site.url,
    telephone: site.phone.tel,
    email: site.email,
    image: `${site.url}/img/photos/v1/share.webp`,
    logo: `${site.url}/img/logo.png`,
    foundingDate: String(site.foundedYear),
    priceRange: '₫₫₫',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.line,
      addressLocality: site.address.ward,
      addressRegion: site.address.city,
      addressCountry: site.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.address.lat, longitude: site.address.lng },
    hasMap: site.mapsProfile,
    sameAs: [site.mapsProfile, ...site.social],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    areaServed: [
      { '@type': 'City', name: locale !== 'vi' ? server(locale).text('Ho Chi Minh City') : 'Thành phố Hồ Chí Minh' },
      { '@type': 'Country', name: locale !== 'vi' ? server(locale).text('Vietnam') : 'Việt Nam' },
    ],
  };
}

/** Everything inside <body>, shared by both root layouts. */
export default function SiteShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const copy = copyForLocale(locale);
  // Built here on the server so the client header never ships the page copy.
  const groups = [
    {
      heading: copy.footer.servicesHead,
      links: services.map((s) => {
        const item = displayItem(s, locale);
        return { href: paths.service(locale, item.slug), label: item.nav };
      }),
    },
    {
      heading: copy.footer.fleetHead,
      links: fleet.map((v) => ({ href: paths.vehicle(locale, v.slug), label: locale !== 'vi' ? server(locale).data(v.nameEn) : v.name })),
    },
    {
      heading: copy.footer.routesHead,
      links: routes.map((r) => {
        const item = displayItem(r, locale);
        return { href: paths.route(locale, item.slug), label: item.nav };
      }),
    },
  ];
  return (
    <>
      <a className="skip" href="#main">{copy.skipToContent}</a>
      <Splash />
      <Header locale={locale} groups={groups} pairs={switchPairs} />
      <main id="main">{children}</main>
      <Footer locale={locale} />
      <MobileBar locale={locale} />
      <Dock locale={locale} />
      <Reveal />
      <Motion />
      <Analytics />
      <script
        type="application/ld+json"
        // Static, author-controlled object: no user input reaches this string.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessLd(locale)).replace(/</g, '\\u003c') }}
      />
    </>
  );
}
