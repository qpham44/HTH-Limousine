'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Site-wide motion, deliberately unhurried:
 *   • Lenis inertia scroll, driven by GSAP's ticker so ScrollTrigger stays in step;
 *   • main headings rise line by line from behind a mask;
 *   • [data-parallax] photographs drift slightly against the scroll;
 *   • [data-stagger] grids fade up one item after another.
 *
 * Nothing runs for visitors who prefer reduced motion: the page is simply there.
 * Elements inside [data-lenis-prevent] (the map, its panel) keep native scrolling.
 */
export default function Motion() {
  const pathname = usePathname();

  // Inertia scroll, once for the whole visit.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      anchors: { offset: -90 },
    });
    lenis.on('scroll', ScrollTrigger.update);
    // Shared so other components (the timeline's year rail) can scroll with it.
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
      lenis.destroy();
    };
  }, []);

  // Scroll-linked motion, rebuilt for each page.
  useEffect(() => {
    const mm = gsap.matchMedia();
    const splits: SplitText[] = [];
    let refresh = 0;

    const setUp = () => {
      mm.add('(prefers-reduced-motion: no-preference)', (context) => {
        // Masked line reveal on the main headings.
        const headings = gsap.utils.toArray<HTMLElement>('main h1, main h2').filter(
          (el) => !el.closest('[data-no-split], [data-lenis-prevent]'),
        );
        // Splitting a heading measures the page, so each waits until it is near the screen.
        const shown = new Set<Element>();
        const rises = new Map<Element, gsap.core.Tween>();
        const split = (el: HTMLElement) => {
          const text = SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'gs-line',
            autoSplit: true,
            onSplit(self) {
              const rise = gsap.from(self.lines, {
                yPercent: 110,
                duration: 1.25,
                ease: 'power4.out',
                stagger: 0.1,
                paused: !shown.has(el),
              });
              rises.set(el, rise);
              return rise;
            },
          });
          splits.push(text);
        };
        // Observed rather than measured once, so sections that change height above
        // a heading cannot leave it hidden.
        const view = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              view.unobserve(entry.target);
              shown.add(entry.target);
              rises.get(entry.target)?.play();
            }
          },
          { rootMargin: '0px 0px -10% 0px' },
        );
        const near = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              near.unobserve(entry.target);
              context.add(() => split(entry.target as HTMLElement));
            }
          },
          { rootMargin: '0px 0px 60% 0px' },
        );
        headings.forEach((el) => { near.observe(el); view.observe(el); });

        // Depth: photographs drift against the scroll inside their frames.
        for (const frame of gsap.utils.toArray<HTMLElement>('[data-parallax]')) {
          const img = frame.querySelector('img');
          if (!img) continue;
          const amount = Number(frame.dataset.parallax) || 7;
          gsap.fromTo(
            img,
            { yPercent: -amount, scale: 1.14 },
            {
              yPercent: amount,
              scale: 1.14,
              ease: 'none',
              scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
            },
          );
        }

        // Measured, one-after-another entrances.
        for (const group of gsap.utils.toArray<HTMLElement>('[data-stagger]')) {
          gsap.from(group.children, {
            y: 56,
            autoAlpha: 0,
            duration: 1.35,
            ease: 'power3.out',
            stagger: 0.14,
            scrollTrigger: { trigger: group, start: 'top 86%', once: true },
          });
        }
        return () => { near.disconnect(); view.disconnect(); };
      });

      // Late-loading images change heights; measure again once the page settles.
      refresh = window.setTimeout(() => ScrollTrigger.refresh(), 1200);
    };

    // On a full page load the opening screen still covers the page: let the page
    // finish loading first. Later navigations set up at once.
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      setUp();
    };
    let cap = 0;
    if (document.readyState === 'complete') start();
    else {
      window.addEventListener('load', start, { once: true });
      cap = window.setTimeout(start, 3000);
    }
    return () => {
      started = true;
      window.removeEventListener('load', start);
      window.clearTimeout(cap);
      window.clearTimeout(refresh);
      splits.forEach((s) => s.revert());
      mm.revert();
    };
  }, [pathname]);

  return null;
}
