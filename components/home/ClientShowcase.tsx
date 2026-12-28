import { server } from '@/lib/translations.server';
import Image from 'next/image';
import type { Locale } from '@/lib/i18n';
import styles from './ClientShowcase.module.css';

/**
 * Notable clients, after Vacheron Constantin's collection row: one ivory card
 * per guest, the photograph on top, the name beneath, and their words where
 * we have them. Business clients follow as a wall of logos.
 *
 * Sources: "khách hàng tiêu biểu" folder (December 2026). Testimonials are
 * quoted as the clients gave them; the Greg Norman card quotes Jeff Puchaski
 * of ForeGolf Asia, who organised that trip.
 */

type Text = { vi: string; en: string };
type Vip = {
  id: string;
  src: string;
  w: number;
  h: number;
  pos?: string;
  name: Text;
  role: Text;
  quote?: Text;
  by?: Text;
  alt: Text;
};

const VIPS: Vip[] = [
  {
    id: 'hardwell',
    src: '/img/clients/hardwell.webp',
    w: 1200,
    h: 896,
    pos: '60% 50%',
    name: { vi: 'DJ Hardwell', en: 'DJ Hardwell' },
    role: { vi: 'I AM Hardwell – World Tour in Vietnam', en: 'I AM Hardwell – World Tour in Vietnam' },
    alt: { vi: 'Xe Ford Transit HTH Limousine phục vụ tour I AM Hardwell tại Việt Nam', en: 'An HTH Limousine Ford Transit for the I AM Hardwell tour in Vietnam' },
  },
  {
    id: 'greg-norman',
    src: '/img/clients/greg-norman.webp',
    w: 461,
    h: 432,
    pos: '55% 30%',
    name: { vi: 'Greg Norman', en: 'Greg Norman' },
    role: { vi: 'Huyền thoại golf, đi xe HTH Limousine 7 chỗ tại Hồ Tràm', en: 'Golf legend, in the HTH Limousine seven-seater at Ho Tram' },
    quote: { vi: 'Lái xe và xe của HTH rất tuyệt. Rất đáng giá.', en: 'HTH’s drivers and cars are excellent. Very good value.' },
    by: { vi: 'Ông Jeff Puchaski, CEO ForeGolf Asia', en: 'Jeff Puchaski, CEO, ForeGolf Asia (translated)' },
    alt: { vi: 'Greg Norman tại sân golf The Bluffs Hồ Tràm', en: 'Greg Norman at The Bluffs, Ho Tram' },
  },
  {
    id: 'ha-anh-vu',
    src: '/img/clients/ha-anh-vu.webp',
    w: 508,
    h: 646,
    pos: '50% 35%',
    name: { vi: 'Hà Anh Vũ', en: 'Ha Anh Vu' },
    role: { vi: 'Siêu mẫu, đi xe HTH Limousine tới sân golf The Bluffs Hồ Tràm', en: 'Supermodel, driven by HTH Limousine to The Bluffs golf course, Ho Tram' },
    alt: { vi: 'Siêu mẫu Hà Anh Vũ trong khoang xe HTH Limousine', en: 'Supermodel Ha Anh Vu in an HTH Limousine cabin' },
  },
  {
    id: 'amanda',
    src: '/img/clients/amanda.webp',
    w: 765,
    h: 424,
    pos: '45% 50%',
    name: { vi: 'Bà Amanda', en: 'Mrs Amanda' },
    role: { vi: 'Khu villa Thảo Điền, Quận 2, TP.HCM', en: 'Thao Dien villas, District 2, Ho Chi Minh City' },
    quote: {
      vi: 'Cảm ơn HTH vì con tôi đã có một sinh nhật ý nghĩa ở Hồ Tràm. Lái xe xuất sắc, hành trình êm ái và rất đáng giá.',
      en: 'Thank you for a fantastic arrangement for my son’s birthday in Ho Tram. Excellent driver, cool ride and great value!',
    },
    alt: { vi: 'Các cậu bé trong khoang xe HTH Limousine trên đường đi Hồ Tràm', en: 'Boys in an HTH Limousine cabin on the way to Ho Tram' },
  },
  {
    id: 'asian-trails',
    src: '/img/clients/asian-trails-award.webp',
    w: 284,
    h: 478,
    pos: '50% 40%',
    name: { vi: 'Asian Trails Vietnam', en: 'Asian Trails Vietnam' },
    role: { vi: 'Kỷ niệm chương trao cho HTH năm 2013', en: 'Award presented to HTH, 2013' },
    quote: {
      vi: 'Ban lãnh đạo Asian Trails Vietnam ghi nhận dịch vụ đáng tin cậy, chất lượng cao và sự hợp tác suôn sẻ của HTH trong năm 2013.',
      en: 'The management of Asian Trails Vietnam are pleased to reward your reliable, high quality services and smooth cooperation during 2013.',
    },
    by: { vi: 'Dịch từ dòng chữ trên kỷ niệm chương', en: 'The inscription on the award' },
    alt: { vi: 'Kỷ niệm chương pha lê Asian Trails trao cho Công ty HTH', en: 'Asian Trails crystal award to Company HTH' },
  },
];

const LOGOS: { id: string; name: string; w: number; h: number }[] = [
  { id: 'intercontinental', name: 'InterContinental Hotels & Resorts', w: 228, h: 115 },
  { id: 'pullman', name: 'Pullman Hotels and Resorts', w: 238, h: 69 },
  { id: 'the-grand', name: 'The Grand Ho Tram Strip', w: 250, h: 69 },
  { id: 'the-bluffs', name: 'The Bluffs Ho Tram Strip', w: 188, h: 72 },
  { id: 'amcham', name: 'AmCham Vietnam', w: 111, h: 112 },
  { id: 'asian-trails', name: 'Asian Trails', w: 272, h: 94 },
  { id: 'exo-travel', name: 'EXO Travel', w: 189, h: 75 },
  { id: 'vidotour', name: 'Vidotour Indochina Travel', w: 227, h: 59 },
  { id: 'senvang', name: 'Sen Vàng', w: 227, h: 99 },
  { id: 'aurora-travel', name: 'Aurora Travel', w: 111, h: 93 },
  { id: 'hg-travel', name: 'HG Travel', w: 140, h: 92 },
  { id: 'hong-kong-stag', name: 'Hong Kong Stag', w: 118, h: 102 },
];

const C = {
  vi: {
    h2: 'Khách hàng tiêu biểu',
    lead: 'Từ gia đình đi nghỉ đến các đoàn khách quốc tế, mỗi chuyến xe của HTH đều bắt đầu từ một giờ hẹn. Dưới đây là một số chuyến đi chúng tôi từng phục vụ.',
    logos: 'Khách hàng doanh nghiệp',
  },
  en: {
    h2: 'Notable clients',
    lead: 'Artists, sportsmen, families and international tour operators have travelled with HTH. Most come back for the same reason: the car runs to the time agreed.',
    logos: 'Business clients',
  },
} as const;

export default function ClientShowcase({ locale = 'vi', more }: { locale?: Locale; more?: React.ReactNode }) {
  const c = server(locale).data(C[locale === 'vi' ? 'vi' : 'en']);
  return (
    <section className={styles.section} id="khach-hang" aria-labelledby="clients-title">
      <div className="wrap">
        <header className={`${styles.head} reveal`}>
          <h2 id="clients-title">{c.h2}</h2>
          <p>{c.lead}</p>
        </header>

        <ul className={styles.cards} data-stagger>
          {VIPS.map((v) => (
            <li key={v.id} className={styles.card}>
              <div className={styles.photo}>
                <Image
                  src={v.src}
                  alt={server(locale).data(v.alt[locale === 'vi' ? 'vi' : 'en'])}
                  width={v.w}
                  height={v.h}
                  sizes="(max-width: 640px) 86vw, (max-width: 1100px) 45vw, 20vw"
                  style={{ objectPosition: v.pos ?? '50% 50%' }}
                />
              </div>
              <div className={styles.body}>
                <h3 className={styles.name}>{server(locale).data(v.name[locale === 'vi' ? 'vi' : 'en'])}</h3>
                <p className={styles.role}>{server(locale).data(v.role[locale === 'vi' ? 'vi' : 'en'])}</p>
                {v.quote ? (
                  <blockquote className={styles.quote}>
                    <p>“{server(locale).data(v.quote[locale === 'vi' ? 'vi' : 'en'])}”</p>
                    {v.by ? <footer>{server(locale).data(v.by[locale === 'vi' ? 'vi' : 'en'])}</footer> : null}
                  </blockquote>
                ) : null}
              </div>
            </li>
          ))}
        </ul>

        <div className={styles.logosHead}>
          <span className={styles.logosLabel}>{c.logos}</span>
        </div>
        <ul className={styles.logos} aria-label={c.logos}>
          {LOGOS.map((l) => (
            <li key={l.id} className={styles.logo}>
              <Image src={`/img/clients/logos/${l.id}.webp`} alt={l.name} width={l.w} height={l.h} sizes="160px" />
            </li>
          ))}
        </ul>

        {more ? <div className={styles.more}>{more}</div> : null}
      </div>
    </section>
  );
}
