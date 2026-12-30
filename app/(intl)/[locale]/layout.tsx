import type { Metadata, Viewport } from 'next';
import { Montserrat } from 'next/font/google';
import { notFound } from 'next/navigation';
import '../../globals.css';
import { site, indexable } from '@/lib/site';
import { addedLocales, htmlLang } from '@/lib/i18n';
import { clientMessages } from '@/lib/translations.server';
import SiteShell, { cormorant, montserrat } from '@/components/site/SiteShell';
import Translations from '@/components/site/Translations';

const russian = Montserrat({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600'],
  variable: '--font-montserrat',
  display: 'swap',
  // A shared layout must not preload Cyrillic on the other routes.
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: '%s · HTH Limousine' },
  twitter: { card: 'summary_large_image' },
  robots: { index: indexable, follow: indexable },
  icons: { icon: '/icon.png', apple: '/apple-icon.png' },
};

export const viewport: Viewport = { themeColor: '#F8F5EE', width: 'device-width', initialScale: 1 };
export const dynamicParams = false;

export function generateStaticParams() {
  return addedLocales.map((locale) => ({ locale }));
}

export default async function Layout({ children, params }: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const locale = (await params).locale as typeof addedLocales[number];
  if (!addedLocales.includes(locale)) notFound();
  const font = locale === 'ru' ? russian : montserrat;
  return (
    <html lang={htmlLang(locale)} className={`${font.variable} ${cormorant.variable}`}>
      <body>
        <Translations messages={clientMessages(locale, 'ui')}>
          <SiteShell locale={locale}>{children}</SiteShell>
        </Translations>
      </body>
    </html>
  );
}
