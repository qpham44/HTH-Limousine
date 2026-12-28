import { server, displayItem, copyForLocale, seoOverride } from '@/lib/translations.server';
import { isTranslated } from '@/lib/translate';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fleet, fleetBySlug, priceText } from '@/data/fleet';
import showroomGallery from '@/data/showroomGallery.json';
import { SEVEN_DIR, sevenCopy, sevenSeaters } from '@/data/fleet7';
import { rateRows } from '@/data/rates';
import { serviceBySlug } from '@/data/services';
import { formatVnd } from '@/lib/quote';
import { vehicleFaq } from '@/lib/rateFaq';
import { site } from '@/lib/site';
import { localised, paths, type Locale } from '@/lib/i18n';
import { alternates } from '@/lib/routeMap';
import { pageOpenGraph } from '@/lib/seo';
import JsonLd, { breadcrumbLd, faqLd } from '@/components/site/JsonLd';
import {
  Breadcrumbs,
  CtaBand,
  Facts,
  Gallery,
  FaqList,
  LinkList,
  RelatedGuides,
  pageStyles,
} from '@/components/site/PageParts';
import { rich } from '@/components/pages/JournalPages';
import RateTable from '@/components/rates/RateTable';
import FleetShowroom, { type ShowroomCar } from '@/components/fleet/FleetShowroom';
import styles from '@/app/(vi)/doi-xe/fleet.module.css';

/** "1,1 triệu", for page titles. */
const inMillions = (n: number) => `${String(n / 1_000_000).replace('.', ',')} triệu`;

/** Page titles use the words people search for: seats, "có tài xế", and the lowest price from data/fleet.ts. */
const viMetaTitle: Record<string, (price: string) => string> = {
  'bmw-520i': (price) => `Thuê xe BMW 5 Series có tài xế từ ${price}`,
  'kia-carnival': (price) => `Thuê xe Kia Carnival 7 chỗ có tài xế từ ${price}`,
  'ford-transit-dcar-limousine': (price) => `Thuê xe limousine 9 chỗ Transit D’Car từ ${price}`,
  'ford-transit-16-cho': () => 'Thuê xe 16 chỗ Ford Transit có tài xế TP.HCM',
  'hyundai-solati-dcar-limousine': (price) => `Thuê limousine Hyundai Solati D’Car từ ${price}`,
  'thaco-29-cho': (price) => `Thuê xe 29 chỗ có tài xế TP.HCM từ ${price}`,
  'hyundai-universe-45-cho': (price) => `Thuê xe 45 chỗ có tài xế TP.HCM từ ${price}`,
};

/** English titles lead with the size a visitor searches for. */
const enMetaTitle: Record<string, string> = {
  'bmw-520i': 'BMW 5 Series with driver, Ho Chi Minh City',
  'kia-carnival': '7-seater car with driver, Ho Chi Minh City: Kia Carnival',
  'ford-transit-dcar-limousine': '9 to 12-seat limousine van with driver, Ho Chi Minh City',
  'ford-transit-16-cho': '16-seat van with driver, Ho Chi Minh City',
  'hyundai-solati-dcar-limousine': '12-seat limousine van with driver, Ho Chi Minh City',
  'thaco-29-cho': '29-seat bus hire with driver, Ho Chi Minh City',
  'hyundai-universe-45-cho': '45-seat coach hire with driver, Ho Chi Minh City',
};

/** Main headings say what is on offer, not only the model name. */
const pageHeading: Record<'vi' | 'en', Record<string, string>> = {
  vi: {
    'bmw-520i': 'Thuê xe BMW 5 Series có tài xế',
    'kia-carnival': 'Thuê xe Kia Carnival có tài xế',
    'ford-transit-dcar-limousine': 'Thuê limousine Ford Transit D’Car',
    'ford-transit-16-cho': 'Thuê xe 16 chỗ Ford Transit',
    'hyundai-solati-dcar-limousine': 'Thuê limousine Hyundai Solati D’Car',
    'thaco-29-cho': 'Thuê xe 29 chỗ Thaco',
    'hyundai-universe-45-cho': 'Thuê xe 45 chỗ Hyundai Universe',
  },
  en: {
    'bmw-520i': 'BMW 5 Series with driver',
    'kia-carnival': 'Kia Carnival with driver',
    'ford-transit-dcar-limousine': 'Ford Transit D’Car limousine van',
    'ford-transit-16-cho': 'Ford Transit 16-seat van',
    'hyundai-solati-dcar-limousine': 'Hyundai Solati D’Car limousine van',
    'thaco-29-cho': 'Thaco 29-seat bus with driver',
    'hyundai-universe-45-cho': 'Hyundai Universe 45-seat coach',
  },
};

/** Search descriptions written per car. The price comes from data/fleet.ts. */
const viMetaDescription: Record<string, (price: string) => string> = {
  'bmw-520i': (price) =>
    `Đặt BMW 5 Series có tài xế cho tối đa 3 khách tại TP.HCM. Giá đưa đón sân bay từ ${price} đồng mỗi chiều.`,
  'kia-carnival': (price) =>
    `Kia Carnival phù hợp cho gia đình hoặc nhóm công tác đến 6 người. Giá đưa đón sân bay tại TP.HCM từ ${price} đồng mỗi chiều.`,
  'ford-transit-dcar-limousine': (price) =>
    `Thuê Ford Transit D’Car cho nhóm 9–12 khách tại TP.HCM. Giá đưa đón sân bay từ ${price} đồng mỗi chiều.`,
  'ford-transit-16-cho': () =>
    `Đặt Ford Transit 16 chỗ đưa đón nhân viên hoặc khách đoàn tại TP.HCM. Nhận báo giá theo số ngày và quãng đường.`,
  'hyundai-solati-dcar-limousine': (price) =>
    `Đặt Hyundai Solati D’Car có tài xế cho nhóm 9–12 khách tại TP.HCM. Giá đón hoặc tiễn sân bay từ ${price} đồng.`,
  'thaco-29-cho': (price) =>
    `Đặt Thaco 29 chỗ đưa đón khách dự hội nghị hoặc đi tham quan từ TP.HCM. Giá thuê cả ngày trong nội thành từ ${price} đồng.`,
  'hyundai-universe-45-cho': (price) =>
    `Thuê Hyundai Universe 45 chỗ có tài xế cho khách đoàn tại TP.HCM. Giá thuê cả ngày trong nội thành từ ${price} đồng.`,
};

const copyFor = (locale: Locale) => ({
  vi: {
    indexTitle: 'Các dòng xe cho thuê có tài xế từ 4 đến 45 chỗ',
    indexDescription:
      'So sánh số ghế và khoang hành lý của BMW 5 Series, Kia Carnival, limousine D’Car và các dòng xe dành cho khách đoàn.',
    indexH1: 'Thuê xe có tài xế từ 4 đến 45 chỗ tại TP.HCM',
    indexLead:
      'Số ghế hiếm khi là yếu tố quyết định. Hành lý mới là điều dễ khiến một chuyến đón sân bay gặp trục trặc, vì vậy mỗi dòng xe dưới đây đều ghi rõ sức chứa hành lý.',
    ctaTitle: 'Chưa chắc nên chọn xe nào?',
    ctaBody:
      'Bạn cho biết số khách, số vali và lịch trình. Điều phối viên sẽ đề xuất dòng xe phù hợp và báo giá trọn gói, kể cả khi xe hợp nhất lại là chiếc rẻ hơn.',
    seats: 'Số chỗ',
    luggage: 'Hành lý',
    ratesFor: (name: string) => `Giá trọn gói cho ${name}`,
    ratesLead: 'HTH xác nhận giá trước giờ đi. Giá đã bao gồm xe, tài xế, nhiên liệu, phí cầu đường và bảo hiểm hành khách.',
    ratesCaption: (name: string) => `Đơn vị: đồng. Giá tham chiếu cho ${name}.`,
    ratesNote:
      'Nếu đi tuyến khác, bạn có thể xem giá dự kiến trên trang chủ hoặc gọi HTH để nhận báo giá theo lịch trình.',
    selectorLabel: 'Chọn dòng xe',
    from: 'Giá từ',
    price: 'Giá',
    onRequest: 'Liên hệ báo giá',
    bookCar: 'Đặt xe',
    replay: 'Xem lại',
    photosOutside: 'Ảnh xe',
    photosInside: 'Nội thất',
    prevPhoto: 'Ảnh trước',
    nextPhoto: 'Ảnh tiếp theo',
    filmAlt: (name: string) => `${name} chạy vào khung hình và dừng lại`,
    noRates: 'Báo giá theo lịch trình',
    noRatesLead: (name: string) =>
      `Với tuyến đưa đón cố định, doanh nghiệp vui lòng gửi giờ đón trả và số chuyến dự kiến mỗi tháng. HTH sẽ khảo sát tuyến trước khi báo giá.`,
    bookThis: 'Đặt dòng xe này',
    suits: (name: string) => `${name} thường được đặt cho`,
    faq: (name: string) => `Câu hỏi thường gặp về ${name}`,
    otherVehicles: 'Các dòng xe khác',
    quoteLead: (name: string) =>
      `Giá thuê ${name} phụ thuộc vào quãng đường và số ngày thuê. HTH sẽ gửi báo giá trọn chuyến sau khi nhận lịch trình của đoàn.`,
    metaDescriptionQuote: (name: string, seats: string) =>
      `Thuê ${name} có tài xế tại TP.HCM. ${seats}. Báo giá trọn gói theo lịch trình.`,
    metaDescription: (name: string, seats: string, _luggage: string, price: string, label: string) =>
      `Thuê ${name} có tài xế tại TP.HCM. ${seats}. Giá trọn gói từ ${price}₫ cho ${label.toLowerCase()}.`,
    metaTitle: (name: string) => `Thuê ${name} có tài xế`,
  },
  en: {
    indexTitle: 'Cars, limousine vans and coaches with driver',
    indexDescription:
      'The HTH fleet: BMW 5 Series, Kia Carnival, D’Car limousines on the Ford Transit and Hyundai Solati, a 16-seat Transit, a 29-seat Thaco and 45-seat Universe coaches.',
    indexH1: 'Cars with driver in Ho Chi Minh City, 4 to 45 seats',
    indexLead:
      'Seats are rarely what decides it. Luggage is what ruins an airport pickup, so every car below says how many cases it actually takes.',
    ctaTitle: 'Not sure which car?',
    ctaBody:
      'Give us the passenger count, the case count and the plan. The coordinator suggests a class and quotes one price, including when the answer is a cheaper car.',
    seats: 'Seats',
    luggage: 'Luggage',
    ratesFor: (name: string) => server(locale).text('All-in prices for the {name}', { name }),
    ratesLead: 'Covering the car, chauffeur, fuel, tolls and passenger insurance, agreed before the car sets off.',
    ratesCaption: (name: string) => server(locale).text('In Vietnamese dong. Reference prices for the {name}.', { name }),
    ratesNote:
      'For a route outside the table, use the quote tool on the home page or call the hotline for a price against your actual plan.',
    selectorLabel: 'Choose a car',
    from: 'From',
    price: 'Price',
    onRequest: 'Price on request',
    bookCar: 'Book a car',
    replay: 'Play again',
    photosOutside: 'Exterior',
    photosInside: 'Interior',
    prevPhoto: 'Previous photo',
    nextPhoto: 'Next photo',
    filmAlt: (name: string) => server(locale).text('The {name} drives into frame and parks', { name }),
    noRates: 'Priced against your schedule',
    noRatesLead: (name: string) => server(locale).text('The {name} mostly runs fixed routes and monthly contracts, so the price depends on the number of runs and the hours. Send the route and we survey it before quoting.', { name }),
    bookThis: 'Book this car',
    suits: (name: string) => server(locale).text('People usually book the {name} for', { name }),
    faq: (name: string) => server(locale).text('Questions about the {name}', { name }),
    otherVehicles: 'Other classes',
    quoteLead: (name: string) => server(locale).text('The {name} is priced on the schedule, the days and the distance. Send the plan and the coordinator quotes one all-in price before the car sets off.', { name }),
    metaDescriptionQuote: (name: string, seats: string) => server(locale).text('Chauffeured {name} hire in Ho Chi Minh City. {seats}. One all-in quote for your schedule.', { name, seats }),
    metaDescription: (name: string, seats: string, _luggage: string, price: string, label: string) => server(locale).text('Chauffeured {name} hire in Ho Chi Minh City. {seats}. All-in from {price}₫ ({label}).', { name, seats, price, label: label.toLowerCase() }),
    metaTitle: (name: string) => server(locale).text('Chauffeured {name} hire', { name }),
  },
} as const);

/* Index -------------------------------------------------------------------- */

export function fleetIndexMetadata(locale: Locale): Metadata {
  const c = server(locale).data(copyFor(locale)[locale === 'vi' ? 'vi' : 'en']);
  return {
    title: c.indexTitle,
    description: c.indexDescription,
    alternates: { canonical: paths.fleet(locale), languages: alternates('/doi-xe') },
    openGraph: pageOpenGraph({
      locale,
      title: c.indexTitle,
      description: c.indexDescription,
      path: paths.fleet(locale),
    }),
  };
}

/** DCar President (Solati) first: it is the default film. */
const SHOWROOM_FIRST = 'hyundai-solati-dcar-limousine';

type GalleryPhoto = { src: string; alt: string; altEn: string; width: number; height: number; inside?: boolean };
const gallery = showroomGallery as Record<string, GalleryPhoto[]>;

function showroomCars(locale: Locale): ShowroomCar[] {
  const c = server(locale).data(copyFor(locale)[locale === 'vi' ? 'vi' : 'en']);
  const en = locale !== 'vi';
  const cars: ShowroomCar[] = [...fleet]
    .sort((a, b) => Number(b.slug === SHOWROOM_FIRST) - Number(a.slug === SHOWROOM_FIRST))
    .map((v) => {
      const name = en ? server(locale).data(v.nameEn) : v.name;
      return {
        key: v.key,
        label: name,
        name,
        category: en ? server(locale).data(v.categoryEn) : v.category,
        seats: en ? server(locale).data(v.seatsEn) : v.seats,
        luggage: en ? server(locale).data(v.luggageEn) : v.luggage,
        price: v.from ? formatVnd(v.from.amount, locale) : null,
        priceLabel: v.from ? (en ? server(locale).data(v.from.labelEn) : v.from.label) : '',
        href: paths.vehicle(locale, v.slug),
        alt: c.filmAlt(name),
        photos: (gallery[v.key] ?? []).map((p) => ({ src: p.src, alt: en ? server(locale).data(p.altEn) : p.alt, width: p.width, height: p.height, inside: p.inside })),
      };
    });

  // The 7-seat class sits right after the Kia Carnival, the other 7-seater.
  const s = server(locale).data(sevenCopy[locale === 'vi' ? 'vi' : 'en']);
  const seven: ShowroomCar = {
    key: 'suv7',
    label: s.label,
    name: s.label,
    category: s.category,
    seats: s.seats,
    luggage: s.luggage,
    price: null,
    priceLabel: '',
    alt: s.label,
    models: sevenSeaters.map((m) => ({ key: m.key, name: m.name, still: `${SEVEN_DIR}/${m.key}`, alt: isTranslated(locale) ? server(locale).text('{name} side view against a Vietnamese landscape', { name: m.name }) : s.alt(m.name) })),
  };
  const at = cars.findIndex((c) => c.key === 'carnival');
  cars.splice(at === -1 ? cars.length : at + 1, 0, seven);
  return cars;
}

/** The fleet film showroom, wired to the fleet data. Used on /doi-xe and the home page. */
export function LocalShowroom({ locale = 'vi' }: { locale?: Locale }) {
  const copy = copyForLocale(locale);
  const c = server(locale).data(copyFor(locale)[locale === 'vi' ? 'vi' : 'en']);
  return (
    <FleetShowroom
      cars={showroomCars(locale)}
      copy={{
        selectorLabel: c.selectorLabel,
        modelLabel: server(locale).data(sevenCopy[locale === 'vi' ? 'vi' : 'en']).modelLabel,
        seats: c.seats,
        luggage: c.luggage,
        from: c.from,
        price: c.price,
        onRequest: c.onRequest,
        details: copy.cta.readMore,
        book: c.bookCar,
        bookHref: paths.booking(locale),
        replay: c.replay,
        photosOutside: c.photosOutside,
        photosInside: c.photosInside,
        prev: c.prevPhoto,
        next: c.nextPhoto,
      }}
    />
  );
}

/** Plain advice under the showroom: which size, how prices work, what to send. */
const indexGuide: Record<'vi' | 'en', { heading: string; paragraphs: string[] }[]> = {
  vi: [
    {
      heading: 'Nên thuê xe mấy chỗ?',
      paragraphs: [
        'Nếu đi từ một đến ba người, bạn chọn [BMW 5 Series](/doi-xe/bmw-520i). Gia đình đến 6 người mà mang nhiều vali thì đi [Kia Carnival](/doi-xe/kia-carnival) sẽ rộng hơn hẳn xe 4 chỗ.',
        'Nhóm 7 đến 12 người nên đi limousine, trong đó [Ford Transit D’Car](/doi-xe/ford-transit-dcar-limousine) hợp chuyến ngắn, còn [Hyundai Solati D’Car](/doi-xe/hyundai-solati-dcar-limousine) hợp đường dài. Đoàn đến 16 người muốn tiết kiệm chi phí cứ chọn [xe 16 chỗ](/doi-xe/ford-transit-16-cho).',
        'Đoàn công ty và đoàn tham quan đi [xe 29 chỗ](/doi-xe/thaco-29-cho) hoặc [xe 45 chỗ](/doi-xe/hyundai-universe-45-cho). Khi số khách sát số ghế, bạn nên lấy xe lớn hơn một cỡ để còn chỗ xếp hành lý.',
      ],
    },
    {
      heading: 'Giá thuê xe tính thế nào?',
      paragraphs: [
        'HTH báo giá theo cả xe chứ không tính theo đầu người. Giá đã gồm tài xế, nhiên liệu, phí cầu đường và bảo hiểm hành khách, chưa gồm VAT. Bạn xem giá từng tuyến trong [bảng giá thuê xe](/bang-gia).',
        'Cùng một chuyến, xe lớn hơn chưa chắc đã đắt hơn. Chẳng hạn đi Vũng Tàu trong ngày, Ford Transit D’Car giá 3.000.000đ, còn Kia Carnival là 3.200.000đ.',
      ],
    },
    {
      heading: 'Đặt xe cần gửi những gì?',
      paragraphs: [
        'Khi đặt xe, bạn gửi ngày đi, giờ đón, điểm đến cùng số khách và số vali. Nếu đón ở sân bay, bạn nhớ gửi thêm số hiệu chuyến bay để HTH theo dõi giờ hạ cánh.',
      ],
    },
  ],
  en: [
    {
      heading: 'How many seats do you need?',
      paragraphs: [
        'For one to three people, take the [BMW 5 Series](/en/fleet/bmw-520i). A family of up to six with several suitcases will be more comfortable in the [Kia Carnival](/en/fleet/kia-carnival).',
        'For 7 to 12 people, choose a limousine van: the [Ford Transit D’Car](/en/fleet/ford-transit-dcar-limousine) for shorter trips, the [Hyundai Solati D’Car](/en/fleet/hyundai-solati-dcar-limousine) for long drives. If cost matters most, the [16-seat van](/en/fleet/ford-transit-16-cho) carries up to 16.',
        'Company groups and tours can book a [29-seat bus](/en/fleet/thaco-29-cho) or a [45-seat coach](/en/fleet/hyundai-universe-45-cho). If your group nearly fills the seats, go one size up so there is room for luggage.',
      ],
    },
    {
      heading: 'How are prices worked out?',
      paragraphs: [
        'You pay for the whole vehicle, not per person. The price covers the driver, fuel, tolls and passenger insurance. VAT is extra. See every route in the [price table](/en/rates).',
        'A bigger car is not always more expensive. A day trip to Vung Tau is 3,000,000 dong in a Ford Transit D’Car and 3,200,000 in a Kia Carnival.',
      ],
    },
    {
      heading: 'What to send when you book',
      paragraphs: [
        'Send the date, pick-up time, destination, number of passengers and number of suitcases. For an airport pick-up, add the flight number so we can follow the landing time.',
      ],
    },
  ],
};

export function FleetIndexPage({ locale = 'vi' }: { locale?: Locale }) {
  const copy = copyForLocale(locale);
  const c = server(locale).data(copyFor(locale)[locale === 'vi' ? 'vi' : 'en']);
  const trail = [{ name: copy.nav.fleet, href: paths.fleet(locale) }];

  return (
    <>
      <JsonLd locale={locale} data={breadcrumbLd(trail)} />
      <Breadcrumbs trail={trail} locale={locale} />

      <section className={styles.showSection} aria-labelledby="fleet-h1">
        {/* The heading stays for search engines and screen readers; the films carry the page. */}
        <h1 id="fleet-h1" className={styles.srOnly}>{seoOverride(locale, trail[0].href).h1 ?? c.indexH1}</h1>
        <div className={styles.showWrap}>
          <LocalShowroom locale={locale} />
        </div>
      </section>

      {server(locale).data(indexGuide[locale === 'vi' ? 'vi' : 'en']).map((block) => (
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
    </>
  );
}

/* Detail -------------------------------------------------------------------- */

export function vehicleMetadata(slug: string, locale: Locale): Metadata {
  const vehicle = fleetBySlug[slug];
  if (!vehicle) return {};
  const c = server(locale).data(copyFor(locale)[locale === 'vi' ? 'vi' : 'en']);
  const name = locale !== 'vi' ? server(locale).data(vehicle.nameEn) : vehicle.name;
  const seats = locale !== 'vi' ? server(locale).data(vehicle.seatsEn) : vehicle.seats;
  const luggage = locale !== 'vi' ? server(locale).data(vehicle.luggageEn) : vehicle.luggage;

  return {
    title: locale === 'vi' && viMetaTitle[slug]
      ? { absolute: viMetaTitle[slug](vehicle.from ? inMillions(vehicle.from.amount) : '') }
      : locale !== 'vi' && enMetaTitle[slug]
      ? { absolute: server(locale).text('{title} | HTH', { title: server(locale).text(enMetaTitle[slug]) }) }
      : c.metaTitle(name),
    description: locale === 'vi' && viMetaDescription[slug]
      ? viMetaDescription[slug](vehicle.from ? formatVnd(vehicle.from.amount, locale) : '')
      : vehicle.from
      ? c.metaDescription(name, seats, luggage, formatVnd(vehicle.from.amount, locale),
          locale !== 'vi' ? server(locale).data(vehicle.from.labelEn) : vehicle.from.label)
      : c.metaDescriptionQuote(name, seats),
    alternates: {
      canonical: paths.vehicle(locale, vehicle.slug),
      languages: alternates(`/doi-xe/${vehicle.slug}`),
    },
    openGraph: pageOpenGraph({
      locale,
      title: server(locale).text('{name} · HTH Limousine', { name }),
      description: locale !== 'vi' ? server(locale).data(vehicle.blurbEn) : vehicle.blurb,
      path: paths.vehicle(locale, vehicle.slug),
      image: { url: vehicle.hero, alt: isTranslated(locale) ? server(locale).text(vehicle.nameEn) : vehicle.heroAlt },
    }),
  };
}

export function VehiclePage({ slug, locale = 'vi' }: { slug: string; locale?: Locale }) {
  const vehicle = fleetBySlug[slug];
  if (!vehicle) notFound();

  const copy = copyForLocale(locale);
  const c = server(locale).data(copyFor(locale)[locale === 'vi' ? 'vi' : 'en']);
  const en = locale !== 'vi';
  const name = en ? server(locale).data(vehicle.nameEn) : vehicle.name;

  const trail = [
    { name: copy.nav.fleet, href: paths.fleet(locale) },
    { name, href: paths.vehicle(locale, vehicle.slug) },
  ];

  const rows = vehicle.rateColumn
    ? rateRows.filter((row) => row.prices[vehicle.rateColumn!] !== null)
    : [];
  const related = fleet.filter((other) => other.slug !== vehicle.slug).slice(0, 3);
  const relatedServices = vehicle.services
    .map((s) => serviceBySlug[s])
    .filter(Boolean)
    .map((s) => displayItem(s, locale));

  const faq = vehicleFaq(
    { name, seats: en ? server(locale).data(vehicle.seatsEn) : vehicle.seats, luggage: en ? server(locale).data(vehicle.luggageEn) : vehicle.luggage, column: vehicle.rateColumn },
    rows,
    locale,
  );

  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description: en ? server(locale).data(vehicle.introEn) : vehicle.intro,
    image: `${site.url}${vehicle.hero}`,
    brand: { '@type': 'Brand', name: 'HTH Limousine' },
    ...(vehicle.from && {
      offers: {
        '@type': 'Offer',
        priceCurrency: 'VND',
        price: vehicle.from.amount,
        availability: 'https://schema.org/InStock',
        url: `${site.url}${paths.vehicle(locale, vehicle.slug)}`,
        seller: { '@type': 'Organization', name: site.legalName },
      },
    }),
  };

  return (
    <>
      <JsonLd locale={locale} data={breadcrumbLd(trail)} />
      <JsonLd locale={locale} data={productLd} />
      <JsonLd locale={locale} data={faqLd(faq)} />
      <Breadcrumbs trail={trail} locale={locale} />

      <div className="wrap" style={{ paddingTop: 22 }}>
        <div className={styles.detailHero}>
          <Image src={vehicle.hero} alt={isTranslated(locale) ? server(locale).text(vehicle.nameEn) : vehicle.heroAlt} width={1672} height={716} priority fetchPriority="high" sizes="100vw" />
        </div>
      </div>

      <section className="section--tight">
        <div className="wrap">
          <div className={pageStyles.split}>
            <div className={styles.detailIntro}>
              <div className="eyebrow">{en ? server(locale).data(vehicle.categoryEn) : vehicle.category}</div>
              <h1>{seoOverride(locale, trail[1].href).h1 ?? server(locale).data(pageHeading[locale === 'vi' ? 'vi' : 'en'])[slug] ?? name}</h1>
              <p>{en ? server(locale).data(vehicle.introEn) : vehicle.intro}</p>
            </div>

            <div className={styles.sidebar}>
              <Facts
                facts={[
                  { key: copy.facts.seats, value: en ? server(locale).data(vehicle.seatsEn) : vehicle.seats },
                  { key: copy.facts.luggage, value: en ? server(locale).data(vehicle.luggageEn) : vehicle.luggage },
                  {
                    key: vehicle.from ? (en ? server(locale).data(vehicle.from.labelEn) : vehicle.from.label) : c.price,
                    value: server(locale).text(priceText(vehicle, locale)),
                  },
                ]}
              />
              <div className={pageStyles.ctaActions}>
                <Link href={paths.booking(locale)} className="btn btn--gold">{c.bookThis}</Link>
                <a href={`tel:${site.phone.tel}`} className="btn btn--outline">{site.phone.display}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {vehicle.gallery.length > 0 ? (
        <section className="section--tight">
          <div className="wrap">
            <Gallery
              images={vehicle.gallery.map((image) => ({
                src: image.src,
                alt: en ? server(locale).data(image.altEn) : image.alt,
              }))}
            />
          </div>
        </section>
      ) : null}

      <section className="section section--alt section--rule-top">
        <div className="wrap">
          <div className="head">
            <div className="head-title">
              <h2>{rows.length > 0 ? c.ratesFor(name) : c.noRates}</h2>
            </div>
            <p className="u-lead">{rows.length > 0 ? c.ratesLead : vehicle.from ? c.noRatesLead(name) : c.quoteLead(name)}</p>
          </div>
          {rows.length > 0 ? (
            <RateTable
              rows={rows}
              only={vehicle.rateColumn}
              caption={c.ratesCaption(name)}
              note={c.ratesNote}
              locale={locale}
            />
          ) : null}
        </div>
      </section>

      {(en ? server(locale).data(vehicle.guideEn) : vehicle.guide)?.map((block) => (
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

      {relatedServices.length > 0 ? (
        <section className="section">
          <div className="wrap">
            <div className="head">
              <div className="head-title">
                <h2>{c.suits(name)}</h2>
              </div>
            </div>
            <LinkList
              items={relatedServices.map((service) => ({
                href: paths.service(locale, service.slug),
                label: service.h1,
              }))}
            />
          </div>
        </section>
      ) : null}

      <section className="section section--alt section--rule-top">
        <div className="wrap">
          <div className={pageStyles.split}>
            <h2>{c.faq(name)}</h2>
            <FaqList faq={faq} />
          </div>
        </div>
      </section>

      <RelatedGuides page={vehicle.slug} locale={locale} />

      <section className="section--tight">
        <div className="wrap">
          <CtaBand locale={locale} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <div className="head-title">
              <h2>{c.otherVehicles}</h2>
            </div>
            <p className="u-lead">
              <Link href={paths.fleet(locale)} className="tlink">{copy.cta.seeAllFleet}</Link>
            </p>
          </div>
          <div className={pageStyles.cards}>
            {related.map((other) => (
              <Link key={other.slug} href={paths.vehicle(locale, other.slug)} className={pageStyles.card}>
                <div className={pageStyles.cardMedia}>
                  <Image
                    src={other.hero}
                    alt={isTranslated(locale) ? server(locale).text(other.nameEn) : other.heroAlt}
                    width={1200}
                    height={900}
                    sizes="(max-width: 620px) 100vw, 33vw"
                  />
                </div>
                <span className="label">{en ? server(locale).data(other.categoryEn) : other.category}</span>
                <h3 className={pageStyles.cardName}>{en ? server(locale).data(other.nameEn) : other.name}</h3>
                <p className={pageStyles.cardMeta}>{en ? server(locale).data(other.seatsEn) : other.seats}</p>
                <div className={pageStyles.cardFoot}>
                  <span>{server(locale).text(priceText(other, locale))}</span>
                  <span className="tlink">{copy.cta.details}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
