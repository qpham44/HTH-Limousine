import { alternates } from '@/lib/routeMap';
import type { Metadata, Viewport } from 'next';
import '../globals.css';
import { site, indexable } from '@/lib/site';
import SiteShell, { cormorant, montserrat } from '@/components/site/SiteShell';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Thuê xe Sài Gòn có tài xế, 4 đến 45 chỗ | HTH Limousine',
    template: '%s | HTH Limousine',
  },
  description:
    'HTH cho thuê xe từ 4 đến 45 chỗ tại Sài Gòn, TP.HCM, gồm cả dòng limousine D’Car. Đặt xe đưa đón sân bay, đi tỉnh, thuê theo giờ, theo ngày hoặc theo hợp đồng.',
  alternates: {
    canonical: '/',
    languages: alternates('/'),
  },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    alternateLocale: 'en_US',
    siteName: site.name,
    url: site.url,
    title: 'Thuê xe Sài Gòn có tài xế, 4 đến 45 chỗ | HTH Limousine',
    description:
      'Đơn vị đầu tiên đưa D’Car Limousine về Việt Nam. Đưa đón sân bay, thuê theo giờ và theo ngày, hợp đồng doanh nghiệp, tour đi tỉnh.',
    images: [{ url: '/img/photos/v1/share.webp', width: 1200, height: 630, alt: 'Hai xe Hyundai Solati của HTH Limousine tại TP.HCM' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: indexable, follow: indexable },
};

export const viewport: Viewport = {
  themeColor: '#F8F5EE',
  width: 'device-width',
  initialScale: 1,
};

export default function VietnameseLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${montserrat.variable} ${cormorant.variable}`}>
      <body>
        <SiteShell locale="vi">{children}</SiteShell>
      </body>
    </html>
  );
}
