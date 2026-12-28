'use client';

import { useTranslations } from '@/components/site/Translations';
import type { Locale } from '@/lib/i18n';

import { useEffect, useRef, useState } from 'react';
import { track } from '@/lib/analytics';
import styles from './reading.module.css';

export interface Part { id: string; title: string }

/**
 * A slim strip under the header while a guide is being read: the current part,
 * how far along the reader is, and the minutes left. Tapping it lists the parts.
 */
export default function ReadingBar({ parts, minutes, target, locale }: {
  parts: Part[]; minutes: number; target: string; locale: Locale;
}) {
  const [progress, setProgress] = useState(0);
  const [shown, setShown] = useState(false);
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  const sent = useRef<Record<number, boolean>>({});

  useEffect(() => {
    const body = document.getElementById(target);
    if (!body) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = body.getBoundingClientRect();
      const line = window.innerHeight * 0.75;
      const done = Math.min(1, Math.max(0, (line - box.top) / Math.max(box.height, 1)));
      setProgress(done);
      setShown(box.top < 120 && box.bottom > 160);
      let at = 0;
      parts.forEach((part, i) => {
        const node = document.getElementById(part.id);
        if (node && node.getBoundingClientRect().top < 180) at = i;
      });
      setCurrent(at);
      for (const mark of [50, 90] as const) {
        if (box.top < 0 && done * 100 >= mark && !sent.current[mark]) {
          sent.current[mark] = true;
          track(mark === 50 ? 'article_read_50' : 'article_read_90', { page: window.location.pathname });
        }
      }
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(measure); };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [parts, target]);

  useEffect(() => { if (!shown) setOpen(false); }, [shown]);

  const percent = Math.round(progress * 100);
  const left = Math.max(1, Math.ceil(minutes * (1 - progress)));
  const { text } = useTranslations(locale);
  const status = locale === 'vi'
    ? percent >= 97 ? 'Đã đọc xong' : `${percent}%, còn ${left} phút`
    : percent >= 97 ? text('Finished') : text('{percent}%, {left} min left', { percent, left });

  return (
    <div className={`${styles.bar} ${shown ? styles.barOn : ''}`} inert={!shown}>
      <button type="button" className={styles.barButton} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className={styles.barTitle}>{parts[current]?.title}</span>
        <span className={styles.barStatus}>{status}</span>
        <span className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`} aria-hidden="true" />
      </button>
      <div className={styles.barTrack} aria-hidden="true"><span style={{ transform: `scaleX(${progress})` }} /></div>
      {open ? (
        <ol className={styles.barList}>
          {parts.map((part, i) => (
            <li key={part.id}>
              <a href={`#${part.id}`} aria-current={i === current || undefined} onClick={() => setOpen(false)}>{part.title}</a>
            </li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}
