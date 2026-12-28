import { server, displayItem, copyForLocale, seoOverride } from '@/lib/translations.server';
import { isTranslated } from '@/lib/translate';
import JourneyMap from '@/components/journey/JourneyMap';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { routes, routeBySlug } from '@/data/routes';
import { rateRows } from '@/data/rates';
import { fleetBySlug, priceText } from '@/data/fleet';
import { formatDuration, formatVnd } from '@/lib/quote';
import { routePriceFaq } from '@/lib/rateFaq';
import { site } from '@/lib/site';
import { localised, paths, type Locale } from '@/lib/i18n';
import { alternates } from '@/lib/routeMap';
import { pageOpenGraph } from '@/lib/seo';
import JsonLd, { breadcrumbLd, faqLd } from '@/components/site/JsonLd';
import {
  Breadcrumbs,
  CtaBand,
  FaqList,
  Facts,
  LinkList,
  PageHero,
  RelatedGuides,
  VehicleCards,
  pageStyles,
} from '@/components/site/PageParts';
import { rich } from '@/components/pages/JournalPages';
import RateTable from '@/components/rates/RateTable';
import styles from '@/app/(vi)/tuyen-duong/routes.module.css';

const copyFor = (locale: Locale) => ({
  vi: {
    indexTitle: 'Đi tỉnh từ TP.HCM | Thời gian di chuyển và giá thuê xe HTH',
    indexDescription:
      'Xem đường đi, thời gian dự kiến và giá thuê xe từ TP.HCM đến Vũng Tàu, Hồ Tràm, Đà Lạt, Phan Thiết, Nha Trang, Tây Ninh, Bình Dương, Bến Tre và Cần Thơ.',
    indexH1: 'Các tuyến thường đi từ TP.HCM',
    indexLead:
      'HTH tổng hợp quãng đường và thời gian di chuyển từ những chuyến xe đã thực hiện. Nếu bạn đi tuyến khác, hãy gọi để nhận báo giá.',
    indexCtaTitle: 'Không tìm thấy tuyến bạn cần?',
    indexCtaBody:
      'HTH nhận chuyến từ TP.HCM đi các tỉnh miền Nam, miền Trung và miền Bắc.',
    oneWay: (km: number) => `${km} km một chiều`,
    vehicleCount: (n: number) => `${n} dòng xe`,
    theDrive: 'Thực tế cung đường',
    notes: 'Ba điều nên biết',
    ratesFor: (nav: string) => `Giá trọn gói tuyến ${nav}`,
    ratesLead: 'Đã gồm xe, tài xế, nhiên liệu, phí cầu đường và bảo hiểm hành khách.',
    ratesNote:
      'Nếu bạn muốn ghé thêm nơi khác hoặc ở lại lâu hơn, hãy gọi HTH để nhận báo giá theo lịch mới.',
    unit: 'Đơn vị: đồng.',
    vehicles: 'Dòng xe thường được chọn cho tuyến này',
    faq: (nav: string) => `Câu hỏi thường gặp về tuyến ${nav}`,
    faqLead: (phone: string) => `Bạn cần hỏi thêm về tuyến này? Gọi ${phone} để trao đổi trực tiếp với điều phối viên.`,
    ctaBody: 'Gửi ngày đi, số khách và số vali để HTH kiểm tra xe còn trống và xác nhận giá trước chuyến đi.',
    related: 'Xem thêm các tuyến khác',
    serviceType: 'Thuê xe có tài xế theo tuyến',
  },
  en: {
    indexTitle: 'Routes: distances, times and prices',
    indexDescription:
      'The routes HTH runs regularly from Ho Chi Minh City: Vung Tau, Ho Tram, Da Lat, Phan Thiet, Nha Trang, Tay Ninh, Binh Duong, Ben Tre and Can Tho. Real distances, real drive times and all-in prices.',
    indexH1: 'The runs we make every week',
    indexLead:
      'The distances and times below are our own measurements, not a map estimate. Routes outside the list are still welcome, they are just quoted by phone.',
    indexCtaTitle: 'Your route is not listed?',
    indexCtaBody:
      'We cover the whole south and go further when guests need it. Send a start, a destination and a date, and we quote one all-in price.',
    oneWay: (km: number) => server(locale).text('{km} km one way', { km }),
    vehicleCount: (n: number) => server(locale).text('{n} classes', { n }),
    theDrive: 'What this drive is actually like',
    notes: 'Three things worth knowing',
    ratesFor: (nav: string) => server(locale).text('All-in prices, {nav}', { nav }),
    ratesLead: 'Covering the car, chauffeur, fuel, tolls and passenger insurance.',
    ratesNote:
      'If the plan adds stops or runs longer than the table above, call the hotline for a price against the real itinerary.',
    unit: 'In Vietnamese dong.',
    vehicles: 'Cars people usually take on this route',
    faq: (nav: string) => server(locale).text('Questions we get about {nav}', { nav }),
    faqLead: (phone: string) => server(locale).text('If your question is not here, call {phone}. Whoever answers knows this route.', { phone }),
    ctaBody: 'Send the date, the number of passengers and the number of cases. The coordinator confirms the car and the price before you set off.',
    related: 'People on this route also ask about',
    serviceType: 'Chauffeured car hire by route',
  },
} as const);

/* Index -------------------------------------------------------------------- */

export function routesIndexMetadata(locale: Locale): Metadata {
  const c = server(locale).data(copyFor(locale)[locale === 'vi' ? 'vi' : 'en']);
  return {
    title: locale === 'vi' ? { absolute: c.indexTitle } : c.indexTitle,
    description: c.indexDescription,
    alternates: { canonical: paths.routes(locale), languages: alternates('/tuyen-duong') },
    openGraph: pageOpenGraph({
      locale,
      title: c.indexTitle,
      description: c.indexDescription,
      path: paths.routes(locale),
    }),
  };
}

export function RoutesIndexPage({ locale = 'vi' }: { locale?: Locale }) {
  const copy = copyForLocale(locale);
  const c = server(locale).data(copyFor(locale)[locale === 'vi' ? 'vi' : 'en']);
  const trail = [{ name: copy.eyebrow.routes, href: paths.routes(locale) }];

  return (
    <>
      <JsonLd locale={locale} data={breadcrumbLd(trail)} />
      <Breadcrumbs trail={trail} locale={locale} />

      <PageHero
        eyebrow={copy.eyebrow.routes}
        title={seoOverride(locale, trail[0].href).h1 ?? c.indexH1}
        lead={c.indexLead}
        image="/img/photos/v1/pages/tuyen-duong.webp"
        imageAlt={isTranslated(locale) ? server(locale).text('An HTH Hyundai Solati by Dau Tieng Lake at sunrise') : 'Hyundai Solati của HTH chạy ven hồ Dầu Tiếng lúc bình minh'}
        locale={locale}
      />

      <section className="section--tight">
        <div className="wrap">
          <div className={styles.list}>
            {routes.map((base) => {
              const route = displayItem(base, locale);
              return (
                <Link key={base.slug} href={paths.route(locale, route.slug)} className={styles.item}>
                  <h2 className={styles.itemName}>{route.nav}</h2>
                  <p className={styles.itemLead}>{route.lead}</p>
                  <div className={styles.itemMeta}>
                    <span>{server(locale).text('{km} km', { km: base.km })}</span>
                    <span>{formatDuration(base.minutes, locale, server(locale).text)}</span>
                    <span className="tlink">{copy.cta.details}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--alt section--rule-top" id="diem-den">
        <JourneyMap locale={locale} />
      </section>

      <section className="section">
        <div className="wrap">
          <CtaBand title={c.indexCtaTitle} body={c.indexCtaBody} locale={locale} />
        </div>
      </section>
    </>
  );
}

/* Detail -------------------------------------------------------------------- */

export function routeMetadata(slug: string, locale: Locale): Metadata {
  const base = routeBySlug[slug];
  if (!base) return {};
  const route = displayItem(base, locale);
  return {
    title: route.title,
    description: route.description,
    alternates: {
      canonical: paths.route(locale, route.slug),
      languages: alternates(`/tuyen-duong/${base.slug}`),
    },
    openGraph: pageOpenGraph({
      locale,
      title: route.title,
      description: route.description,
      path: paths.route(locale, route.slug),
      image: { url: base.image, alt: isTranslated(locale) ? route.h1 : base.imageAlt },
    }),
  };
}

export function RouteDetailPage({ slug, locale = 'vi' }: { slug: string; locale?: Locale }) {
  const base = routeBySlug[slug];
  if (!base) notFound();

  const route = displayItem(base, locale);
  const copy = copyForLocale(locale);
  const c = server(locale).data(copyFor(locale)[locale === 'vi' ? 'vi' : 'en']);

  const trail = [
    { name: copy.eyebrow.routes, href: paths.routes(locale) },
    { name: route.nav, href: paths.route(locale, route.slug) },
  ];

  const rows = rateRows.filter(base.rateFilter);
  const vehicles = base.vehicles.map((s) => fleetBySlug[s]).filter(Boolean);
  const related = base.related.map((s) => routeBySlug[s]).filter(Boolean);

  // The table may also list a nearby stop. Prices quoted outside it are for this destination only.
  const named = rows.filter((r) => r.route.includes(base.nav.split(' – ')[1]));
  const priceRows = named.length ? named : rows;
  const lowest = (prices: (number | null)[]) => Math.min(...prices.filter((v): v is number => v !== null));
  const cheapest = lowest(priceRows.flatMap((r) => Object.values(r.prices)));
  const faq = [routePriceFaq(isTranslated(locale) ? route.nav : route.nav.replace(' – ', ' đi '), priceRows, locale), ...route.faq];
  const cardPrice = (vehicle: (typeof vehicles)[number]) => {
    const { rateColumn } = vehicle;
    const price = rateColumn ? lowest(priceRows.map((r) => r.prices[rateColumn])) : Infinity;
    return Number.isFinite(price) ? `${formatVnd(price, locale)}₫` : server(locale).text(priceText({ ...vehicle, from: undefined }, locale));
  };

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: route.h1,
    description: route.description,
    serviceType: c.serviceType,
    provider: { '@type': 'AutoRental', '@id': `${site.url}/#organization`, name: site.name, telephone: site.phone.tel, url: site.url },
    areaServed: { '@type': 'Country', name: locale !== 'vi' ? server(locale).text('Vietnam') : 'Việt Nam' },
    url: `${site.url}${paths.route(locale, route.slug)}`,
  };

  return (
    <>
      <JsonLd locale={locale} data={breadcrumbLd(trail)} />
      <JsonLd locale={locale} data={serviceLd} />
      <JsonLd locale={locale} data={faqLd(faq)} />
      <Breadcrumbs trail={trail} locale={locale} />

      <PageHero
        eyebrow={copy.eyebrow.routes}
        title={seoOverride(locale, trail[1].href).h1 ?? route.h1}
        lead={route.lead}
        image={base.image}
        imageAlt={isTranslated(locale) ? route.h1 : base.imageAlt}
        locale={locale}
      />

      <section className="section--tight">
        <div className="wrap">
          <Facts
            facts={[
              { key: copy.facts.distance, value: c.oneWay(base.km) },
              { key: copy.facts.driveTime, value: formatDuration(base.minutes, locale, server(locale).text) },
              { key: copy.facts.vehiclesSuited, value: c.vehicleCount(vehicles.length) },
              { key: copy.facts.from, value: `${formatVnd(cheapest, locale)}₫` },
            ]}
          />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className={pageStyles.split}>
            <div className="stack stack-20">
              <h2>{c.theDrive}</h2>
            </div>
            <div className={styles.body}>
              {route.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt section--rule-top">
        <div className="wrap">
          <div className="head">
            <div className="head-title">
              <h2>{c.notes}</h2>
            </div>
          </div>
          <div className={styles.notes}>
            {route.notes.map((note) => (
              <div key={note.title} className={styles.note}>
                <h3 className={styles.noteTitle}>{note.title}</h3>
                <p>{note.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <div className="head-title">
              <h2>{c.ratesFor(route.nav)}</h2>
            </div>
            <p className="u-lead">{c.ratesLead}</p>
          </div>
          <RateTable rows={rows} caption={c.unit} note={c.ratesNote} locale={locale} />
        </div>
      </section>

      <section className="section section--alt section--rule-top">
        <div className="wrap">
          <div className="head">
            <div className="head-title">
              <h2>{c.vehicles}</h2>
            </div>
            <p className="u-lead">
              <Link href={paths.fleet(locale)} className="tlink">{copy.cta.seeAllFleet}</Link>
            </p>
          </div>
          <VehicleCards
            locale={locale}
            vehicles={vehicles.map((vehicle) => ({
              slug: vehicle.slug,
              name: locale !== 'vi' ? server(locale).data(vehicle.nameEn) : vehicle.name,
              category: locale !== 'vi' ? server(locale).data(vehicle.categoryEn) : vehicle.category,
              seats: locale !== 'vi' ? server(locale).data(vehicle.seatsEn) : vehicle.seats,
              hero: vehicle.hero,
              heroAlt: isTranslated(locale) ? server(locale).text(vehicle.nameEn) : vehicle.heroAlt,
              priceLabel: cardPrice(vehicle),
            }))}
          />
        </div>
      </section>

      {route.guide?.map((block) => (
        <section key={block.heading} className="section--tight">
          <div className="wrap">
            <div className={pageStyles.split}>
              <h2>{block.heading}</h2>
              <div className="stack stack-20">
                {block.paragraphs.map((text) => <p key={text}>{rich(text)}</p>)}
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="section">
        <div className="wrap">
          <div className={pageStyles.split}>
            <div className="stack stack-20">
              <h2>{c.faq(route.nav)}</h2>
              <p className="u-lead">{c.faqLead(site.phone.display)}</p>
            </div>
            <FaqList faq={faq} />
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="wrap">
          <CtaBand title={route.h1} body={c.ctaBody} locale={locale} />
        </div>
      </section>

      <RelatedGuides page={base.slug} locale={locale} />

      {related.length > 0 ? (
        <section className="section">
          <div className="wrap">
            <div className="head">
              <div className="head-title">
                <h2>{c.related}</h2>
              </div>
            </div>
            <LinkList
              items={related.map((other) => {
                const o = displayItem(other, locale);
                return {
                  href: paths.route(locale, o.slug),
                  label: server(locale).text('{name} · {km} km', { name: o.h1, km: other.km }),
                };
              })}
            />
          </div>
        </section>
      ) : null}
    </>
  );
}
