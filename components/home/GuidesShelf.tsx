import { photoAlt, server, displayItem } from '@/lib/translations.server';
import Image from 'next/image';
import Link from 'next/link';
import { articleBySlug } from '@/data/journal';
import { guideTopics } from '@/data/guideTopics';
import { localised, paths, type Locale } from '@/lib/i18n';
import styles from './GuidesShelf.module.css';

/** First is the large one. Picked for places people ask about most, each with its own photograph. */
const picks: Record<'vi' | 'en', string[]> = {
  vi: [
    'du-lich-da-lat',
    'du-lich-vung-tau',
    'du-lich-can-tho-mien-tay',
    'du-lich-phan-thiet-mui-ne',
    'duong-hoa-cho-hoa-tet-2027-tphcm',
  ],
  en: [],
};

const C = (locale: Locale) => ({
  vi: {
    title: 'Cẩm nang du lịch',
    lead: 'Đi đâu, đường nào, mất mấy tiếng và nên mang gì. Bạn chọn một chủ đề hoặc mở bài đang cần.',
    all: (n: number) => `Xem tất cả ${n} bài →`,
    topics: 'Chủ đề cẩm nang',
    read: (m: number) => `${m} phút đọc`,
  },
  en: {
    title: 'Travel guides',
    lead: 'Where to go from Ho Chi Minh City, how long the drive takes and which car fits. Pick a topic or open a guide.',
    all: (n: number) => server(locale).text('See all {n} guides →', { n }),
    topics: 'Guide topics',
    read: (m: number) => server(locale).text('{m} min read', { m }),
  },
} as const);

export default function GuidesShelf({ locale = 'vi' }: { locale?: Locale }) {
  const c = server(locale).data(C(locale)[locale === 'vi' ? 'vi' : 'en']);
  const topics = guideTopics(locale);
  const all = topics.flatMap((topic) => topic.items);
  const chosen = picks[locale === 'vi' ? 'vi' : 'en'].map((slug) => articleBySlug[slug]).filter(Boolean);
  const items = (chosen.length ? chosen : all).slice(0, 5);

  return (
    <section className="section" id="cam-nang">
      <div className={`wrap ${styles.wrap}`}>
        <div className="head reveal">
          <div className="head-title">
            <h2>{c.title}</h2>
          </div>
          <p className="u-lead">{c.lead}</p>
        </div>

        <nav className={styles.topics} aria-label={c.topics}>
          {topics.map((topic) => (
            <Link key={topic.id} href={`${paths.journal(locale)}#${topic.id}`}>
              {server(locale).text(topic.title)} <span>{topic.items.length}</span>
            </Link>
          ))}
        </nav>

        <div className={`${styles.grid} reveal`}>
          {items.map((base, i) => {
            const article = displayItem(base, locale);
            return (
              <Link key={base.slug} href={paths.article(locale, article.slug)} className={styles.item}>
                <span className={styles.media}>
                  <Image
                    src={base.image}
                    alt={photoAlt(article.imageAlt ?? base.imageAlt, locale)}
                    width={1200}
                    height={750}
                    sizes={i === 0 ? '(max-width: 900px) 100vw, 50vw' : '(max-width: 900px) 40vw, 25vw'}
                  />
                </span>
                <span className={styles.text}>
                  <h3>{article.title}</h3>
                  <span className={styles.time}>{c.read(base.minutes)}</span>
                </span>
              </Link>
            );
          })}
        </div>

        <p className={styles.all}>
          <Link href={paths.journal(locale)} className="btn btn--outline">{c.all(all.length)}</Link>
        </p>
      </div>
    </section>
  );
}
