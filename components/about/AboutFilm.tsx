'use client';

import { useTranslations } from '@/components/site/Translations';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { paths, type Locale } from '@/lib/i18n';
import styles from './AboutFilm.module.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * The About page opens on HTH's own advert, full screen and silent, then
 * tells the story beside a strip of film: guests who have ridden with HTH.
 *
 * The advert (Downloads/ad 1.mp4, December 2026) was cut twice: a landscape
 * slice for wide screens and the full portrait frame for tablets. Phones do not
 * show it: the portrait cut lost the ends of the van there, so they open on the
 * milestones (Timeline) instead. Both cuts play
 * at 1.5× speed baked into the file, with the sound track removed, and play
 * once rather than loop, so the page settles.
 *
 * On wide screens the story sits in a sticky stage: each sentence rises word
 * by word as the reader scrolls, the earlier ones step back, and the film
 * strip on the right runs upward with the same scroll. On phones the
 * sentences rise as they come into view and the strip turns sideways under a
 * thumb. With reduced motion the video waits for a tap and nothing moves.
 */

type Text = { vi: string; en: string };
type Frame = { src: string; w: number; h: number; title: Text; note: Text; alt: Text };

const FRAMES: Frame[] = [
  {
    src: '/img/clients/amanda.webp',
    w: 765,
    h: 424,
    title: { vi: 'Bà Amanda', en: 'Mrs Amanda' },
    note: { vi: 'Sinh nhật con trai ở Hồ Tràm', en: 'Her son’s birthday trip to Ho Tram' },
    alt: { vi: 'Các cậu bé ngồi ghế da trong khoang xe HTH trên đường đi Hồ Tràm', en: 'Boys in leather seats in an HTH cabin on the way to Ho Tram' },
  },
  {
    src: '/img/clients/ha-anh-vu.webp',
    w: 508,
    h: 646,
    title: { vi: 'Siêu mẫu Hà Anh Vũ', en: 'Supermodel Ha Anh Vu' },
    note: { vi: 'Tới sân golf The Bluffs, Hồ Tràm', en: 'To The Bluffs golf course, Ho Tram' },
    alt: { vi: 'Siêu mẫu Hà Anh Vũ trong khoang xe HTH Limousine', en: 'Supermodel Ha Anh Vu in an HTH Limousine cabin' },
  },
  {
    src: '/img/clients/dcar-guests-1.webp',
    w: 1080,
    h: 1080,
    title: { vi: 'Khách đoàn', en: 'A group of guests' },
    note: { vi: 'Khoang D’Car', en: 'In the D’Car cabin' },
    alt: { vi: 'Bốn hành khách ngồi ghế da trong khoang D’Car của HTH, đèn trần vàng ấm', en: 'Four guests in leather seats in an HTH D’Car cabin under warm ceiling lights' },
  },
  {
    src: '/img/clients/dcar-guests-2.webp',
    w: 1080,
    h: 1080,
    title: { vi: 'Khách đoàn', en: 'A group of guests' },
    note: { vi: 'Khoang D’Car', en: 'In the D’Car cabin' },
    alt: { vi: 'Bốn hành khách giơ ngón tay cái trong khoang D’Car của HTH', en: 'Four guests giving a thumbs-up in an HTH D’Car cabin' },
  },
];

const COPY = {
  vi: {
    eyebrow: 'Về HTH Limousine',
    h1: '15 năm đưa đón khách từ TP.HCM',
    beats: [
      'Năm 2011, chúng tôi bắt đầu với vài chiếc xe ở Sài Gòn. Khách đặt xe qua một số điện thoại duy nhất.',
      'Năm 2013, HTH tiên phong đưa D’Car Limousine vào phục vụ hành khách tại Việt Nam. Hiện khách có thể chọn Ford Transit D’Car hoặc Hyundai Solati D’Car.',
      'HTH đã phục vụ hơn 6.000 chuyến xe. Đội điều phối trực 24/7 để sắp xếp xe cho khách đi riêng, gia đình và các đoàn đông người.',
      'Phần lớn tài xế đã gắn bó với HTH nhiều năm. Khi đặt chuyến mới, khách quen thường hỏi xem tài xế từng đưa đón mình có thể đi cùng chuyến này không.',
    ],
    film: 'Những chuyến đi cùng khách hàng',
    fleet: 'Xem các dòng xe',
    clients: 'Khách hàng tiêu biểu',
    video: 'Video giới thiệu: xe Solati D’Car của HTH trước các công trình ở Hà Nội và TP.HCM',
    play: 'Phát video',
    pause: 'Tạm dừng video',
    cue: 'Cuộn xuống',
  },
  en: {
    eyebrow: 'About HTH Limousine',
    h1: 'Fifteen years, mostly work nobody sees',
    beats: [
      'HTH started in Saigon in 2011 with a handful of cars and one phone number.',
      'We brought the first D’Car limousine to Vietnam, and today run the D’Car on two platforms, the Solati and the Transit.',
      'Over 6,000 trips since, a fleet from 4 to 47 seats, and a dispatch desk staffed through the night.',
      'Most of our chauffeurs have been with us for years. Regulars often ask for theirs by name.',
    ],
    film: 'Guests who have ridden with HTH',
    fleet: 'See the fleet',
    clients: 'Notable clients',
    video: 'Introduction video: an HTH Solati D’Car in front of landmarks in Hanoi and Ho Chi Minh City',
    play: 'Play video',
    pause: 'Pause video',
    cue: 'Scroll',
  },
} as const;

/** Words in their own boxes so they can rise one after another; the spaces stay outside. */
function Words({ text }: { text: string }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span className={styles.w} data-w>{w}</span>
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </>
  );
}

export default function AboutFilm({ locale = 'vi', heading }: { locale?: Locale; heading?: string }) {
  const { data, text } = useTranslations(locale);
  const lang = locale === 'vi' ? 'vi' : 'en';
  const c = data(COPY[lang]);
  const story = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  // The advert plays once by itself, silent, and rests on its last frame;
  // it starts again only if the reader presses play. With reduced motion it
  // waits for that press.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    const on = () => {
      setPlaying(true);
      setStarted(true);
    };
    const off = () => setPlaying(false);
    v.addEventListener('playing', on);
    v.addEventListener('pause', off);
    v.addEventListener('ended', off);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(() => {});
    return () => {
      v.removeEventListener('playing', on);
      v.removeEventListener('pause', off);
      v.removeEventListener('ended', off);
    };
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  useEffect(() => {
    const el = story.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(
      {
        wide: '(min-width: 1001px) and (prefers-reduced-motion: no-preference)',
        narrow: '(max-width: 1000px) and (prefers-reduced-motion: no-preference)',
      },
      (ctx) => {
        const { wide } = ctx.conditions as { wide: boolean };
        gsap.from(el.querySelectorAll('[data-head] [data-w]'), {
          yPercent: 90,
          opacity: 0,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.045,
          scrollTrigger: { trigger: el, start: 'top 80%', once: true },
        });
        const beats = gsap.utils.toArray<HTMLElement>('[data-beat]', el);

        if (!wide) {
          for (const b of beats) {
            gsap.from(b.querySelectorAll('[data-w]'), {
              yPercent: 90,
              opacity: 0,
              duration: 0.9,
              ease: 'expo.out',
              stagger: 0.022,
              scrollTrigger: { trigger: b, start: 'top 88%', once: true },
            });
          }
          return;
        }

        // One scrubbed timeline for the sticky stage: the strip runs the whole
        // length, each sentence takes one unit, the one before it steps back.
        const strip = el.querySelector<HTMLElement>('[data-strip]');
        const win = el.querySelector<HTMLElement>('[data-window]');
        const run = el.querySelector<HTMLElement>('[data-run]');
        if (!strip || !win || !run) return;
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: run, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true },
        });
        tl.fromTo(
          strip,
          { y: () => win.clientHeight * 0.3 },
          { y: () => -(strip.offsetHeight - win.clientHeight * 0.8), duration: beats.length + 0.6 },
          0,
        );
        beats.forEach((b, i) => {
          tl.from(b.querySelectorAll('[data-w]'), { yPercent: 90, opacity: 0, duration: 0.45, ease: 'power3.out', stagger: 0.025 }, i + 0.1);
          if (i > 0) tl.to(beats[i - 1], { opacity: 0.34, duration: 0.35 }, i + 0.1);
        });
      },
    );
    return () => mm.revert();
  }, []);

  return (
    <>
      <section className={styles.hero} data-on={started || undefined} aria-label={c.video}>
        <picture>
          {/* Phones open on the milestones instead: nothing of the film is fetched there. */}
          <source media="(max-width: 767px)" srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" />
          <source media="(orientation: portrait)" srcSet="/video/about-film-tall-v3.webp" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.poster} src="/video/about-film-wide-v3.webp" alt="" fetchPriority="high" />
        </picture>
        <video ref={video} className={styles.video} muted playsInline preload="auto" aria-hidden="true">
          <source src="/video/about-film-tall-v3.mp4" type="video/mp4" media="(min-width: 768px) and (orientation: portrait)" />
          <source src="/video/about-film-wide-v3.mp4" type="video/mp4" media="(min-width: 768px)" />
        </video>
        <button type="button" className={styles.toggle} onClick={toggle} aria-label={playing ? c.pause : c.play}>
          {playing ? (
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 2.5h2.5v11H4zM9.5 2.5H12v11H9.5z" fill="currentColor" /></svg>
          ) : (
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4.5 2.2 13 8l-8.5 5.8z" fill="currentColor" /></svg>
          )}
        </button>
        <span className={styles.cue} aria-hidden="true">
          {c.cue}
          <i />
        </span>
      </section>

      <section ref={story} className={styles.story} data-no-split aria-labelledby="about-title">
        <div className={styles.run} data-run>
          <div className={styles.stick}>
            <div className={styles.text}>
              <header data-head>
                <p className={styles.eyebrow}>{c.eyebrow}</p>
                <h1 id="about-title" className={styles.h1}><Words text={heading ?? c.h1} /></h1>
              </header>
              <div className={styles.beats}>
                {c.beats.map((b) => (
                  <p key={b.slice(0, 20)} className={styles.beat} data-beat><Words text={b} /></p>
                ))}
              </div>
              <p className={styles.links}>
                <Link href={paths.fleet(locale)} className="tlink">{c.fleet} →</Link>
                <Link href={paths.clients(locale)} className="tlink">{c.clients} →</Link>
              </p>
            </div>

            <div className={styles.window} data-window>
              <h2 className={styles.filmLabel}>{c.film}</h2>
              <ol className={styles.strip} data-strip>
                {FRAMES.map((f) => (
                  <li key={f.src} className={styles.frame}>
                    <figure>
                      <div className={styles.shot}>
                        <Image src={f.src} alt={text(f.alt[lang])} width={f.w} height={f.h} sizes="(max-width: 1000px) 80vw, 30vw" />
                      </div>
                      <figcaption>
                        <strong>{text(f.title[lang])}</strong>
                        <span>{text(f.note[lang])}</span>
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
