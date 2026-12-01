'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Locale } from '@/lib/i18n';
import styles from './Timeline.module.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * HTH from 2011 to 2026, a few markers rather than every year. A gold rule
 * fills down the spine as the page scrolls (scrubbed scaleY, so it can never
 * run ahead of the reader); each stop fades up and its photograph opens from
 * the bottom the first time it reaches the view.
 *
 * Photographs: "Về chúng tôi/timeline", dated by the owner. 2013 is the
 * D'Car handover VnExpress reported on 8/3/2013.
 */

type Text = { vi: string; en: string };
type Stop = {
  year: string;
  title: Text;
  body: Text;
  img?: { src: string; w: number; h: number; alt: Text };
  link?: { href: string; label: Text };
};

const STOPS: Stop[] = [
  {
    year: '2011',
    title: { vi: 'Khởi đầu ở Sài Gòn', en: 'A start in Saigon' },
    body: {
      vi: 'HTH ra đời với những chiếc xe khách Hyundai Universe đầu tiên, đưa đón đoàn du lịch và sự kiện.',
      en: 'HTH begins with its first Hyundai Universe coaches, carrying tour groups and events.',
    },
    img: { src: '/img/timeline/2011.webp', w: 1200, h: 670, alt: { vi: 'Hàng xe khách Hyundai Universe mang logo HTH', en: 'A line of HTH Hyundai Universe coaches' } },
  },
  {
    year: '2012',
    title: { vi: 'Đoàn ngoại giao Vương quốc Anh', en: 'A UK Government delegation' },
    body: {
      vi: 'HTH đưa đón đoàn khách ngoại giao của Chính phủ Vương quốc Anh.',
      en: 'HTH carries a diplomatic delegation from the Government of the United Kingdom.',
    },
    img: { src: '/img/timeline/2012.webp', w: 650, h: 488, alt: { vi: 'Đoàn khách ngoại giao Chính phủ Vương quốc Anh lên xe khách HTH', en: 'A UK Government delegation boarding an HTH coach' } },
  },
  {
    year: '2013',
    title: { vi: 'Lô D’Car Limousine đầu tiên', en: 'The first D’Car limousines' },
    body: {
      vi: 'Tháng 3, hãng D’Car bàn giao cho HTH một Mercedes Sprinter và hai Ford Transit với nội thất như hạng thương gia. Cuối năm, Asian Trails Vietnam trao kỷ niệm chương ghi nhận dịch vụ của HTH.',
      en: 'In March, D’Car hands HTH a Mercedes Sprinter and two Ford Transits with business-class interiors. By the year’s end, Asian Trails Vietnam honours HTH’s service with an award.',
    },
    img: { src: '/img/dcar-handover-2013.webp', w: 1376, h: 768, alt: { vi: 'Lễ bàn giao xe D’Car cho HTH tại nhà máy D’Car, Dĩ An', en: 'D’Car handing vehicles to HTH at its Di An factory' } },
    link: { href: 'https://vnexpress.net/noi-that-oto-dang-cap-tai-viet-nam-2432281.html', label: { vi: 'VnExpress, 8/3/2013 →', en: 'VnExpress, 8 March 2013 →' } },
  },
  {
    year: '2014',
    title: { vi: 'Hồ Tràm và Greg Norman', en: 'Ho Tram and Greg Norman' },
    body: {
      vi: 'Ra mắt dịch vụ HTH Limousine 7 chỗ và D’Car 10 chỗ. Huyền thoại golf Greg Norman đi xe HTH tại sân The Bluffs Hồ Tràm.',
      en: 'The HTH Limousine seven-seater and the ten-seat D’Car go into service. Golf legend Greg Norman rides with HTH at The Bluffs, Ho Tram.',
    },
    img: { src: '/img/timeline/2014.webp', w: 1200, h: 670, alt: { vi: 'Xe HTH Limousine trên đường ven biển ở The Bluffs Hồ Tràm', en: 'An HTH Limousine on the coast road at The Bluffs, Ho Tram' } },
  },
  {
    year: '2015',
    title: { vi: 'Khoang D’Car 10 chỗ mới', en: 'A new ten-seat D’Car cabin' },
    body: {
      vi: 'Ghế da trần chỉ, bàn gỗ giữa hai hàng ghế, màn hình và loa riêng cho khoang khách.',
      en: 'Quilted leather seats, a wood table between the rows, and the cabin’s own screen and speakers.',
    },
    img: { src: '/img/timeline/2015.webp', w: 1200, h: 819, alt: { vi: 'Khoang khách HTH D’Car Limousine 10 chỗ với ghế da đỏ kem', en: 'The HTH D’Car ten-seater cabin in red and cream leather' } },
  },
  {
    year: '2016',
    title: { vi: 'Đội Ford Transit D’Car', en: 'The Ford Transit D’Car fleet' },
    body: {
      vi: 'Những chiếc Ford Transit D’Car mang logo HTH Limousine thành hình ảnh quen thuộc ở sân bay và các khách sạn.',
      en: 'Ford Transit D’Cars in HTH Limousine livery become a familiar sight at the airport and the hotels.',
    },
    img: { src: '/img/timeline/2016.webp', w: 1200, h: 572, alt: { vi: 'Hai xe Ford Transit D’Car của HTH Limousine', en: 'Two HTH Limousine Ford Transit D’Cars' } },
  },
  {
    year: '2017 – 2025',
    title: { vi: 'Đội xe đủ mọi cỡ đoàn', en: 'A car for every size of group' },
    body: {
      vi: 'Thêm BMW 5 Series, Kia Carnival, Hyundai Solati D’Car và xe 16 chỗ: từ 4 đến 45 khách, một đầu mối điều phối.',
      en: 'BMW 5 Series, Kia Carnival, Hyundai Solati D’Car and sixteen-seaters join: four to forty-five guests, one dispatch desk.',
    },
  },
  {
    year: '2026',
    title: { vi: '15 năm, khắp Việt Nam', en: 'Fifteen years, the length of Vietnam' },
    body: {
      vi: 'Hơn 6.000 chuyến xe, hơn 40 xe, và những hành trình từ Sài Gòn ra tận Hà Nội, Sa Pa.',
      en: 'More than 6,000 trips, more than 40 vehicles, and journeys from Saigon as far as Hanoi and Sapa.',
    },
    img: { src: '/img/hero-day-2.webp', w: 1678, h: 937, alt: { vi: 'Đội xe HTH Limousine trước nhà xưởng', en: 'The HTH Limousine fleet outside the depot' } },
  },
];

export default function Timeline({ locale = 'vi' }: { locale?: Locale }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      // The spine fills with the scroll: transform only, scrubbed.
      gsap.fromTo(
        `.${styles.fill}`,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 65%', end: 'bottom 65%', scrub: reduced ? true : 0.4 },
        },
      );

      // The van drives down the spine with the scroll, on the same scrub as the fill.
      const track = el.querySelector<HTMLElement>(`.${styles.vanTrack}`);
      const van = el.querySelector<HTMLElement>(`.${styles.van}`);
      if (track && van) {
        gsap.fromTo(
          van,
          { y: 0 },
          {
            y: () => track.clientHeight - van.offsetHeight,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 65%', end: 'bottom 65%', scrub: reduced ? true : 0.4, invalidateOnRefresh: true },
          },
        );
      }

      el.querySelectorAll<HTMLElement>(`.${styles.stop}`).forEach((stop) => {
        const photo = stop.querySelector<HTMLElement>(`.${styles.photo}`);
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stop,
            start: 'top 62%',
            // Play once and stay; not once: true, which kills the trigger mid-refresh
            // when the page opens already scrolled past it.
            toggleActions: 'play none none none',
            onEnter: () => stop.setAttribute('data-on', ''),
          },
        });
        tl.from(stop.querySelectorAll(`.${styles.text} > *`), {
          autoAlpha: 0,
          y: reduced ? 0 : 24,
          duration: reduced ? 0.3 : 0.7,
          ease: 'power3.out',
          stagger: 0.06,
        });
        if (photo) {
          tl.from(
            photo,
            reduced
              ? { autoAlpha: 0, duration: 0.3 }
              : { clipPath: 'inset(100% 0% 0% 0%)', duration: 1, ease: 'power3.out' },
            0.1,
          );
        }
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className={styles.timeline} data-no-split>
      <div className={styles.spine} aria-hidden="true">
        <span className={styles.fill} />
      </div>
      {/* Start line, the van that drives down the spine, and the finish. */}
      <div className={`${styles.flag} ${styles.start}`} aria-hidden="true">
        <span className={styles.checks} />
        <span className={styles.flagLabel}>{locale === 'en' ? 'Start · 2011' : 'Xuất phát · 2011'}</span>
      </div>
      <div className={styles.vanTrack} aria-hidden="true">
        <div className={styles.van}>
          {/* eslint-disable-next-line @next/next/no-img-element -- a small decorative cut-out, rotated by CSS */}
          <img className={styles.vanImg} src="/img/timeline/model-van.webp" alt="" width={480} height={243} loading="lazy" decoding="async" />
        </div>
      </div>
      <div className={`${styles.flag} ${styles.finish}`} aria-hidden="true">
        <span className={styles.checks} />
        <span className={styles.flagLabel}>{locale === 'en' ? 'Today · 2026' : 'Hôm nay · 2026'}</span>
      </div>
      <ol className={styles.list}>
        {STOPS.map((s, i) => (
          <li key={s.year} className={`${styles.stop} ${i % 2 ? styles.right : ''}`}>
            <span className={styles.dot} aria-hidden="true" />
            <div className={styles.text}>
              <span className={styles.year}>{s.year}</span>
              <h3 className={styles.title}>{s.title[locale]}</h3>
              <p className={styles.body}>{s.body[locale]}</p>
              {s.link ? (
                <a href={s.link.href} target="_blank" rel="noopener" className="tlink tlink--onDark">
                  {s.link.label[locale]}
                </a>
              ) : null}
            </div>
            {s.img ? (
              <div className={styles.photo}>
                <Image
                  src={s.img.src}
                  alt={s.img.alt[locale]}
                  width={s.img.w}
                  height={s.img.h}
                  sizes="(max-width: 900px) 88vw, 40vw"
                />
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
