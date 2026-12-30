'use client';
import { isTranslated } from '@/lib/translate';
import { calendarLocale, type Locale } from '@/lib/i18n';

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import styles from './BookingModule.module.css';
import { usePopover } from './usePopover';

/**
 * A date field that opens a month calendar on click: the whole field is the
 * trigger, not a tiny browser icon, and the date reads dd/mm/yyyy whatever
 * the visitor's browser locale. Weeks start on Monday. The value travels in
 * a hidden input as YYYY-MM-DD, the same format the native field sent.
 *
 * Keyboard: arrows move by day and week, Page Up / Down by month, Home / End
 * to the week's ends, Enter or Space picks, Escape closes.
 */

type Props = {
  name: string;
  value: string;
  onChange: (iso: string) => void;
  /** Earliest selectable day, YYYY-MM-DD. */
  min?: string;
  disabled?: boolean;
  placeholder: string;
  labelId: string;
  locale: Locale;
  labels: { prevMonth: string; nextMonth: string; choose: string };
};

const pad = (n: number) => String(n).padStart(2, '0');
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s: string) => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
};
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d: Date, n: number) => {
  const target = new Date(d.getFullYear(), d.getMonth() + n, 1);
  const last = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  return new Date(target.getFullYear(), target.getMonth(), Math.min(d.getDate(), last));
};
export const formatDmy = (s: string) => {
  const [y, m, d] = s.split('-');
  return `${d}/${m}/${y}`;
};

const WEEKDAYS = {
  vi: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
  en: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
};
const monthTitle = (d: Date, locale: Locale) =>
  locale === 'vi'
    ? `Tháng ${d.getMonth() + 1}, ${d.getFullYear()}`
    : d.toLocaleDateString(locale === 'en' ? 'en-GB' : calendarLocale(locale), { month: 'long', year: 'numeric' });
const dayLabel = (d: Date, locale: Locale) =>
  d.toLocaleDateString(locale === 'en' ? 'en-GB' : calendarLocale(locale), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

export default function DatePicker({ name, value, onChange, min, disabled, placeholder, labelId, locale, labels }: Props) {
  const id = useId();
  const btnRef = useRef<HTMLButtonElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const { open, setOpen, rootRef, alignEnd } = usePopover(btnRef, 312);

  const minDate = useMemo(() => (min ? parse(min) : null), [min]);
  const start = useCallback(() => {
    const today = new Date();
    const base = value ? parse(value) : minDate && minDate > today ? minDate : today;
    return new Date(base.getFullYear(), base.getMonth(), base.getDate());
  }, [value, minDate]);
  const [focus, setFocus] = useState<Date>(() => start());
  // Whether the focused day should also take keyboard focus: on opening and
  // when moving with the keys, not when the month buttons are clicked.
  const focusGrid = useRef(false);
  const move = (d: Date, toGrid: boolean) => {
    focusGrid.current = toGrid;
    setFocus(minDate && d < minDate ? minDate : d);
  };

  // Each opening starts on the chosen day, or the first day that can be chosen.
  useEffect(() => {
    if (!open) return;
    focusGrid.current = true;
    setFocus(start());
  }, [open, start]);

  useEffect(() => {
    if (!open || !focusGrid.current) return;
    const el = gridRef.current?.querySelector<HTMLButtonElement>(`[data-day="${iso(focus)}"]`);
    el?.focus({ preventScroll: true });
  }, [open, focus]);

  const blocked = (d: Date) => Boolean(minDate && d < minDate);

  const pick = (d: Date) => {
    if (blocked(d)) return;
    onChange(iso(d));
    setOpen(false);
    btnRef.current?.focus();
  };

  const onKey = (e: React.KeyboardEvent) => {
    const moves: Record<string, () => Date> = {
      ArrowLeft: () => addDays(focus, -1),
      ArrowRight: () => addDays(focus, 1),
      ArrowUp: () => addDays(focus, -7),
      ArrowDown: () => addDays(focus, 7),
      PageUp: () => addMonths(focus, -1),
      PageDown: () => addMonths(focus, 1),
      Home: () => addDays(focus, -((focus.getDay() + 6) % 7)),
      End: () => addDays(focus, 6 - ((focus.getDay() + 6) % 7)),
    };
    if (moves[e.key]) {
      e.preventDefault();
      move(moves[e.key](), true);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      pick(focus);
    }
  };

  // Six rows of seven days, Monday first, around the focused month.
  const first = new Date(focus.getFullYear(), focus.getMonth(), 1);
  const lead = (first.getDay() + 6) % 7;
  const days = Array.from({ length: 42 }, (_, i) => addDays(first, i - lead));
  const todayIso = iso(new Date());
  const canGoBack = !minDate || new Date(focus.getFullYear(), focus.getMonth(), 0) >= minDate;

  return (
    <div ref={rootRef} className={styles.picker}>
      <input type="hidden" name={name} value={value} />
      <button
        ref={btnRef}
        id={id}
        type="button"
        className={styles.pickerBtn}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-labelledby={`${labelId} ${id}`}
        disabled={disabled}
        onClick={() => setOpen(!open)}
      >
        <span className={value ? undefined : styles.pickerEmpty}>{value ? isTranslated(locale) ? parse(value).toLocaleDateString(calendarLocale(locale)) : formatDmy(value) : placeholder}</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={styles.pickerIcon}>
          <rect x="2" y="3.5" width="12" height="10.5" rx="1" stroke="currentColor" strokeWidth="1.2" />
          <path d="M2 6.5h12M5.5 2v3M10.5 2v3" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>

      {open ? (
        <div
          className={`${styles.pop} ${styles.calendar} ${alignEnd ? styles.popEnd : ''}`}
          role="dialog"
          aria-modal="false"
          aria-label={labels.choose}
        >
          <div className={styles.calHead}>
            <button
              type="button"
              className={styles.calNav}
              aria-label={labels.prevMonth}
              disabled={!canGoBack}
              onClick={() => move(addMonths(focus, -1), false)}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M8.5 3 4.5 7l4 4" stroke="currentColor" strokeWidth="1.4" /></svg>
            </button>
            <span className={styles.calTitle} aria-live="polite">{monthTitle(focus, locale)}</span>
            <button type="button" className={styles.calNav} aria-label={labels.nextMonth} onClick={() => move(addMonths(focus, 1), false)}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="m5.5 3 4 4-4 4" stroke="currentColor" strokeWidth="1.4" /></svg>
            </button>
          </div>

          <div className={styles.calWeek} aria-hidden="true">
            {(locale === 'en' || locale === 'vi' ? WEEKDAYS[locale] : Array.from({ length: 7 }, (_, i) => new Date(2024, 0, i + 1).toLocaleDateString(calendarLocale(locale), { weekday: 'short' }))).map((w, i) => <span key={i}>{w}</span>)}
          </div>

          <div ref={gridRef} className={styles.calGrid} role="grid" onKeyDown={onKey}>
            {Array.from({ length: 6 }, (_, row) => (
              <div key={row} role="row" className={styles.calRow}>
                {days.slice(row * 7, row * 7 + 7).map((d) => {
                  const key = iso(d);
                  const outside = d.getMonth() !== focus.getMonth();
                  const isBlocked = blocked(d);
                  return (
                    <span key={key} role="gridcell" aria-selected={key === value}>
                      <button
                        type="button"
                        data-day={key}
                        className={styles.calDay}
                        data-outside={outside || undefined}
                        data-today={key === todayIso || undefined}
                        data-selected={key === value || undefined}
                        tabIndex={key === iso(focus) ? 0 : -1}
                        aria-label={dayLabel(d, locale)}
                        aria-disabled={isBlocked || undefined}
                        disabled={isBlocked}
                        onClick={() => pick(d)}
                      >
                        {d.getDate().toLocaleString(locale)}
                      </button>
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
