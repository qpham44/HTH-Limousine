'use client';

import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

/**
 * Open / close state for the booking form's calendar and time list: closes on
 * a click or tap outside, on Escape (focus returns to the trigger), and when
 * focus leaves the field. `alignEnd` is true when the popover, `width` px
 * wide, would run off the right edge, so it opens leftwards instead.
 */
export function usePopover(trigger: RefObject<HTMLButtonElement | null>, width: number) {
  const [open, setOpenState] = useState(false);
  const [alignEnd, setAlignEnd] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const setOpen = useCallback(
    (next: boolean) => {
      if (next && trigger.current) {
        const r = trigger.current.getBoundingClientRect();
        setAlignEnd(r.left + width > window.innerWidth - 12);
      }
      setOpenState(next);
    },
    [trigger, width],
  );

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpenState(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpenState(false);
        trigger.current?.focus();
      }
    };
    const onFocus = (e: FocusEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpenState(false);
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    document.addEventListener('focusin', onFocus);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('focusin', onFocus);
    };
  }, [open, trigger]);

  return { open, setOpen, rootRef, alignEnd };
}
