'use client';

import type { Locale } from '@/lib/i18n';
import { useTranslations } from '@/components/site/Translations';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { normalise, places, type Place } from '@/lib/quote';
import styles from './BookingModule.module.css';

/**
 * Pickup / drop-off field: free text, with HTH's place list as suggestions.
 * Typing filters the list; the chevron always opens the whole list, so a
 * filled-in place can be swapped without clearing the field first (which a
 * native <datalist> cannot do). Anything typed that is not in the list still
 * goes through the map lookup in BookingModule.
 *
 * Keyboard: Down / Up move, Enter picks, Escape closes.
 */

type Props = {
  name: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  labelId: string;
  locale: Locale;
  required?: boolean;
};

export default function PlaceInput({ name, value, onChange, placeholder, labelId, locale, required }: Props) {
  const { text } = useTranslations(locale);
  const en = locale !== 'vi';
  const id = useId();
  const listId = `${id}-list`;
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [active, setActive] = useState(-1);

  const nameOf = (p: Place) => (en ? text(p.en) : p.vi);

  const options = useMemo(() => {
    const q = normalise(value);
    if (showAll || !q) return places;
    // Names that start with what was typed first, then names containing it,
    // then places matched only through a landmark or hotel keyword.
    const rank = (p: Place) => {
      const n = normalise(nameOf(p));
      if (n.startsWith(q)) return 0;
      if (n.includes(q) || normalise(p.vi).includes(q) || normalise(p.en).includes(q)) return 1;
      return p.kw.some((k) => k.includes(q)) ? 2 : -1;
    };
    return places
      .map((p, i) => ({ p, i, r: rank(p) }))
      .filter((x) => x.r >= 0)
      .sort((a, b) => a.r - b.r || a.i - b.i)
      .map((x) => x.p);
  }, [value, showAll, en, text]);

  const expanded = open && options.length > 0;

  // Close on a click, tap or focus anywhere outside the field.
  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open]);

  // Keep the highlighted option in view inside the list.
  useEffect(() => {
    const list = listRef.current;
    if (!expanded || !list || active < 0) return;
    const el = list.children[active] as HTMLElement | undefined;
    if (!el) return;
    if (el.offsetTop < list.scrollTop) list.scrollTop = el.offsetTop;
    else if (el.offsetTop + el.offsetHeight > list.scrollTop + list.clientHeight)
      list.scrollTop = el.offsetTop + el.offsetHeight - list.clientHeight;
  }, [expanded, active]);

  const choose = (p: Place) => {
    onChange(nameOf(p));
    setOpen(false);
    setShowAll(false);
    setActive(-1);
  };

  const toggleAll = () => {
    if (expanded && showAll) {
      setOpen(false);
      return;
    }
    setShowAll(true);
    setOpen(true);
    setActive(places.findIndex((p) => nameOf(p) === value));
    inputRef.current?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!expanded) {
        setOpen(true);
        setActive(0);
        return;
      }
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setActive((i) => (i + step + options.length) % options.length);
    } else if (e.key === 'Enter' && expanded && active >= 0) {
      e.preventDefault();
      choose(options[active]);
    } else if (e.key === 'Escape' && open) {
      e.preventDefault();
      setOpen(false);
    }
  };

  return (
    <div className={styles.place} ref={rootRef}>
      <input
        ref={inputRef}
        name={name}
        required={required}
        maxLength={160}
        autoComplete="off"
        placeholder={placeholder}
        value={value}
        role="combobox"
        aria-labelledby={labelId}
        aria-autocomplete="list"
        aria-expanded={expanded}
        aria-controls={listId}
        aria-activedescendant={expanded && active >= 0 ? `${id}-o${active}` : undefined}
        onChange={(e) => {
          onChange(e.target.value);
          setShowAll(false);
          setOpen(true);
          setActive(-1);
        }}
        onKeyDown={onKeyDown}
      />
      <button
        type="button"
        className={styles.placeToggle}
        tabIndex={-1}
        aria-label={en ? text('Show places') : 'Xem danh sách địa điểm'}
        aria-expanded={expanded && showAll}
        onPointerDown={(e) => e.preventDefault()}
        onClick={toggleAll}
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="m3.5 6 4.5 4.5L12.5 6" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </button>
      {expanded ? (
        <ul id={listId} ref={listRef} role="listbox" className={`${styles.pop} ${styles.placeList}`}>
          {options.map((p, i) => (
            <li
              key={p.id}
              id={`${id}-o${i}`}
              role="option"
              aria-selected={nameOf(p) === value}
              data-active={i === active ? '' : undefined}
              className={styles.timeOption}
              onPointerDown={(e) => e.preventDefault()}
              onPointerEnter={() => setActive(i)}
              onClick={() => choose(p)}
            >
              {nameOf(p)}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
