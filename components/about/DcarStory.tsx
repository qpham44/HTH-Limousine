import Image from 'next/image';
import { server } from '@/lib/translations.server';
import type { Locale } from '@/lib/i18n';
import styles from './DcarStory.module.css';

/** The first D’Car limousines, March 2013: the story, the press report and the handover photo. */
const COPY = {
  vi: {
    h2: 'HTH đưa D’Car Limousine vào phục vụ hành khách tại Việt Nam từ năm 2013',
    source: 'VnExpress, 8/3/2013',
    body: [
      'Tháng 3/2013, HTH cùng D’Car cải tạo khoang khách của Ford Transit và Mercedes Sprinter. Từ xe 16 chỗ, hai dòng xe này được bố trí lại với 10 chỗ ngồi, dành thêm không gian cho từng hành khách. Đó là những chiếc D’Car Limousine đầu tiên HTH đưa vào phục vụ tại Việt Nam.',
      'HTH từng đưa đón khách của Unilever, Uber, Logitem, Asian Trails và đoàn của DJ Hardwell trong chuyến lưu diễn tại Việt Nam. Asian Trails cùng một số hãng lữ hành đã nhiều lần bình chọn HTH là “Nhà cung cấp tiêu biểu của năm”.',
    ],
    photoAlt: 'Đội ngũ HTH nhận bàn giao xe D’Car Limousine tại showroom D’Car',
    photoCaption: 'HTH nhận bàn giao xe D’Car Limousine.',
  },
  en: {
    h2: 'HTH: fifteen years setting the standard for chauffeured travel in Vietnam',
    source: 'VnExpress, 8 March 2013',
    body: [
      'In March 2013 HTH worked with D’Car to bring the 10-seat D’Car limousine into passenger service in Vietnam for the first time: Ford Transit and Mercedes Sprinter vans converted from sixteen seats, at a price Vietnamese travellers could afford. Fifteen years and more than 6,000 safe trips later, HTH provides more than a vehicle: a quiet, business-class space to rest or work on the road.',
      'That reputation rests on the trust of multinationals, international organisations and visiting artists, among them AmCham Vietnam, Unilever, Uber, Logitem and Asian Trails, and on events such as DJ Hardwell’s visit to Vietnam. Strict operating discipline, a young fleet and professional chauffeurs have earned HTH “Supplier of the Year” from Asian Trails and other leading tour operators, several years running.',
    ],
    photoAlt: 'The HTH team taking delivery of D’Car limousines at the D’Car showroom',
    photoCaption: 'HTH taking delivery of D’Car limousines.',
  },
} as const;

export default function DcarStory({ locale = 'vi' }: { locale?: Locale }) {
  const c = server(locale).data(COPY[locale === 'vi' ? 'vi' : 'en']);

  return (
    <section className="section" aria-labelledby="dcar-title">
      <div className={`wrap ${styles.wrap}`}>
        <div className={styles.grid}>
          <div className={`${styles.text} reveal`}>
            <h2 id="dcar-title">{c.h2}</h2>
            {/* The 2013 press report of the first D’Car limousines (also in the timeline). */}
            <a
              className={styles.source}
              href="https://vnexpress.net/noi-that-oto-dang-cap-tai-viet-nam-2432281.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              {c.source} <span aria-hidden="true">→</span>
            </a>
            {c.body.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </div>

          <figure className={`${styles.figure} reveal`}>
            <div className={styles.photo} data-parallax="8">
              <Image
                src="/img/hth-dcar-handover.webp"
                alt={c.photoAlt}
                width={1238}
                height={1135}
                sizes="(max-width: 900px) 100vw, 42vw"
              />
            </div>
            <figcaption className={styles.caption}>{c.photoCaption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
