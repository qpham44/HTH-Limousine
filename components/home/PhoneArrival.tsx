'use client';

import { useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from '@/app/(vi)/home.module.css';

gsap.registerPlugin(ScrollTrigger);

/** Phones only: tablets and phones on their side keep the fleet photograph. Same width as in home.module.css. */
export const PHONE = '(max-width: 600px)';

/** Written by scripts/hero-phone.py. */
const DIR = '/img/hero-phone/v3';
/**
 * When each frame falls in the film. The film lost a frame every eighth or so,
 * and these times leave the gap for it, so the van keeps an even pace.
 */
const TIME = [
  0, 2, 4, 7, 9, 11, 13, 16, 18, 20, 22, 25, 27, 29, 31, 33, 36, 38, 40, 42,
  45, 47, 49, 51, 54, 56, 58, 60, 63, 65, 67, 69, 72, 74, 76, 78, 80, 83, 85, 87,
  91, 94, 97, 101, 104, 107, 111, 114, 117, 121, 124, 127, 131, 134, 138, 141, 144, 148, 151, 154,
  158, 161, 164, 168, 171, 174, 178, 181,
];
const FRAMES = TIME.length;
const END = TIME[FRAMES - 1];
const W = 1080;
const H = 810;
/** Share of the run-up the film takes; the headline holds the screen for the rest. */
const FILM = 0.7;

/**
 * The arrival: scrolling drives a van in from the left, then opens its door.
 * Once the door is open the stage is marked data-told, and the headline and
 * figures come in (home.module.css). Drawn on a canvas from still frames,
 * because seeking a video stutters on phones.
 */
export default function PhoneArrival({
  stageRef,
  intro,
}: {
  stageRef: RefObject<HTMLDivElement | null>;
  intro: { line: string; hint: string; alt: string };
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stage = stageRef.current, canvas = canvasRef.current;
    const g = canvas?.getContext('2d');
    if (!stage || !canvas || !g) return;

    const mm = gsap.matchMedia();
    mm.add({ phone: PHONE, reduced: '(prefers-reduced-motion: reduce)' }, (context) => {
      const { phone, reduced } = context.conditions as { phone: boolean; reduced: boolean };
      if (!phone) return;

      const frames: (HTMLImageElement | undefined)[] = [];
      const state = { at: reduced ? END : 0 };
      let live = true;
      let drawn = -1;

      // The nearest frame that has arrived, so a slow connection plays coarsely instead of freezing.
      const draw = () => {
        let want = 0;
        while (want < FRAMES - 1 && TIME[want + 1] - state.at <= state.at - TIME[want]) want++;
        for (let d = 0; d < FRAMES; d++) {
          const i = frames[want - d] ? want - d : frames[want + d] ? want + d : -1;
          if (i < 0) continue;
          if (i !== drawn) {
            g.drawImage(frames[i]!, 0, 0, W, H);
            drawn = i;
          }
          return;
        }
      };

      // Every eighth frame first, enough to play the film coarsely. The ones
      // between wait for the first touch or scroll, or a pause after the page has
      // loaded, so they do not hold up the opening screen.
      const order: number[] = reduced ? [FRAMES - 1] : [0, FRAMES - 1];
      const rest: number[] = [];
      if (!reduced) {
        for (let i = 0; i < FRAMES; i += 8) if (!order.includes(i)) order.push(i);
        for (const step of [4, 2, 1]) {
          for (let i = 0; i < FRAMES; i += step) if (!order.includes(i) && !rest.includes(i)) rest.push(i);
        }
      }
      const next = () => {
        const i = order.shift();
        if (i === undefined || !live) return;
        const img = new Image();
        img.src = `${DIR}/${String(i).padStart(2, '0')}.webp`;
        img
          .decode()
          .then(() => {
            if (!live) return;
            frames[i] = img;
            draw();
          })
          .catch(() => {})
          .finally(next);
      };
      for (let n = 0; n < 6; n++) next();

      const waits = new AbortController();
      let pause = 0;
      const fill = () => {
        waits.abort();
        window.clearTimeout(pause);
        if (!live || rest.length === 0) return;
        order.push(...rest.splice(0));
        for (let n = 0; n < 6; n++) next();
      };
      const afterLoad = () => { pause = window.setTimeout(fill, 2500); };
      for (const type of ['touchstart', 'pointerdown', 'wheel', 'scroll', 'keydown']) {
        window.addEventListener(type, fill, { passive: true, signal: waits.signal });
      }
      if (document.readyState === 'complete') afterLoad();
      else window.addEventListener('load', afterLoad, { once: true, signal: waits.signal });

      const tell = (told: boolean) => {
        const now = stage.dataset.told;
        if (told) stage.dataset.told = 'in';
        else if (now === 'in') stage.dataset.told = 'out';
      };

      if (reduced) {
        tell(true);
      } else {
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: '[data-phone-run]',
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: 0.35,
            },
            onUpdate() {
              draw();
              tell(this.progress() >= FILM - 0.02);
            },
          })
          .to(state, { at: END, duration: FILM })
          .to({}, { duration: 1 - FILM });
      }

      return () => {
        live = false;
        waits.abort();
        window.clearTimeout(pause);
        delete stage.dataset.told;
      };
    });
    return () => mm.revert();
  }, [stageRef]);

  return (
    <>
      <div className={styles.phoneScene} role="img" aria-label={intro.alt}>
        <picture>
          <source media={PHONE} srcSet={`${DIR}/plate.webp`} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
            alt=""
            fetchPriority="high"
            className={styles.phonePlate}
          />
        </picture>
        <canvas ref={canvasRef} width={W} height={H} className={styles.phoneFilm} />
      </div>
      <p className={styles.phoneIntro}>
        <span>{intro.line}</span>
        <span className={styles.phoneHint}>{intro.hint}</span>
      </p>
    </>
  );
}
