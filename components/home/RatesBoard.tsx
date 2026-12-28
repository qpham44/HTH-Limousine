'use client';

import { useTranslations } from '@/components/site/Translations';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { rateColumns, type RateColumn, type RateRow } from '@/data/rates';
import { formatVnd } from '@/lib/quote';
import type { Locale } from '@/lib/i18n';
import styles from './RatesBoard.module.css';

/**
 * Homepage rate table, Apple-style: a segmented control picks the vehicle.
 * Wide screens keep the whole table and light up the chosen column; phones
 * show one column at a time, so nothing scrolls sideways.
 */
export default function RatesBoard({
  rows,
  locale,
  routeLabel,
  onRequest,
  caption,
  pickLabel,
}: {
  rows: RateRow[];
  locale: Locale;
  routeLabel: string;
  onRequest: string;
  caption: string;
  pickLabel: string;
}) {
  const { text } = useTranslations(locale);
  const en = locale !== 'vi';
  const [col, setCol] = useState<RateColumn>('carnival');
  const [tick, setTick] = useState(0);

  const segRef = useRef<HTMLDivElement | null>(null);
  const [thumb, setThumb] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const measure = useCallback(() => {
    const root = segRef.current;
    const active = root?.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
    if (!root || !active) return;
    setThumb({ x: active.offsetLeft, y: active.offsetTop, w: active.offsetWidth, h: active.offsetHeight });
    if (root.scrollWidth > root.clientWidth) {
      root.scrollTo({ left: active.offsetLeft - (root.clientWidth - active.offsetWidth) / 2, behavior: 'smooth' });
    }
  }, []);
  useLayoutEffect(measure, [col, measure]);
  useEffect(() => {
    const el = segRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  const choose = (key: RateColumn) => {
    if (key === col) return;
    setCol(key);
    setTick((n) => n + 1);
  };

  const price = (v: number | null) => (v === null ? onRequest : formatVnd(v, locale));

  return (
    <div className={styles.board}>
      <div ref={segRef} className={styles.seg} role="group" aria-label={pickLabel}>
        {thumb ? (
          <span
            className={styles.thumb}
            aria-hidden="true"
            style={{ width: thumb.w, height: thumb.h, transform: `translate(${thumb.x}px, ${thumb.y}px)` }}
          />
        ) : null}
        {rateColumns.map((c) => (
          <button
            key={c.key}
            type="button"
            className={styles.segItem}
            aria-pressed={col === c.key}
            onClick={() => choose(c.key)}
          >
            {text(c.short)}
          </button>
        ))}
      </div>

      <div className={styles.card}>
        <table className={styles.table} data-col={col}>
          <caption className={styles.caption}>{caption}</caption>
          <thead>
            <tr>
              <th scope="col">{routeLabel}</th>
              {rateColumns.map((c) => (
                <th
                  key={c.key}
                  scope="col"
                  className={c.key === col ? styles.on : styles.off}
                  aria-current={c.key === col ? 'true' : undefined}
                >
                  <button type="button" className={styles.colBtn} onClick={() => choose(c.key)} tabIndex={-1}>
                    {text(c.short)}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={`${row.route}-${row.duration}`}>
                <th scope="row">
                  <span className={styles.route}>{en ? text(row.routeEn) : row.route}</span>
                  <span className={styles.dur}>{(en ? text(row.durationEn) : row.duration).replace(' · ', ', ')}</span>
                </th>
                {rateColumns.map((c) => (
                  <td key={c.key} className={c.key === col ? styles.on : styles.off}>
                    <span key={c.key === col ? tick : 0} className={c.key === col ? styles.flip : undefined}>
                      {price(row.prices[c.key])}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
