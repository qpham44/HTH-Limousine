import Image from 'next/image';
import Link from 'next/link';
import BookingModule from '@/components/booking/BookingModule';
import GoogleMapEmbed from '@/components/site/GoogleMapEmbed';
import CountUp from '@/components/site/CountUp';
import InView from '@/components/site/InView';
import JourneyMap from '@/components/journey/JourneyMap';
import NightDayHero from '@/components/home/NightDayHero';
import { fleet } from '@/data/fleet';
import { featuredRates, rateColumns } from '@/data/rates';
import { formatVnd } from '@/lib/quote';
import { site } from '@/lib/site';
import { paths, t, type Locale } from '@/lib/i18n';
import styles from '@/app/(vi)/home.module.css';

const C = {
  vi: {
    // Two lines on a wide screen; non-breaking spaces keep "Thuê xe",
    // "Xe Du lịch" and "4–45 chỗ" together when a phone wraps them.
    h1: ['Dịch vụ Thuê xe Limousine', '& Xe Du lịch từ 4–45 chỗ'],
    meta: [
      { value: 15, suffix: '+', label: 'Năm kinh nghiệm' },
      { value: 6000, suffix: '+', label: 'Số hành trình' },
      { value: 40, suffix: '+', label: 'Đội ngũ xe' },
    ],
    fleetH2: 'Dòng xe',
    dcarH2: 'Đơn vị đầu tiên đưa D’Car Limousine vào khai thác tại Việt Nam',
    dcarBody: [
      'Tháng 3/2013, HTH hợp tác với hãng D’Car để lần đầu đưa dòng D’Car Limousine 10 chỗ vào chở khách tại Việt Nam: xe nâng cấp từ Ford Transit và Mercedes Sprinter 16 chỗ, giá thuê vừa túi tiền người Việt. Sau hơn 15 năm hoạt động và hơn 6.000 chuyến xe an toàn, mỗi chiếc xe của HTH vẫn được bố trí như một khoang hạng thương gia: đủ yên tĩnh để nghỉ, đủ rộng để làm việc.',
      'Khách của HTH có tập đoàn đa quốc gia, tổ chức quốc tế và nghệ sĩ nước ngoài: AmCham Vietnam, Unilever, Uber, Logitem, Asian Trails, và đoàn của DJ Hardwell khi biểu diễn tại Việt Nam. Nhờ xe đời mới, tài xế gắn bó lâu năm và lịch chạy đúng hẹn, HTH nhiều năm được Asian Trails cùng một số hãng lữ hành bình chọn là “Nhà cung cấp tiêu biểu của năm” (Supplier of the Year).',
    ],
    dcarClosing:
      'Sang thập kỷ thứ hai, HTH vẫn giữ cách làm từ ngày đầu: chăm chút từng chi tiết nhỏ, đón đúng giờ và theo sát lịch trình của Quý khách trên mọi cung đường.',
    partnersLabel: 'Đối tác và khách hàng của HTH',
    photoAlt: 'Đội ngũ HTH nhận bàn giao xe D’Car Limousine tại showroom D’Car',
    photoCaption: 'HTH nhận bàn giao xe D’Car Limousine.',
    milestoneAlt: 'Lễ bàn giao xe D’Car cho HTH trước nhà máy D’Car: hai Ford Transit D’Car và một Mercedes Sprinter D’Car',
    milestoneCaption: 'Lễ bàn giao lô xe D’Car đầu tiên cho HTH tại nhà máy D’Car ở Dĩ An, Bình Dương, tháng 3/2013.',
    cabinAlt: 'Khoang khách D’Car Limousine với ghế thương gia bọc da kem, màn hình và trần đèn',
    cabinCaption: 'Khoang khách D’Car Limousine: ghế thương gia, màn hình, trần đèn.',
    quote:
      'Hãng nâng cấp ôtô DCar bàn giao Mercedes Sprinter DCar Limited và hai chiếc Ford Transit DCar với nội thất như hạng thương gia cho công ty cổ phần Đầu tư Phát triển HTH.',
    quoteSource: 'VnExpress, 8/3/2013',
    quoteLink: 'Đọc bài “Nội thất ôtô đẳng cấp tại Việt Nam” →',
    pressLink: 'Xe Đời Sống: DCar bàn giao lô Transit DCar cho HTH →',
    dcarLink: 'Xem hai dòng D’Car →',
    ratesH2: 'Tuyến phổ biến, giá trọn gói',
    ratesLead:
      'Giá đã gồm xe, tài xế, nhiên liệu, phí cầu đường và bảo hiểm hành khách. Với tuyến ngoài bảng hoặc lịch trình nhiều ngày, Quý khách vui lòng liên hệ để nhận báo giá riêng.',
    ratesCaption: 'Đơn vị: đồng. Sáu tuyến được hỏi nhiều nhất.',
    ratesNote:
      'Cột BMW 5 Series tính theo mức 3.500.000₫ cho tám giờ, đã gồm tài xế. Lịch trình từ hai ngày trở lên không hợp với sedan bốn chỗ, nên chúng tôi báo giá riêng.',
    ratesAll: 'Xem bảng giá đầy đủ →',
    aboutH2: 'Mười lăm năm bền bỉ phía sau mỗi chuyến đi',
    aboutLead: (year: number) =>
      `HTH bắt đầu ở Sài Gòn năm ${year} với vài chiếc xe và một số điện thoại. Đến nay, chúng tôi đã chạy hơn 6.000 chuyến, có đội xe từ 4 đến 47 chỗ và điều phối viên trực suốt ngày đêm.`,
    points: [
      {
        title: 'Tài xế gắn bó lâu năm',
        body: 'Mặc đồng phục, quen quy trình đón khách quốc tế và nói được tiếng Anh khi cần.',
      },
      {
        title: 'Xe được kiểm tra trước mỗi chuyến',
        body: 'Bảo dưỡng theo lịch cố định, vệ sinh trước giờ đón. Nếu có sự cố dọc đường, điều phối viên cho xe khác tới ngay.',
      },
      {
        title: 'Linh hoạt khi lịch trình thay đổi',
        body: 'Chuyến bay trễ, thêm điểm dừng hay đổi lộ trình giữa chừng, điều phối viên đã nắm sẵn thông tin nên Quý khách không phải trình bày lại từ đầu.',
      },
    ],
    clientsH2: 'Khách hàng tiêu biểu của HTH',
    clientsLead:
      'Đoàn nghệ sĩ, phòng thương mại, doanh nghiệp sản xuất và hãng lữ hành quốc tế. Phần lớn quay lại vì cùng một lý do: xe chạy đúng lịch đã hẹn.',
    clients: [
      { name: 'DJ Hardwell', what: 'Đưa đón nghệ sĩ trong đêm diễn tại TP.HCM' },
      { name: 'Hà Anh Vũ', what: 'Xe riêng phục vụ siêu mẫu' },
      { name: 'AmCham', what: 'Đưa đón đoàn và sự kiện' },
      { name: 'Uber', what: 'Hợp đồng đưa đón doanh nghiệp' },
      { name: 'Unilever · Logitem', what: 'Tuyến đưa đón nhân viên và nhà máy' },
      { name: 'Asian Trails', what: 'Đoàn khách du lịch quốc tế' },
    ],
    clientsAll: 'Xem trang khách hàng →',
    contactH2: 'Liên hệ',
    officeName: 'Millennium, Bến Vân Đồn',
  },
  en: {
    h1: ['Limousine and coach hire,', '4 to 45 seats'],
    meta: [
      { value: 15, suffix: '+', label: 'Years on the road' },
      { value: 6000, suffix: '+', label: 'Trips completed' },
      { value: 40, suffix: '+', label: 'Vehicles' },
    ],
    fleetH2: 'The fleet',
    dcarH2: 'HTH: fifteen years setting the standard for chauffeured travel in Vietnam',
    dcarBody: [
      'In March 2013 HTH worked with D’Car to bring the 10-seat D’Car limousine into passenger service in Vietnam for the first time: Ford Transit and Mercedes Sprinter vans converted from sixteen seats, at a price Vietnamese travellers could afford. Fifteen years and more than 6,000 safe trips later, HTH provides more than a vehicle: a quiet, business-class space to rest or work on the road.',
      'That reputation rests on the trust of multinationals, international organisations and visiting artists, among them AmCham Vietnam, Unilever, Uber, Logitem and Asian Trails, and on events such as DJ Hardwell’s visit to Vietnam. Strict operating discipline, a young fleet and professional chauffeurs have earned HTH “Supplier of the Year” from Asian Trails and other leading tour operators, several years running.',
    ],
    dcarClosing:
      'In our second decade we still work the way we started: care over the small details, on time at every pickup, and close attention to your plans on every route.',
    partnersLabel: 'Partners and clients who have travelled with HTH',
    photoAlt: 'The HTH team taking delivery of D’Car limousines at the D’Car showroom',
    photoCaption: 'HTH taking delivery of D’Car limousines.',
    milestoneAlt: 'D’Car handing vehicles over to HTH outside the D’Car factory: two Ford Transit D’Car vans and a Mercedes Sprinter D’Car',
    milestoneCaption: 'D’Car hands its first batch to HTH at the D’Car factory in Di An, Binh Duong, March 2013.',
    cabinAlt: 'A D’Car limousine cabin with cream leather business-class seats, a screen and a lit ceiling',
    cabinCaption: 'Inside a D’Car limousine: business-class seats, a screen, a lit ceiling.',
    quote:
      'Car converter DCar handed over a Mercedes Sprinter DCar Limited and two Ford Transit DCar vans with business-class interiors to HTH Development Investment JSC.',
    quoteSource: 'VnExpress, 8 March 2013 (translated)',
    quoteLink: 'Read “Nội thất ôtô đẳng cấp tại Việt Nam” →',
    pressLink: 'Xe Đời Sống: DCar delivers a Transit DCar batch to HTH →',
    dcarLink: 'See both D’Car classes →',
    ratesH2: 'Popular routes, one all-in price',
    ratesLead:
      'Covering the car, chauffeur, fuel, tolls and passenger insurance. For a route outside the table or a longer itinerary, call for a separate quote.',
    ratesCaption: 'In Vietnamese dong. The six routes people ask about most.',
    ratesNote:
      'The BMW 5 Series column is built from HTH’s own figure of 3,500,000₫ for eight hours including the chauffeur. On trips of two days or more a four-seat sedan is the wrong car, so we quote those separately.',
    ratesAll: 'See the full rate table →',
    aboutH2: 'Fifteen years, mostly work nobody sees',
    aboutLead: (year: number) =>
      `HTH started in ${year} in Saigon with a handful of cars and one phone number. Today that is more than 6,000 trips, a fleet from 4 to 47 seats, and a dispatch desk staffed through the night.`,
    points: [
      {
        title: 'Chauffeurs who stay',
        body: 'Uniformed, used to receiving international guests, and English-speaking when a guest needs it.',
      },
      {
        title: 'Every car checked before it goes out',
        body: 'A fixed service schedule and a clean before each pickup. If something fails on the road, a replacement leaves immediately.',
      },
      {
        title: 'Plans change, and that is normal',
        body: 'A delayed flight, an added stop, a different road halfway. The coordinator absorbs it, and you never explain it twice.',
      },
    ],
    clientsH2: 'A few of the names that have travelled with us',
    clientsLead:
      'Artist parties, chambers of commerce, manufacturers and international tour operators. Most come back for the same reason: the schedule runs as agreed.',
    clients: [
      { name: 'DJ Hardwell', what: 'Artist transport, show in Ho Chi Minh City' },
      { name: 'Ha Anh Vu', what: 'Private car for the supermodel' },
      { name: 'AmCham', what: 'Delegation transfers and events' },
      { name: 'Uber', what: 'Corporate transport contract' },
      { name: 'Unilever · Logitem', what: 'Staff and factory routes' },
      { name: 'Asian Trails', what: 'Inbound tour groups' },
    ],
    clientsAll: 'See the clients page →',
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
];

export default function HomePage({ locale = 'vi' }: { locale?: Locale }) {
  const copy = t(locale);
  const c = C[locale];
  const en = locale === 'en';

  return (
    <>
      {/* Hero: the depot from dusk to daylight as the page scrolls ---------- */}
      <NightDayHero
        label={en ? 'HTH Limousine' : 'Giới thiệu HTH Limousine'}
        nightAlt={
          en
            ? 'The HTH Limousine fleet outside the depot at dusk: BMW 5 Series, Kia Carnival, Ford Transit, Hyundai Solati D’Car and a 45-seat Hyundai Universe coach'
            : 'Đội xe HTH Limousine xếp hàng trước xưởng lúc chạng vạng: BMW 5 Series, Kia Carnival, Ford Transit, Hyundai Solati D’Car và xe khách Hyundai Universe 45 chỗ'
        }
        clockLabel={en ? 'Dispatch on duty 24/7' : 'Điều phối viên trực 24/7'}
        cueLabel={en ? 'Scroll to book' : 'Cuộn xuống để đặt xe'}
        cueHref="#dat-xe"
        after={<BookingModule locale={locale} variant="overlay" />}
      >
        <div className={`wrap ${styles.heroCopy}`}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>
              <span className={styles.heroLine}>{c.h1[0]}</span> <span className={styles.heroLine}>{c.h1[1]}</span>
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

      {/* Fleet: all six in one row on a desktop screen ------------------------ */}
      <section className={`section section--alt section--rule-top ${styles.fleetSection}`}>
        <div className="wrap">
          <div className="head reveal">
            <div className="head-title">
              <h2>{c.fleetH2}</h2>
            </div>
          </div>
        </div>

        {/* Full width on a desktop screen, so each card sits under its vehicle
            in the hero photograph above (left to right, the same line-up). */}
        <div className={`wrap ${styles.fleetRow}`}>
          <div className={styles.fleet} data-stagger>
            {fleet.map((vehicle) => (
              <Link
                key={vehicle.slug}
                href={paths.vehicle(locale, vehicle.slug)}
                className={styles.card}
              >
                <div className={styles.cardMedia} data-parallax="6">
                  <Image
                    src={vehicle.hero}
                    alt={vehicle.heroAlt}
                    width={1200}
                    height={900}
                    sizes="(max-width: 620px) 100vw, (max-width: 1000px) 50vw, (max-width: 1179px) 33vw, 17vw"
                  />
                </div>
                <span className="label">{en ? vehicle.categoryEn : vehicle.category}</span>
                <h3 className={styles.cardName}>{en ? vehicle.nameEn : vehicle.name}</h3>
                <p className={styles.cardBlurb}>{en ? vehicle.blurbEn : vehicle.blurb}</p>
                <div className={styles.cardFoot}>
                  <span className={styles.cardPrice}>
                    {formatVnd(vehicle.from.amount, locale)}₫{' '}
                    <small>{en ? vehicle.from.labelEn : vehicle.from.label}</small>
                  </span>
                  <span className="u-quiet" style={{ fontSize: 13 }}>
                    {en ? vehicle.seatsEn : vehicle.seats}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About HTH: the one deliberate dark passage ----------------------------- */}
      <section className={`section section--dark ${styles.story}`} id="gioi-thieu">
        <div className="wrap">
          <div className={styles.storyGrid}>
            <div className={`${styles.storyText} reveal`}>
              <h2>{c.dcarH2}</h2>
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

          {/* March 2013: the first D'Car batch, as VnExpress reported it. */}
          <div className={styles.milestone}>
            <figure className={`${styles.storyFigure} reveal`}>
              <div className={styles.milestonePhoto}>
                <Image
                  src="/img/dcar-handover-2013.webp"
                  alt={c.milestoneAlt}
                  width={1376}
                  height={768}
                  sizes="(max-width: 900px) 100vw, 58vw"
                />
              </div>
              <figcaption className={styles.storyCaption}>{c.milestoneCaption}</figcaption>
            </figure>

            <div className={`${styles.milestoneSide} reveal`}>
              <figure className={styles.storyFigure}>
                <div className={styles.cabinPhoto}>
                  <Image src="/img/dcar-cabin-interior.webp" alt={c.cabinAlt} width={489} height={274} sizes="(max-width: 900px) 100vw, 489px" />
                </div>
                <figcaption className={styles.storyCaption}>{c.cabinCaption}</figcaption>
              </figure>
              <blockquote className={styles.storyQuote} cite="https://vnexpress.net/noi-that-oto-dang-cap-tai-viet-nam-2432281.html">
                <p>“{c.quote}”</p>
                <footer>
                  {c.quoteSource}
                  <a
                    href="https://vnexpress.net/noi-that-oto-dang-cap-tai-viet-nam-2432281.html"
                    target="_blank"
                    rel="noopener"
                    className="tlink tlink--onDark"
                  >
                    {c.quoteLink}
                  </a>
                  <a
                    href="https://xedoisong.vn/xuat-xuong-lo-xe-ford-transit-dcar-nang-cap-xa-hoa-mung-xuan-giap-ngo"
                    target="_blank"
                    rel="noopener"
                    className="tlink tlink--onDark"
                  >
                    {c.pressLink}
                  </a>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>

        <div className={styles.partners} aria-label={c.partnersLabel} role="region">
          <div className={`wrap ${styles.partnersLabel}`}>
            <span className="label">{c.partnersLabel}</span>
          </div>
          <div className={styles.marquee}>
            {[0, 1].map((copyIndex) => (
              <ul key={copyIndex} className={styles.marqueeTrack} aria-hidden={copyIndex === 1}>
                {partners.map((p) => (
                  <li key={p.id}>
                    <Image src={`/img/partners/${p.id}.png`} alt={copyIndex === 0 ? p.name : ''} width={p.w} height={p.h} style={{ height: p.display, width: 'auto' }} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <div className="wrap">
          <div className={`${styles.storyClosing} reveal`}>
            <p>{c.dcarClosing}</p>
            <Link href={paths.fleet(locale)} className="tlink tlink--onDark">{c.dcarLink}</Link>
          </div>
        </div>
      </section>

      {/* Rates --------------------------------------------------------------- */}
      <section className="section">
        <div className="wrap">
          <div className="head reveal">
            <div className="head-title">
              <h2>{c.ratesH2}</h2>
            </div>
            <p className="u-lead">{c.ratesLead}</p>
          </div>

          <div className={`${styles.rateTableWrap} reveal`}>
            <table className={styles.rateTable}>
              <caption
                className="u-quiet"
                style={{ captionSide: 'bottom', textAlign: 'left', padding: '14px 18px', fontSize: 13 }}
              >
                {c.ratesCaption}
              </caption>
              <thead>
                <tr>
                  <th scope="col">{copy.rates.route}</th>
                  {rateColumns.map((column) => (
                    <th key={column.key} scope="col" style={{ textAlign: 'right' }}>
                      {column.short}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {featuredRates.map((row) => (
                  <tr key={`${row.route}-${row.duration}`}>
                    <th scope="row" className={styles.rateRoute} style={{ fontWeight: 400 }}>
                      {en ? row.routeEn : row.route}
                      <div className={styles.rateDur}>{en ? row.durationEn : row.duration}</div>
                    </th>
                    {rateColumns.map((column) => {
                      const value = row.prices[column.key];
                      return (
                        <td key={column.key}>
                          {value === null ? copy.rates.onRequest : formatVnd(value, locale)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.rateNote}>{c.ratesNote}</p>
          <p style={{ marginTop: 18 }}>
            <Link href={paths.rates(locale)} className="tlink">{c.ratesAll}</Link>
          </p>
        </div>
      </section>

      {/* About ---------------------------------------------------------------- */}
      <section className="section section--alt section--rule-top">
        <div className="wrap">
          <div className={styles.about}>
            <div className="stack stack-20 reveal">
              <h2>{c.aboutH2}</h2>
              <p className="u-lead">{c.aboutLead(site.foundedYear)}</p>

              <div className={styles.aboutPoints}>
                {c.points.map((point) => (
                  <div key={point.title} className={styles.point}>
                    <span className={styles.pointRule} aria-hidden="true" />
                    <h3 className={styles.pointTitle}>{point.title}</h3>
                    <p>{point.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className={`${styles.aboutMedia} reveal`}>
              <figure className={styles.aboutWide}>
                <Image
                  src="/img/universe-fleet.webp"
                  alt="Đội xe khách Hyundai Universe của HTH xếp hàng chờ đón đoàn trước nhà ga"
                  width={1672}
                  height={941}
                  sizes="(max-width: 900px) 100vw, 44vw"
                />
              </figure>
              <figure className={styles.aboutSquare}>
                <Image
                  src="/img/solati-luggage.webp"
                  alt="Khoang hành lý phía sau xe Solati D’Car xếp năm vali nhôm và hai túi xách"
                  width={1760}
                  height={894}
                  sizes="(max-width: 900px) 50vw, 22vw"
                />
              </figure>
              <figure className={styles.aboutSquare}>
                <Image
                  src="/img/carnival-hotel.webp"
                  alt="Kia Carnival của HTH chờ khách trước lối vào khách sạn"
                  width={1448}
                  height={1086}
                  sizes="(max-width: 900px) 50vw, 22vw"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Clients ---------------------------------------------------------------- */}
      <section className="section">
        <div className="wrap">
          <div className="head reveal">
            <div className="head-title">
              <h2>{c.clientsH2}</h2>
            </div>
            <p className="u-lead">{c.clientsLead}</p>
          </div>

          <div className={`${styles.clients} reveal`}>
            {c.clients.map((client) => (
              <div key={client.name} className={styles.client}>
                <span className={styles.clientName}>{client.name}</span>
                <span className={styles.clientWhat}>{client.what}</span>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 22 }}>
            <Link href={paths.clients(locale)} className="tlink">{c.clientsAll}</Link>
          </p>
        </div>
      </section>

      {/* Destinations: where HTH goes from Saigon ------------------------- */}
      <section className="section section--alt section--rule-top" id="diem-den">
        <JourneyMap locale={locale} />
      </section>

      {/* Contact ----------------------------------------------------------------- */}
      <section className="section section--alt section--rule-top">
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
