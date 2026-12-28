import { server, copyForLocale, seoOverride } from '@/lib/translations.server';
import Image from 'next/image';
import Link from 'next/link';
import BookingModule from '@/components/booking/BookingModule';
import GoogleMapEmbed from '@/components/site/GoogleMapEmbed';
import CountUp from '@/components/site/CountUp';
import InView from '@/components/site/InView';
import JourneyMap from '@/components/journey/JourneyMap';
import ClientShowcase from '@/components/home/ClientShowcase';
import Timeline from '@/components/home/Timeline';
import GuidesShelf from '@/components/home/GuidesShelf';
import RatesBoard from '@/components/home/RatesBoard';
import NightDayHero from '@/components/home/NightDayHero';
import { LocalShowroom } from '@/components/pages/FleetPages';
import { featuredRates } from '@/data/rates';
import { formatVnd } from '@/lib/quote';
import { site } from '@/lib/site';
import { paths, type Locale } from '@/lib/i18n';
import styles from '@/app/(vi)/home.module.css';

const C = {
  vi: {
    // Two lines on a wide screen; non-breaking spaces keep "Thuê xe",
    // "xe du lịch" and "4 đến 45 chỗ" together when a phone wraps them.
    h1: ['Thuê xe limousine và xe du lịch', 'từ 4 đến 45 chỗ tại TP.HCM'],
    meta: [
      { value: 15, suffix: '+', label: 'Năm kinh nghiệm' },
      { value: 6000, suffix: '+', label: 'Chuyến xe đã phục vụ' },
      { value: 40, suffix: '+', label: 'Xe đang hoạt động' },
    ],
    fleetH2: 'Các dòng xe',
    dcarH2: 'HTH đưa D’Car Limousine vào phục vụ hành khách tại Việt Nam từ năm 2013',
    dcarSource: 'VnExpress, 8/3/2013',
    dcarBody: [
      'Tháng 3/2013, HTH cùng D’Car cải tạo khoang khách của Ford Transit và Mercedes Sprinter. Từ xe 16 chỗ, hai dòng xe này được bố trí lại với 10 chỗ ngồi, dành thêm không gian cho từng hành khách. Đó là những chiếc D’Car Limousine đầu tiên HTH đưa vào phục vụ tại Việt Nam.',
      'HTH từng đưa đón khách của Unilever, Uber, Logitem, Asian Trails và đoàn của DJ Hardwell trong chuyến lưu diễn tại Việt Nam. Asian Trails cùng một số hãng lữ hành đã nhiều lần bình chọn HTH là “Nhà cung cấp tiêu biểu của năm”.',
    ],
    partnersLabel: 'Khách hàng và đối tác',
    photoAlt: 'Đội ngũ HTH nhận bàn giao xe D’Car Limousine tại showroom D’Car',
    photoCaption: 'HTH nhận bàn giao xe D’Car Limousine.',
    ratesH2: 'Giá thuê xe trên các tuyến thường đi',
    ratesLead:
      'Giá thuê đã bao gồm xe, tài xế, nhiên liệu, phí cầu đường và bảo hiểm hành khách. Giá các tuyến khác và gói nhiều ngày nằm trong bảng đầy đủ.',
    ratesCaption: 'Đơn vị: đồng. Sáu tuyến được hỏi nhiều nhất.',
    ratesNote:
      'BMW 5 Series chở tối đa 3 khách và 2 vali lớn. Nếu đoàn đông hơn hoặc nhiều hành lý, bạn nên xem Kia Carnival hoặc các dòng D’Car.',
    ratesAll: 'Tra giá các tuyến khác →',
    contactH2: 'Liên hệ',
    officeName: 'Millennium, Bến Vân Đồn',
  },
  en: {
    h1: ['Limousine, 4-45 seaters', 'rental services'],
    meta: [
      { value: 15, suffix: '+', label: 'Years on the road' },
      { value: 6000, suffix: '+', label: 'Trips completed' },
      { value: 40, suffix: '+', label: 'Vehicles' },
    ],
    fleetH2: 'The fleet',
    dcarH2: 'HTH: fifteen years setting the standard for chauffeured travel in Vietnam',
    dcarSource: 'VnExpress, 8 March 2013',
    dcarBody: [
      'In March 2013 HTH worked with D’Car to bring the 10-seat D’Car limousine into passenger service in Vietnam for the first time: Ford Transit and Mercedes Sprinter vans converted from sixteen seats, at a price Vietnamese travellers could afford. Fifteen years and more than 6,000 safe trips later, HTH provides more than a vehicle: a quiet, business-class space to rest or work on the road.',
      'That reputation rests on the trust of multinationals, international organisations and visiting artists, among them AmCham Vietnam, Unilever, Uber, Logitem and Asian Trails, and on events such as DJ Hardwell’s visit to Vietnam. Strict operating discipline, a young fleet and professional chauffeurs have earned HTH “Supplier of the Year” from Asian Trails and other leading tour operators, several years running.',
    ],
    partnersLabel: 'Partners and clients who have travelled with HTH',
    photoAlt: 'The HTH team taking delivery of D’Car limousines at the D’Car showroom',
    photoCaption: 'HTH taking delivery of D’Car limousines.',
    ratesH2: 'Popular routes, one all-in price',
    ratesLead:
      'Covering the car, chauffeur, fuel, tolls and passenger insurance. Other routes and multi-day packages are in the full table.',
    ratesCaption: 'In Vietnamese dong. The six routes people ask about most.',
    ratesNote:
      'The BMW 5 Series takes up to three passengers and two large cases. For a bigger group or more luggage, look at the Kia Carnival or the D’Car limousines.',
    ratesAll: 'See the full rate table →',
    contactH2: 'Contact',
    officeName: 'Millennium, Ben Van Don',
  },
} as const;

/** Logos supplied by HTH, recoloured by scripts/partner-logos.py. `display` is the rendered height in px. */
const partners = [
  { id: 'amcham', name: 'AmCham Vietnam', w: 520, h: 115, display: 34 },
  { id: 'asian-trails', name: 'Asian Trails', w: 400, h: 128, display: 38 },
  { id: 'uber', name: 'Uber', w: 403, h: 140, display: 26 },
  { id: 'logitem', name: 'Logitem Vietnam', w: 498, h: 90, display: 30 },
  { id: 'hardwell', name: 'Hardwell', w: 400, h: 81, display: 24 },
  { id: 'saigontourist', name: 'Saigontourist', w: 192, h: 140, display: 46 },
  { id: 'vietravel', name: 'Vietravel', w: 520, h: 98, display: 30 },
  { id: 'datviet', name: 'Đất Việt Tour', w: 139, h: 140, display: 46 },
  // Cut from HTH's client sheet by scripts/client-logos.py.
  { id: 'intercontinental', name: 'InterContinental Hotels & Resorts', w: 216, h: 103, display: 46 },
  { id: 'thegrand', name: 'The Grand Ho Tram Strip', w: 238, h: 57, display: 34 },
  { id: 'pullman', name: 'Pullman Hotels and Resorts', w: 229, h: 57, display: 32 },
  { id: 'thebluffs', name: 'The Bluffs Ho Tram Strip', w: 176, h: 60, display: 38 },
  { id: 'senvang', name: 'Sen Vàng Travel', w: 215, h: 88, display: 40 },
  { id: 'exotravel', name: 'EXO Travel', w: 177, h: 62, display: 36 },
  { id: 'hongkongstag', name: 'Hong Kong Stag', w: 104, h: 90, display: 46 },
  { id: 'hgtravel', name: 'HG Travel', w: 127, h: 80, display: 42 },
  { id: 'auroratravel', name: 'Aurora Travel', w: 98, h: 82, display: 46 },
  { id: 'vidotour', name: 'Vidotour Indochina Travel', w: 215, h: 47, display: 30 },
];

/** Passes of the logos per marquee track: enough that one track outruns a 4K screen. */
const PASSES = 2;
/** Seconds per logo, so adding logos never speeds the strip up. */
const SECONDS_PER_LOGO = 5.75;

export default function HomePage({ locale = 'vi' }: { locale?: Locale }) {
  const copy = copyForLocale(locale);
  const c = server(locale).data(C[locale === 'vi' ? 'vi' : 'en']);
  const en = locale !== 'vi';

  return (
    <>
      {/* Hero: the depot from dusk to daylight as the page scrolls ---------- */}
      <NightDayHero
        label={en ? server(locale).text('HTH Limousine') : 'Giới thiệu HTH Limousine'}
        imageAlt={
          en
            ? server(locale).data('The HTH Limousine fleet outside the depot in the afternoon: BMW 5 Series, Kia Carnival, Ford Transit, Hyundai Solati D’Car and a 45-seat Hyundai Universe coach')
            : 'Đội xe HTH Limousine xếp hàng trước xưởng vào buổi chiều: BMW 5 Series, Kia Carnival, Ford Transit, Hyundai Solati D’Car và xe khách Hyundai Universe 45 chỗ'
        }
        clockLabel={en ? server(locale).text('Dispatch on duty 24/7') : 'Hỗ trợ đặt xe 24/7'}
        cueHref="#dat-xe"
        actionLabel={en ? server(locale).text('Book and get a quote') : 'Nhận báo giá chuyến đi'}
        phoneIntro={
          en
            ? server(locale).data({ line: 'HTH Limousine\nCars with a driver in Saigon', hint: 'Scroll to open the door', alt: 'A black Hyundai Solati D’Car limousine arrives at a hotel and opens its side door' })
            : { line: 'HTH Limousine\nThuê xe có tài xế tại TP.HCM', hint: 'Kéo xuống để mở cửa xe', alt: 'Xe Hyundai Solati D’Car Limousine màu đen vào sảnh khách sạn và mở cửa hông' }
        }
        after={<BookingModule locale={locale} variant="overlay" />}
      >
        <div className={`wrap ${styles.heroCopy}`}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>
              {seoOverride(locale, '/').h1 ?? <><span className={styles.heroLine}>{c.h1[0]}</span> <span className={styles.heroLine}>{c.h1[1]}</span></>}
            </h1>
          </div>
          <div className={styles.heroFacts}>
            <dl className={styles.heroStats}>
              {c.meta.map((item, i) => (
                <div key={item.label} className={styles.heroStat}>
                  <dt>{item.label}</dt>
                  <dd>
                    <CountUp value={item.value} locale={locale} delay={250 + i * 180} />
                    <span className={styles.heroStatSuffix}>{item.suffix}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </NightDayHero>

      {/* Fleet: the video showroom ------------------------------------------- */}
      <section className={`section section--alt section--rule-top`}>
        <div className="wrap">
          <div className="head reveal">
            <div className="head-title">
              <h2>{c.fleetH2}</h2>
            </div>
          </div>
        </div>

        {/* The same film showroom as the fleet page. */}
        <div className={`${styles.showWrap} reveal`}>
          <LocalShowroom locale={locale} />
        </div>
      </section>

      {/* About HTH: the one deliberate dark passage ----------------------------- */}
      <section className={`section ${styles.story}`} id="gioi-thieu">
        <div className="wrap">
          <div className={styles.storyGrid}>
            <div className={`${styles.storyText} reveal`}>
              <h2>{c.dcarH2}</h2>
              {/* The 2013 press report of the first D’Car limousines (also in the timeline). */}
              <a
                className={styles.storySource}
                href="https://vnexpress.net/noi-that-oto-dang-cap-tai-viet-nam-2432281.html"
                target="_blank"
                rel="noopener noreferrer"
              >
                {c.dcarSource} <span aria-hidden="true">→</span>
              </a>
              {c.dcarBody.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>

            <figure className={`${styles.storyFigure} reveal`}>
              <div className={styles.storyPhoto} data-parallax="8">
                <Image
                  src="/img/hth-dcar-handover.webp"
                  alt={c.photoAlt}
                  width={1238}
                  height={1135}
                  sizes="(max-width: 900px) 100vw, 42vw"
                />
              </div>
              <figcaption className={styles.storyCaption}>{c.photoCaption}</figcaption>
            </figure>
          </div>

        </div>

        {/* HTH from 2011 to 2026, under the D'Car story: full width, its own scroll. */}
        <Timeline locale={locale} />

        <div className={styles.partners} aria-label={c.partnersLabel} role="region">
          <div className={`wrap ${styles.partnersLabel}`}>
            <span className="label">{c.partnersLabel}</span>
          </div>
          {/* Each track holds the logos PASSES times so one track is always wider
              than the screen; two tracks then loop with no gap. */}
          <div className={styles.marquee}>
            {[0, 1].map((copyIndex) => (
              <ul
                key={copyIndex}
                className={styles.marqueeTrack}
                aria-hidden={copyIndex === 1}
                style={{ animationDuration: `${partners.length * PASSES * SECONDS_PER_LOGO}s` }}
              >
                {Array.from({ length: PASSES }, (_, rep) => rep).flatMap((rep) =>
                  partners.map((p) => (
                    <li key={`${rep}-${p.id}`} data-dup={rep > 0 ? '' : undefined}>
                      <Image src={`/img/partners/${p.id}.png`} alt={copyIndex === 0 && rep === 0 ? server(locale).text(p.name) : ''} width={p.w} height={p.h} style={{ height: p.display, width: 'auto' }} />
                    </li>
                  )),
                )}
              </ul>
            ))}
          </div>
        </div>

      </section>

      {/* Rates --------------------------------------------------------------- */}
      <section id="tuyen-pho-bien" className={`section ${styles.wide} ${styles.ratesLight}`}>
        <div className="wrap">
          <div className="head reveal">
            <div className="head-title">
              <h2 tabIndex={-1}>{c.ratesH2}</h2>
            </div>
            <p className="u-lead">{c.ratesLead}</p>
          </div>

          <div className="reveal">
            <RatesBoard
              rows={featuredRates}
              locale={locale}
              routeLabel={copy.rates.route}
              onRequest={copy.rates.onRequest}
              caption={c.ratesCaption}
              pickLabel={en ? server(locale).text('Choose a vehicle') : 'Chọn dòng xe'}
            />
          </div>
          <p className={styles.rateNote}>{c.ratesNote}</p>
          <p style={{ marginTop: 18 }}>
            <Link href={paths.rates(locale)} className="tlink">{c.ratesAll}</Link>
          </p>
        </div>
      </section>

      {/* Travel guides ------------------------------------------------------ */}
      <GuidesShelf locale={locale} />

      {/* Clients: VIP cards and business logos ---------------------------------- */}
      <ClientShowcase locale={locale} />

      {/* Destinations: where HTH goes from Saigon ------------------------- */}
      <section className="section section--alt section--rule-top" id="diem-den">
        <JourneyMap locale={locale} />
      </section>

      {/* Contact ----------------------------------------------------------------- */}
      <section className={`section section--alt section--rule-top ${styles.wide}`}>
        <div className="wrap">
          <div className={styles.contact}>
            <div className="stack stack-28 reveal">
              <div className="stack stack-20">
                <h2>{c.contactH2}</h2>
              </div>

              <div>
                <div className={styles.detail}>
                  <span className={styles.detailKey}>{copy.contactLabels.hotline}</span>
                  <a href={`tel:${site.phone.tel}`} className={styles.detailPhone}>
                    {site.phone.display}
                  </a>
                </div>
                <div className={styles.detail}>
                  <span className={styles.detailKey}>{copy.contactLabels.office}</span>
                  <p className={styles.detailValue}>
                    {site.address.line}
                    <br />
                    {site.address.ward}, {site.address.city}
                  </p>
                </div>
                <div className={styles.detail}>
                  <span className={styles.detailKey}>{copy.contactLabels.email}</span>
                  <a href={`mailto:${site.email}`} className={styles.detailValue}>{site.email}</a>
                </div>
                <div className={styles.detail}>
                  <span className={styles.detailKey}>{copy.contactLabels.messaging}</span>
                  <div className={styles.channels}>
                    <a className={styles.channel} href={site.phone.zalo} target="_blank" rel="noopener">Zalo</a>
                    <a className={styles.channel} href={site.phone.whatsapp} target="_blank" rel="noopener">WhatsApp</a>
                    <a className={styles.channel} href={site.phone.messenger} target="_blank" rel="noopener">Messenger</a>
                  </div>
                </div>
              </div>
            </div>

            <div className={`${styles.officeCard} reveal`}>
              <div className={styles.officeMap}>
                <InView>
                  <GoogleMapEmbed locale={locale} title={copy.contactLabels.headOffice} />
                </InView>
              </div>
              <div className={styles.officeFoot}>
                <div>
                  <div className="label" style={{ marginBottom: 7 }}>{copy.contactLabels.headOffice}</div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 600, lineHeight: 1.4 }}>
                    {c.officeName}
                  </div>
                </div>
                <a href={site.address.mapsUrl} target="_blank" rel="noopener" className="tlink">
                  {copy.contactLabels.openMap}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
