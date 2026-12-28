'use client';

import type { Locale } from '@/lib/i18n';
import { isTranslated } from '@/lib/translate';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import styles from './BookingModule.module.css';
import { usePopover } from './usePopover';

/**
 * Pickup time as a list of half hours, 00:00 to 23:30, opened by clicking
 * anywhere on the field. Times already past are greyed out when the pickup
 * date is today. The value travels in a hidden input as HH:MM.
 *
 * Keyboard: Up / Down move, Page Up / Down jump two hours, Home / End go to
 * the ends, Enter or Space picks, Escape closes.
 */

const TIMES = Array.from({ length: 48 }, (_, i) => `${String(Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`);
const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));

type Props = {
  locale: Locale;
  name: string;
  value: string;
  onChange: (time: string) => void;
  /** Earliest selectable time (HH:MM), when the date is today. */
  min?: string;
  placeholder: string;
  labelId: string;
  label: string;
};

export default function TimePicker({ locale, name, value, onChange, min, placeholder, labelId, label }: Props) {
  const display = (time: string) => isTranslated(locale)
    ? new Date('2000-01-01T' + time).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })
    : time;
  const id = useId();
  const listId = `${id}-list`;
  const btnRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const { open, setOpen, rootRef, alignEnd } = usePopover(btnRef, 160);

  const blocked = useMemo(() => {
    const floor = min ? minutes(min) : -1;
    return (t: string) => minutes(t) < floor;
  }, [min]);
  const firstOpen = TIMES.findIndex((t) => !blocked(t));

  const [active, setActive] = useState(0);

  // Keep the active option in view inside the list (never scrolls the page).
  // Declared before the opening effect: on the opening render this runs with
  // the previous option, and the opening effect then sets the scroll it wants.
  useEffect(() => {
    if (!open || !listRef.current) return;
    const list = listRef.current;
    const el = list.children[active] as HTMLElement | undefined;
    if (!el) return;
    if (el.offsetTop < list.scrollTop) list.scrollTop = el.offsetTop;
    else if (el.offsetTop + el.offsetHeight > list.scrollTop + list.clientHeight)
      list.scrollTop = el.offsetTop + el.offsetHeight - list.clientHeight;
  }, [open, active]);

  // Open on the chosen time, else 08:00, else the first time still possible
  // today, with that option a couple of rows from the top of the list.
  useEffect(() => {
    if (!open) return;
    const chosen = TIMES.indexOf(value);
    const morning = TIMES.indexOf('08:00');
    const start = chosen >= 0 && !blocked(value) ? chosen : Math.max(morning, firstOpen);
    const index = start >= 0 ? start : 0;
    setActive(index);
    const list = listRef.current;
    if (list) {
      const el = list.children[index] as HTMLElement | undefined;
      if (el) list.scrollTop = Math.max(0, el.offsetTop - 2 * el.offsetHeight);
      list.focus({ preventScroll: true });
    }
  }, [open, value, blocked, firstOpen]);

  const pick = (i: number) => {
    const t = TIMES[i];
    if (!t || blocked(t)) return;
    onChange(t);
    setOpen(false);
    btnRef.current?.focus();
  };

  const step = (from: number, dir: number) => {
    let i = from;
    do i += dir;
    while (i >= 0 && i < TIMES.length && blocked(TIMES[i]));
    return i < 0 || i >= TIMES.length ? from : i;
  };

  const onKey = (e: React.KeyboardEvent) => {
    const map: Record<string, () => number> = {
      ArrowDown: () => step(active, 1),
      ArrowUp: () => step(active, -1),
      PageDown: () => Math.min(TIMES.length - 1, active + 4),
      PageUp: () => Math.max(firstOpen, active - 4),
      Home: () => firstOpen,
      End: () => TIMES.length - 1,
    };
    if (map[e.key]) {
      e.preventDefault();
      setActive(map[e.key]());
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      pick(active);
    }
  };

  return (
    <div ref={rootRef} className={styles.picker}>
      <input type="hidden" name={name} value={value} />
      <button
        ref={btnRef}
        id={id}
        type="button"
        className={styles.pickerBtn}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-labelledby={`${labelId} ${id}`}
        onClick={() => setOpen(!open)}
        onKeyDown={(e) => {
          if (!open && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
            e.preventDefault();
            setOpen(true);
          }
        }}
      >
        <span className={value ? undefined : styles.pickerEmpty}>{value ? display(value) : placeholder}</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={styles.pickerIcon}>
          <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2" />
          <path d="M8 4.8V8l2.2 1.4" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>

      {open ? (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          data-lenis-prevent
          aria-label={label}
          aria-activedescendant={`${id}-o${active}`}
          className={`${styles.pop} ${styles.timeList} ${alignEnd ? styles.popEnd : ''}`}
          onKeyDown={onKey}
        >
          {TIMES.map((t, i) => {
            const isBlocked = blocked(t);
            return (
              <li
                key={t}
                id={`${id}-o${i}`}
                role="option"
                aria-selected={t === value}
                aria-disabled={isBlocked || undefined}
                data-active={i === active || undefined}
                className={styles.timeOption}
                onPointerMove={() => !isBlocked && setActive(i)}
                onClick={() => pick(i)}
              >
                {display(t)}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
