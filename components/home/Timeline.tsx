'use client';

import { useTranslations } from '@/components/site/Translations';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { paths, type Locale } from '@/lib/i18n';
import styles from './Timeline.module.css';

/**
 * HTH from 2011 to 2026 as a drive: a night map of Việt Nam, one road out of
 * Sài Gòn, and a model D'Car that reaches the next year as the page scrolls.
 * At 2026 the camera lifts off and every route HTH drives lights up.
 *
 * The text is rendered here, so it is in the HTML; the 3D scene
 * (timeline3d/scene.ts, three.js) loads only when the section comes near and
 * drives the cards and the year rail. Reduced motion: a still map of the whole
 * country over a plain list. No WebGL: the plain list.
 *
 * Photographs: "Về chúng tôi/timeline", dated by the owner. 2013 is the
 * D'Car handover VnExpress reported on 8/3/2013.
 */

type Text = { vi: string; en: string };
type Stop = {
  year: string;
  /** Shorter label for the year rail. */
  short?: string;
  title: Text;
  body: Text;
  img: { src: string; w: number; h: number; alt: Text };
  link?: { href: string; label: Text };
};

const STOPS: Stop[] = [
  {
    year: '2011',
    title: { vi: 'Những chuyến xe đầu tiên', en: 'A start in Saigon' },
    body: {
      vi: 'HTH bắt đầu đưa đón các đoàn du lịch và khách dự sự kiện tại TP.HCM bằng xe Hyundai Universe.',
      en: 'HTH begins with its first Hyundai Universe coaches, carrying tour groups and events.',
    },
    img: { src: '/img/timeline/2011.webp', w: 1200, h: 670, alt: { vi: 'Hàng xe khách Hyundai Universe mang logo HTH', en: 'A line of HTH Hyundai Universe coaches' } },
  },
  {
    year: '2012',
    title: { vi: 'Đón đoàn ngoại giao Anh', en: 'A UK Government delegation' },
    body: {
      vi: 'HTH phụ trách đưa đón đoàn ngoại giao của Chính phủ Anh.',
      en: 'HTH carries a diplomatic delegation from the Government of the United Kingdom.',
    },
    img: { src: '/img/timeline/2012.webp', w: 650, h: 488, alt: { vi: 'Đoàn khách ngoại giao Chính phủ Vương quốc Anh lên xe khách HTH', en: 'A UK Government delegation boarding an HTH coach' } },
  },
  {
    year: '2013',
    title: { vi: 'Lô D’Car Limousine đầu tiên', en: 'The first D’Car limousines' },
    body: {
      vi: 'Tháng 3, HTH nhận một chiếc Mercedes Sprinter và hai chiếc Ford Transit do D’Car nâng cấp. Cuối năm, Asian Trails Vietnam trao kỷ niệm chương ghi nhận chất lượng dịch vụ của HTH.',
      en: 'In March, D’Car hands HTH a Mercedes Sprinter and two Ford Transits with business-class interiors. By the year’s end, Asian Trails Vietnam honours HTH’s service with an award.',
    },
    img: { src: '/img/dcar-handover-2013.webp', w: 1376, h: 768, alt: { vi: 'Lễ bàn giao xe D’Car cho HTH tại nhà máy D’Car, Dĩ An', en: 'D’Car handing vehicles to HTH at its Di An factory' } },
    link: { href: 'https://vnexpress.net/noi-that-oto-dang-cap-tai-viet-nam-2432281.html', label: { vi: 'VnExpress, 8/3/2013', en: 'VnExpress, 8 March 2013' } },
  },
  {
    year: '2014',
    title: { vi: 'Đưa đón khách chơi golf tại Hồ Tràm', en: 'Ho Tram and Greg Norman' },
    body: {
      vi: 'HTH bắt đầu phục vụ khách bằng limousine 7 chỗ và D’Car 10 chỗ. Trong dịp đến sân The Bluffs Hồ Tràm, Greg Norman đã sử dụng xe của HTH.',
      en: 'The HTH Limousine seven-seater and the ten-seat D’Car go into service. Golf legend Greg Norman rides with HTH at The Bluffs, Ho Tram.',
    },
    img: { src: '/img/timeline/2014.webp', w: 1200, h: 670, alt: { vi: 'Xe HTH Limousine trên đường ven biển ở The Bluffs Hồ Tràm', en: 'An HTH Limousine on the coast road at The Bluffs, Ho Tram' } },
  },
  {
    year: '2015',
    title: { vi: 'Thiết kế mới cho khoang khách D’Car', en: 'A new ten-seat D’Car cabin' },
    body: {
      vi: 'Phiên bản 10 chỗ có ghế da chần chỉ, bàn gỗ giữa hai hàng ghế cùng hệ thống màn hình và loa riêng.',
      en: 'Quilted leather seats, a wood table between the rows, and the cabin’s own screen and speakers.',
    },
    img: { src: '/img/timeline/2015.webp', w: 1200, h: 819, alt: { vi: 'Khoang khách HTH D’Car Limousine 10 chỗ với ghế da đỏ kem', en: 'The HTH D’Car ten-seater cabin in red and cream leather' } },
  },
  {
    year: '2016',
    title: { vi: 'Đội Ford Transit D’Car', en: 'The Ford Transit D’Car fleet' },
    body: {
      vi: 'HTH sử dụng Ford Transit D’Car để đón khách tại sân bay và các khách sạn.',
      en: 'Ford Transit D’Cars in HTH Limousine livery become a familiar sight at the airport and the hotels.',
    },
    img: { src: '/img/timeline/2016.webp', w: 1200, h: 572, alt: { vi: 'Hai xe Ford Transit D’Car của HTH Limousine', en: 'Two HTH Limousine Ford Transit D’Cars' } },
  },
  {
    year: '2017 – 2025',
    short: '2017–25',
    title: { vi: 'Thêm lựa chọn cho gia đình và khách đoàn', en: 'A car for every size of group' },
    body: {
      vi: 'HTH bổ sung BMW 5 Series, Kia Carnival, Hyundai Solati D’Car và xe 16 chỗ. Khách cần đặt nhiều loại xe có thể làm việc với cùng một điều phối viên.',
      en: 'BMW 5 Series, Kia Carnival, Hyundai Solati D’Car and sixteen-seaters join: four to forty-five guests, one dispatch desk.',
    },
    img: { src: '/img/timeline/2017.webp', w: 1365, h: 768, alt: { vi: 'Xe khách Thaco Town mang logo HTH', en: 'An HTH Thaco Town coach' } },
  },
  {
    year: '2026',
    title: { vi: '15 năm hoạt động', en: 'Fifteen years, the length of Vietnam' },
    body: {
      vi: 'Với hơn 40 xe, HTH đã phục vụ hơn 6.000 chuyến, trong đó có những hành trình từ TP.HCM đến Hà Nội và Sa Pa.',
      en: 'More than 6,000 trips, more than 40 vehicles, and journeys from Saigon as far as Hanoi and Sapa.',
    },
    img: { src: '/img/hero-day-11.webp', w: 2560, h: 1430, alt: { vi: 'Đội xe HTH Limousine trước nhà xưởng', en: 'The HTH Limousine fleet outside the depot' } },
  },
];

const COPY = {
  vi: {
    title: 'Những cột mốc của HTH',
    lede: 'Từ những chuyến đón đoàn đầu tiên ở Sài Gòn, HTH từng bước mở rộng đội xe và các tuyến phục vụ.',
    hint: 'Cuộn để bắt đầu',
    outroTitle: 'Mỗi vệt sáng là một hành trình HTH đã phục vụ',
    outroBody: 'Mời bạn cùng HTH Limousine thắp thêm một chấm sáng trên bản đồ này nhé.',
    cta: 'Đặt xe cho chuyến đi của bạn',
    rail: 'Các mốc năm',
    year: 'Năm',
    loading: 'Đang tải bản đồ…',
    skip: 'Bỏ qua',
    skipLabel: 'Bỏ qua những cột mốc, đến phần tiếp theo',
  },
  en: {
    title: 'The road from 2011 to today',
    lede: 'Follow HTH Limousine through each milestone of more than a decade on the road.',
    hint: 'Scroll to begin',
    outroTitle: 'Each trail of light marks a journey we’ve had the honor to serve',
    outroBody: 'Ride with us and light up the map!',
    cta: 'Book the next trip',
    rail: 'Milestones by year',
    year: 'Year',
    loading: 'Loading the map…',
    skip: 'Skip',
    skipLabel: 'Skip the milestones and go to the next section',
  },
} as const;

/** Where "skip" points before the script runs. */
const SKIP_TO = 'dcar-title';

/** Scroll past the drive to the section below it, under the fixed header, and move focus there. */
function skipPast(e: React.MouseEvent<HTMLAnchorElement>) {
  const tl = e.currentTarget.closest('#hanh-trinh');
  const end = tl?.getBoundingClientRect().bottom ?? 0;
  // The About page orders its sections differently on phones: go by position, not by markup.
  const target = [...(tl?.parentElement?.children ?? [])]
    .filter((el) => el !== tl && el.getClientRects().length && el.getBoundingClientRect().top >= end - 1)
    .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)[0];
  if (!target) return;
  e.preventDefault();
  // Lenis also handles in-page anchors (with its own offset): keep this one to ourselves.
  e.stopPropagation();
  const header = [...document.querySelectorAll<HTMLElement>('header')].find((h) => getComputedStyle(h).position === 'fixed');
  const y = target.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight ?? 0);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: { duration?: number; immediate?: boolean }) => void } }).__lenis;
  if (lenis) lenis.scrollTo(y, reduced ? { immediate: true } : { duration: 1.2 });
  else window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
  const heading = target.querySelector<HTMLElement>('h1, h2');
  if (heading) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
}

/** live: the 3D drive. still: reduced motion, a still map over a list. list: no WebGL. */
type Mode = 'live' | 'still' | 'list';

export default function Timeline({ locale = 'vi' }: { locale?: Locale }) {
  const { data, text } = useTranslations(locale);
  const lang = locale === 'vi' ? 'vi' : 'en';
  const t = data(COPY[lang]);
  const root = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>('live');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typeof WebGL2RenderingContext === 'undefined') {
      setMode('list');
      return;
    }
    if (reduced) setMode('still');

    const ac = new AbortController();
    let cleanup: (() => void) | undefined;
    const q = <T extends Element>(sel: string) => el.querySelector<T>(sel)!;
    const start = () => {
      import('./timeline3d/scene')
        .then(({ mountTimelineScene }) =>
          mountTimelineScene(
            {
              section: el,
              canvas: q<HTMLCanvasElement>('canvas'),
              intro: q<HTMLElement>('[data-intro]'),
              outro: q<HTMLElement>('[data-outro]'),
              cards: [...el.querySelectorAll<HTMLElement>('[data-card]')],
              railBtns: [...el.querySelectorAll<HTMLButtonElement>('[data-rail] button')],
              fill: q<HTMLElement>('[data-fill]'),
              snapClass: styles.snap,
            },
            { locale, text, reduced, signal: ac.signal },
          ),
        )
        .then((c) => {
          if (ac.signal.aborted) c();
          else { cleanup = c; setReady(true); }
        })
        .catch(() => {
          if (!ac.signal.aborted) setMode('list');
        });
    };
    // Start loading a screen and a half before the section arrives.
    const io = new IntersectionObserver(
      (es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); start(); } },
      { rootMargin: '150% 0px' },
    );
    io.observe(el);
    return () => { ac.abort(); io.disconnect(); cleanup?.(); };
  }, [locale, text]);

  // The list layouts are shorter than the drive: measure the page again.
  useEffect(() => { if (mode !== 'live') ScrollTrigger.refresh(); }, [mode]);

  return (
    <div
      ref={root}
      id="hanh-trinh"
      className={styles.tl}
      data-mode={mode}
      data-ready={ready ? '' : undefined}
      data-no-split
      role="region"
      aria-labelledby="tl-title"
    >
      <div className={styles.stage}>
        {/* Phones open the About page here: the map's first frame as a picture, until the live one is drawn. */}
        <picture aria-hidden="true">
          <source media="(max-width: 767px)" srcSet="/timeline/v1/opening-phone-v1.webp" />
          <img className={styles.still} src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt="" fetchPriority="high" />
        </picture>
        <canvas className={styles.gl} aria-hidden="true" />
        <div className={styles.scrim} aria-hidden="true" />

        <header className={`${styles.col} ${styles.intro}`} data-intro>
          <h2 id="tl-title" className={styles.introTitle} data-part>{t.title}</h2>
          <p className={styles.lede} data-part>{t.lede}</p>
          <span className={styles.hint} aria-hidden="true" data-part><i />{t.hint}</span>
        </header>

        <div className={`${styles.col} ${styles.cardCol}`}>
          <ol className={styles.cards}>
            {STOPS.map((s) => (
              <li key={s.year} className={styles.card} data-card>
                <figure className={styles.photo} data-photo>
                  <Image
                    src={s.img.src}
                    alt={text(s.img.alt[lang])}
                    width={s.img.w}
                    height={s.img.h}
                    sizes="(max-width: 767px) 92vw, 600px"
                  />
                </figure>
                <div className={styles.text}>
                  <span className={styles.year} data-part>{s.year}</span>
                  <h3 className={styles.title} data-part>{text(s.title[lang])}</h3>
                  <p className={styles.body} data-part>{text(s.body[lang])}</p>
                  {s.link ? (
                    <a className={styles.link} href={s.link.href} target="_blank" rel="noopener" data-part>
                      {text(s.link.label[lang])} <span aria-hidden="true">→</span>
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className={`${styles.col} ${styles.outro}`} data-outro>
          {/* eslint-disable-next-line @next/next/no-img-element -- small fixed logo, already sized */}
          <img className={styles.outroLogo} src="/img/logo-on-dark.webp" alt="HTH Limousine" width={760} height={492} loading="lazy" decoding="async" data-part />
          <h3 className={styles.outroTitle} data-part>{t.outroTitle}</h3>
          <p className={styles.outroBody} data-part>{t.outroBody}</p>
          <Link className={`btn ${styles.cta}`} href={paths.booking(locale)} data-part>{t.cta}</Link>
        </div>

        <nav className={styles.rail} aria-label={t.rail} data-rail>
          <div className={styles.railTrack}>
            <span className={styles.fill} aria-hidden="true" data-fill />
            <ol>
              {STOPS.map((s) => (
                <li key={s.year}>
                  <button type="button" aria-label={lang === 'vi' ? `${t.year} ${s.year}` : text('Year {year}', { year: s.year })}>{s.short ?? s.year}</button>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <p className={styles.loading} aria-hidden="true">{t.loading}</p>

        <a className={styles.skip} href={`#${SKIP_TO}`} onClick={skipPast} aria-label={t.skipLabel}>
          {t.skip}
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 5.5 7 9.5l4-4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
        </a>
      </div>
    </div>
  );
}
