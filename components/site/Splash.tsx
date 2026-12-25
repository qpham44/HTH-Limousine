'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import styles from './Splash.module.css';

/**
 * The opening screen: the HTH mark alone on black while the page loads, then
 * a slow fade into the site. It is part of the server HTML, so it covers the
 * first paint, and it shows once per full page load (client navigations keep
 * the shell mounted, so it never returns).
 *
 * It leaves once the page has loaded and the mark has been seen for a moment.
 * If scripts never run, a CSS animation takes it away after a few seconds.
 *
 * On phones the stylesheet alone fades it, a moment after the first paint: a
 * slow phone needs several seconds to start the scripts, and the first screen
 * is readable without them.
 */
const MIN_MS = 1100;
const MAX_MS = 3500;
const FADE_MS = 700;

export default function Splash() {
  const [phase, setPhase] = useState<'on' | 'leaving' | 'gone'>('on');

  useEffect(() => {
    if (window.matchMedia('(max-width: 600px)').matches) {
      const done = window.setTimeout(() => setPhase('gone'), MAX_MS);
      return () => window.clearTimeout(done);
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    const min = reduced ? 300 : MIN_MS;
    let leaveTimer = 0;
    let goneTimer = 0;

    const leave = () => {
      if (leaveTimer) return;
      const wait = Math.max(0, min - (performance.now() - start));
      leaveTimer = window.setTimeout(() => {
        setPhase('leaving');
        goneTimer = window.setTimeout(() => setPhase('gone'), FADE_MS);
      }, wait);
    };

    if (document.readyState === 'complete') leave();
    else window.addEventListener('load', leave, { once: true });
    const cap = window.setTimeout(leave, MAX_MS);

    return () => {
      window.removeEventListener('load', leave);
      window.clearTimeout(cap);
      window.clearTimeout(leaveTimer);
      window.clearTimeout(goneTimer);
    };
  }, []);

  if (phase === 'gone') return null;

  return (
    <div className={styles.splash} data-leaving={phase === 'leaving' || undefined} aria-hidden="true">
      {/* Same source and size as the header mark, so it is one download. */}
      <Image src="/img/logo-mark-2.png" alt="" width={547} height={360} priority className={styles.mark} />
    </div>
  );
}
