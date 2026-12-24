'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { getImageProps } from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PhoneArrival, { PHONE } from '@/components/home/PhoneArrival';
import styles from '@/app/(vi)/home.module.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Homepage hero: the fleet outside the depot in afternoon light.
 *
 * One section holds a sticky, full-viewport stage and the booking panel
 * (`after`). As the visitor scrolls, the copy steps aside and the panel rises
 * over the photograph. Because the panel lives inside the section, the stage
 * stays behind it until the panel has scrolled past.
 *
 * Phones get another picture: their frame is too narrow for the fleet row, so
 * a van drives in and opens its door with the scroll (PhoneArrival.tsx).
 */

/** Horizontal focus of the cover crop. A phone frame is a narrow slice, so it keeps the vans and the coach. */
const focusX = (w: number, h: number) => (w / h < 0.9 ? 0.62 : 0.55);

/** The photograph's size. */
const IMG_W = 2560;
const IMG_H = 1430;

/**
 * Where each vehicle's body is centred in the photograph, as a fraction of
 * its width, left to right: BMW 5 Series, Kia Carnival, Ford Transit,
 * Solati D'Car, Universe coach. Measured on hero-day-11.webp (aligned to the same frame).
 */
const VEHICLE_U = [0.144, 0.326, 0.506, 0.682, 0.841];

/** Gap between the fleet cards in the homepage row; matches .fleet in home.module.css. */
const FLEET_GAP = 16;

/**
 * Inset the homepage fleet row so its first card sits under the BMW and its
 * last under the coach in the photograph above, at any window size. The
 * cover crop is the same one the <img> uses. Written
 * as --fleet-l / --fleet-r on <html>; the CSS only reads them on a wide screen.
 */
function alignFleetRow(w: number, h: number) {
  const rs = w / h, ri = IMG_W / IMG_H;
  const s = rs < ri ? rs / ri : 1; // visible share of the photo's width
  const off = (1 - s) * focusX(w, h);
  const x = (u: number) => ((u - off) / s) * w;
  const first = x(VEHICLE_U[0]);
  const last = x(VEHICLE_U[VEHICLE_U.length - 1]);
  const card = (last - first) / 5 - FLEET_GAP; // six cards, centres a fifth apart
  const root = document.documentElement.style;
  root.setProperty('--fleet-l', `${Math.max(0, first - card / 2).toFixed(1)}px`);
  root.setProperty('--fleet-r', `${Math.max(0, w - last - card / 2).toFixed(1)}px`);
}

export default function NightDayHero({
  children,
  after,
  imageAlt,
  clockLabel,
  cueHref,
  actionLabel,
  label,
  phoneIntro,
}: {
  children: ReactNode;
  /** The booking panel, which rises over the photograph. */
  after: ReactNode;
  imageAlt: string;
  clockLabel: string;
  cueHref: string;
  /** A real button to the booking panel, at every width: a visitor from an ad
   *  should not have to guess that scrolling books a car. */
  actionLabel: string;
  label: string;
  /** The two short lines a phone shows before the van has arrived. */
  phoneIntro: { line: string; hint: string; alt: string };
}) {
  const { props: wide } = getImageProps({ src: '/img/hero-day-11.webp', alt: imageAlt, fill: true, sizes: '100vw', loading: 'eager', fetchPriority: 'high' });
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const footRef = useRef<HTMLDivElement>(null);
  const dimRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current, stage = stageRef.current;
    if (!hero || !stage) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // The fleet row further down lines up with the vehicles in this photograph.
    const align = () => alignFleetRow(stage.clientWidth, stage.clientHeight);
    align();
    const alignRo = new ResizeObserver(align);
    alignRo.observe(stage);

    const mm = gsap.matchMedia(hero);
    mm.add(`not all and ${PHONE}`, () => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: () => `+=${window.innerHeight * 2}`,
          invalidateOnRefresh: true,
          scrub: reduced ? true : 0.6,
        },
      });
      // A slow push-out of the photograph, unless motion is reduced.
      if (!reduced) tl.fromTo(mediaRef.current, { scale: 1.07 }, { scale: 1, duration: 1 }, 0);
      // The headline sits low over the forecourt, so it is gone before the
      // rising booking panel reaches it.
      tl.to(copyRef.current, { autoAlpha: 0, y: reduced ? 0 : -48, duration: 0.1, ease: 'power1.in' }, 0.02)
        // The clock and button leave as the booking panel starts to rise under them.
        .to(footRef.current, { autoAlpha: 0, duration: 0.1 }, 0.04)
        .to(dimRef.current, { opacity: 0.35, duration: 0.5 }, 0.5);
    });

    const ctx = gsap.context(() => {
      const panel = document.querySelector<HTMLElement>('[data-hero-panel]');
      if (panel) {
        gsap.from(panel, {
          y: reduced ? 0 : 120,
          autoAlpha: 0,
          ease: 'power2.out',
          scrollTrigger: { trigger: panel, start: 'top 92%', end: 'top 60%', scrub: reduced ? true : 0.6 },
        });
      }
    }, hero);

    return () => {
      alignRo.disconnect();
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={heroRef} className={styles.hero} aria-label={label}>
      <div ref={stageRef} className={styles.stage}>
        <div ref={mediaRef} className={styles.stageMedia}>
          {/* A phone takes the empty image, so it never downloads the fleet photograph. */}
          <link rel="preload" as="image" imageSrcSet={wide.srcSet} imageSizes="100vw" media={`not all and ${PHONE}`} />
          <picture>
            <source media={PHONE} srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...wide} alt={imageAlt} className={styles.stageImg} />
          </picture>
        </div>
        <PhoneArrival stageRef={stageRef} intro={phoneIntro} />
        <div className={styles.stageScrim} />
        <div ref={dimRef} className={styles.stageDim} />

        <div ref={copyRef} className={styles.stageCopy}>{children}</div>

        <div ref={footRef} className={styles.stageFoot}>
          <div className={`wrap ${styles.stageFootRow}`}>
            <div className={styles.clock}>
              <span className={styles.clockLabel}>{clockLabel}</span>
            </div>
            <a className={`btn btn--gold ${styles.cueAction}`} href={cueHref}>
              {actionLabel}
            </a>
          </div>
        </div>
      </div>
      {/* Phones only: the scroll the arrival film plays over. */}
      <div className={styles.phoneRun} data-phone-run />

      {/* No line reveal on the panel's title: the panel itself makes the entrance. */}
      <div className={styles.book} data-no-split>
        <div className="wrap" data-hero-panel>{after}</div>
      </div>
    </section>
  );
}
