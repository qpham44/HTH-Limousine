import { photoAlt, server, displayItem, copyForLocale, seoOverride } from '@/lib/translations.server';
import { isTranslated } from '@/lib/translate';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { rateRows } from '@/data/rates';
import { fleetBySlug, priceText } from '@/data/fleet';
import { serviceBySlug, services } from '@/data/services';
import { formatVnd } from '@/lib/quote';
import { site } from '@/lib/site';
import { localised, paths, type Locale } from '@/lib/i18n';
import { alternates } from '@/lib/routeMap';
import { pageOpenGraph } from '@/lib/seo';
import JsonLd, { breadcrumbLd, faqLd } from '@/components/site/JsonLd';
import {
  Breadcrumbs,
  Checklist,
  CtaBand,
  FaqList,
  Gallery,
  LinkList,
  PageHero,
  RelatedGuides,
  Steps,
  VehicleCards,
  pageStyles,
} from '@/components/site/PageParts';
import { rich } from '@/components/pages/JournalPages';
import RateTable from '@/components/rates/RateTable';

const headings = (locale: Locale) => ({
  vi: {
    steps: 'Cách đặt xe',
    included: 'Giá đã bao gồm những gì',
    includedLead: 'HTH báo giá cho cả chuyến. Nếu có chi phí ngoài gói, HTH sẽ thông báo trước khi bạn xác nhận đặt xe.',
    vehicles: 'Dòng xe thường được chọn cho dịch vụ này',
    rates: 'Giá trọn gói',
    ratesNone: 'Báo giá theo lộ trình thực tế',
    ratesLead: 'Đã gồm xe, tài xế, nhiên liệu, phí cầu đường và bảo hiểm hành khách.',
    faq: 'Câu hỏi thường gặp trước khi đặt xe',
    faqLead: (phone: string) => `Gọi ${phone} để trao đổi trực tiếp với điều phối viên HTH.`,
    others: 'Các dịch vụ khác của HTH',
    unit: 'Đơn vị: đồng.',
  },
  en: {
    steps: 'Four steps, none of which you have to guess at',
    included: 'What the number we quote actually covers',
    includedLead: 'One price for the whole trip. If something falls outside it, the coordinator tells you before you confirm, not when you pay.',
    vehicles: 'Cars people usually take for this',
    rates: 'All-in prices',
    ratesNone: 'Priced against your route',
    ratesLead: 'Covering the car, the chauffeur, fuel, tolls and passenger insurance.',
    faq: 'What people ask before booking',
    faqLead: (phone: string) => server(locale).text('If something is still unclear, call {phone}. Whoever answers can tell you straight away, with no transfers.', { phone }),
    others: 'What else HTH does',
    unit: 'In Vietnamese dong.',
  },
} as const);

export function serviceMetadata(slug: string, locale: Locale): Metadata {
  const base = serviceBySlug[slug];
  if (!base) return {};
  const service = displayItem(base, locale);
  return {
    title: service.title,
    description: service.description,
    alternates: {
      canonical: paths.service(locale, service.slug),
      languages: alternates(`/${base.slug}`),
    },
    openGraph: pageOpenGraph({
      locale,
      title: service.title,
      description: service.description,
      path: paths.service(locale, service.slug),
      image: { url: service.image, alt: photoAlt(service.imageAlt, locale) },
    }),
  };
}

export default function ServicePage({ slug, locale = 'vi' }: { slug: string; locale?: Locale }) {
  const base = serviceBySlug[slug];
  if (!base) notFound();

  const service = displayItem(base, locale);
  const copy = copyForLocale(locale);
  const h = server(locale).data(headings(locale)[locale === 'vi' ? 'vi' : 'en']);

  const trail = [{ name: service.nav, href: paths.service(locale, service.slug) }];
  const rows = base.rateFilter ? rateRows.filter(base.rateFilter) : [];
  const vehicles = base.vehicles.map((s) => fleetBySlug[s]).filter(Boolean);
  const others = services.filter((other) => other.slug !== base.slug).map((o) => displayItem(o, locale));

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.h1,
    description: service.description,
    serviceType: service.nav,
    provider: { '@type': 'AutoRental', '@id': `${site.url}/#organization`, name: site.name, telephone: site.phone.tel, url: site.url },
    areaServed: [
      { '@type': 'City', name: locale !== 'vi' ? server(locale).text('Ho Chi Minh City') : 'Thành phố Hồ Chí Minh' },
      { '@type': 'Country', name: locale !== 'vi' ? server(locale).text('Vietnam') : 'Việt Nam' },
    ],
    url: `${site.url}${paths.service(locale, service.slug)}`,
  };

  return (
    <>
      <JsonLd locale={locale} data={breadcrumbLd(trail)} />
      <JsonLd locale={locale} data={serviceLd} />
      <JsonLd locale={locale} data={faqLd(service.faq)} />
      <Breadcrumbs trail={trail} locale={locale} />

      <PageHero
        eyebrow={service.eyebrow}
        title={seoOverride(locale, trail[0].href).h1 ?? service.h1}
        lead={service.lead}
        image={service.image}
        imageAlt={photoAlt(service.imageAlt, locale)}
        locale={locale}
      />

      <section className="section section--alt section--rule-top">
        <div className="wrap">
          <div className="head">
            <div className="head-title">
              <h2>{h.steps}</h2>
            </div>
          </div>
          <Steps steps={service.steps} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className={pageStyles.split}>
            <div className="stack stack-20">
              <h2>{h.included}</h2>
              <p className="u-lead">{h.includedLead}</p>
            </div>
            <Checklist items={service.included} />
          </div>
        </div>
      </section>

      {vehicles.length > 0 ? (
        <section className="section section--alt section--rule-top">
          <div className="wrap">
            <div className="head">
              <div className="head-title">
                <h2>{h.vehicles}</h2>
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
                priceLabel: base.quoteOnly ? (locale !== 'vi' ? server(locale).text('Price on request') : 'Liên hệ báo giá') : server(locale).text(priceText(vehicle, locale)),
              }))}
            />
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="wrap">
          <div className="head">
            <div className="head-title">
              <h2>{rows.length > 0 ? h.rates : h.ratesNone}</h2>
            </div>
            {rows.length > 0 ? <p className="u-lead">{h.ratesLead}</p> : null}
          </div>
          {rows.length > 0 ? (
            <RateTable rows={rows} only={base.rateColumns} note={service.rateNote} caption={h.unit} locale={locale} />
          ) : (
            <p className="u-lead u-prose">{service.rateNote}</p>
          )}
        </div>
      </section>

      {base.photos ? (
        <section className="section--tight">
          <div className="wrap">
            <Gallery images={base.photos.map((p) => ({ src: p.src, alt: locale !== 'vi' ? server(locale).data(p.altEn) : p.alt }))} />
          </div>
        </section>
      ) : null}

      {service.guide?.map((block) => (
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

      <section className="section section--alt section--rule-top">
        <div className="wrap">
          <div className={pageStyles.split}>
            <div className="stack stack-20">
              <h2>{h.faq}</h2>
              <p className="u-lead">{h.faqLead(site.phone.display)}</p>
            </div>
            <FaqList faq={service.faq} />
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="wrap">
          <CtaBand locale={locale} />
        </div>
      </section>

      <RelatedGuides page={base.slug} locale={locale} />

      <section className="section">
        <div className="wrap">
          <div className="head">
            <div className="head-title">
              <h2>{h.others}</h2>
            </div>
          </div>
          <LinkList
            items={others.map((other) => ({
              href: paths.service(locale, other.slug),
              label: other.h1,
            }))}
          />
        </div>
      </section>
    </>
  );
}
