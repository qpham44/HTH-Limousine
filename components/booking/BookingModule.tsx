'use client';

import { useTranslations } from '@/components/site/Translations';

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import DatePicker, { formatDmy } from './DatePicker';
import TimePicker from './TimePicker';
import PlaceInput from './PlaceInput';
import dynamic from 'next/dynamic';
import {
  formatDuration,
  formatVnd,
  legFor,
  matchPlace,
  places,
  quote,
  typicalMinutes,
  vehicleForGroup,
  type Place,
  type VehicleKey,
} from '@/lib/quote';
import { fleet } from '@/data/fleet';
import { site } from '@/lib/site';
import Link from 'next/link';
import { isTranslated, type Translate } from '@/lib/translate';
import { calendarLocale, paths, t, type Locale } from '@/lib/i18n';
import { track } from '@/lib/analytics';
import InView from '@/components/site/InView';
import styles from './BookingModule.module.css';

const QuoteMap = dynamic(() => import('./QuoteMap'), { ssr: false });

interface Sent {
  summary: string;
  message: string;
  delivered: boolean;
}

interface Located {
  label: string;
  full: string;
  lat: number;
  lng: number;
}

/** Local calendar date, not UTC: in Vietnam the two disagree until 07:00. */
function localIso(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function phoneDigits(value: string): number {
  return value.replace(/\D/g, '').length;
}

/**
 * A typed place resolves first against HTH's own list, then — only if that
 * fails — against the map geocoder, debounced so it runs once the customer
 * pauses rather than on every keystroke.
 */
function useResolvedPlace(text: string, translate: Translate) {
  const q = text.trim();
  const local = useMemo(() => places.find((p) => translate(p.en) === q) ?? matchPlace(q), [q, translate]);
  const [found, setFound] = useState<Record<string, (Place & { full: string }) | null>>({});
  const known = q in found;

  useEffect(() => {
    if (local || q.length < 3 || known) return;
    let cancelled = false;
    const controller = new AbortController();

    const timer = setTimeout(async () => {
      let place: (Place & { full: string }) | null = null;
      try {
        const response = await fetch(`/api/geocode?q=${encodeURIComponent(q)}`, { signal: controller.signal });
        const json = response.ok ? ((await response.json()) as { place: Located | null }) : null;
        const hit = json?.place;
        if (hit) {
          place = {
            id: `geo:${hit.lat.toFixed(4)},${hit.lng.toFixed(4)}`,
            vi: hit.label,
            en: hit.label,
            full: hit.full,
            lat: hit.lat,
            lng: hit.lng,
            kw: [],
            approx: true,
          };
        }
      } catch {
        if (cancelled) return;
      }
      if (cancelled) return;
      setFound((prev) => ({ ...prev, [q]: place }));
    }, 650);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      controller.abort();
    };
  }, [q, local, known]);

  const place: (Place & { full?: string }) | null = local ?? found[q] ?? null;
  return { place, searching: !local && !known && q.length >= 3 };
}

/* Apple-style segmented control: one white thumb slides under the chosen
   option instead of each button repainting on its own. */
function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
}: {
  options: readonly { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
  label: string;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [thumb, setThumb] = useState<{ x: number; y: number; w: number; h: number } | null>(null);

  const measure = useCallback(() => {
    const root = rootRef.current;
    const active = root?.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
    if (!root || !active) return;
    setThumb({ x: active.offsetLeft, y: active.offsetTop, w: active.offsetWidth, h: active.offsetHeight });
    if (root.scrollWidth > root.clientWidth) {
      root.scrollTo({ left: active.offsetLeft - (root.clientWidth - active.offsetWidth) / 2, behavior: 'smooth' });
    }
  }, []);

  useLayoutEffect(measure, [value, measure]);
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    return () => ro.disconnect();
  }, [measure]);

  return (
    <div ref={rootRef} className={`${styles.seg} ${className ?? ''}`} role="group" aria-label={label}>
      {thumb ? (
        <span
          className={styles.segThumb}
          aria-hidden="true"
          style={{ width: thumb.w, height: thumb.h, transform: `translate(${thumb.x}px, ${thumb.y}px)` }}
        />
      ) : null}
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          className={styles.segItem}
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/* Eases a number to its new value, so the estimate counts rather than jumps. */
function useTween(target: number | null, ms = 520): number | null {
  const [shown, setShown] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (target === null) {
      from.current = null;
      setShown(null);
      return;
    }
    const start = from.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (start === null || reduce || start === target) {
      from.current = target;
      setShown(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / ms);
      const e = 1 - Math.pow(1 - k, 3);
      const v = start + (target - start) * e;
      from.current = v;
      setShown(k < 1 ? Math.round(v / 10000) * 10000 : target);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return shown;
}

export default function BookingModule({
  locale = 'vi',
  variant = 'panel',
}: {
  locale?: Locale;
  /** 'overlay' sits the module as glass over a photograph, e.g. the homepage hero. */
  variant?: 'panel' | 'overlay';
}) {
  const { messages, text } = useTranslations(locale);
  const copy = useMemo(() => t(locale, messages).booking, [locale, messages]);
  const en = locale !== 'vi';

  const [service, setService] = useState<string>('daily');
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [vehicle, setVehicle] = useState<VehicleKey>('auto');
  const [pax, setPax] = useState('2');
  // Trip length suggested by the journey map, until the customer picks dates.
  const [planned, setPlanned] = useState<{ to: string; days: number } | null>(null);
  // Most requests are there-and-back, so the form starts on a round trip.
  const [roundTrip, setRoundTrip] = useState(true);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<Sent | null>(null);
  const [minDate, setMinDate] = useState<string | undefined>(undefined);
  const [route, setRoute] = useState<{ key: string; km: number; minutes: number; path: [number, number][] } | null>(null);

  const formRef = useRef<HTMLFormElement | null>(null);
  const mountedAt = useRef(0);
  const trackedKey = useRef('');

  useEffect(() => {
    mountedAt.current = Date.now();
    setMinDate(localIso(new Date()));
  }, []);

  /* A destination chosen elsewhere (the journey map, or ?to= on the booking
     page) arrives as the drop-off. The customer still checks and sends it. */
  useEffect(() => {
    const vehicleKeys = ['bmw', 'carnival', 'transit16', 'transitdcar', 'solati', 'bus29', 'bus45'];
    const applyExtras = (pax?: number, vehicle?: string, round?: boolean) => {
      if (vehicle && vehicleKeys.includes(vehicle)) setVehicle(vehicle as VehicleKey);
      if (typeof round === 'boolean') setRoundTrip(round);
      if (pax && pax > 0) {
        setPax(String(Math.min(Math.round(pax), 47)));
      }
    };
    const planDays = (place: string, count?: number) =>
      setPlanned(count && count > 1 && count <= 30 ? { to: place, days: Math.round(count) } : null);
    const params = new URLSearchParams(window.location.search);
    const to = params.get('to');
    if (to) {
      setDropoff(to.slice(0, 120));
      const trip = params.get('chuyen');
      applyExtras(Number(params.get('pax')) || undefined, params.get('xe') ?? undefined, trip ? trip === 'khu-hoi' : undefined);
      planDays(to.slice(0, 120), Number(params.get('ngay')));
    }
    const onPrefill = (e: Event) => {
      const detail = (e as CustomEvent<{ dropoff?: string; pax?: number; vehicle?: string; roundTrip?: boolean; days?: number }>).detail;
      if (detail?.dropoff) {
        setSent(null);
        setDropoff(detail.dropoff.slice(0, 120));
        applyExtras(detail.pax, detail.vehicle, detail.roundTrip);
        planDays(detail.dropoff.slice(0, 120), detail.days);
      }
    };
    window.addEventListener('hth:prefill', onPrefill);
    return () => window.removeEventListener('hth:prefill', onPrefill);
  }, []);

  // A return can't be before the pickup: clear it if the pickup moves past it.
  useEffect(() => {
    if (returnDate && date && returnDate < date) setReturnDate('');
  }, [date, returnDate]);

  // On today's date, only half hours still ahead can be picked.
  const minTime = useMemo(() => {
    if (!date || date !== minDate) return undefined;
    const now = new Date();
    const next = Math.ceil((now.getHours() * 60 + now.getMinutes() + 1) / 30) * 30;
    if (next >= 24 * 60) return '24:00';
    return `${String(Math.floor(next / 60)).padStart(2, '0')}:${String(next % 60).padStart(2, '0')}`;
  }, [date, minDate]);

  const origin = useResolvedPlace(pickup, text);
  const destination = useResolvedPlace(dropoff, text);
  const from = origin.place;
  const to = destination.place;
  const searching = origin.searching || destination.searching;
  const sameArea = Boolean(from && to && from.id === to.id);

  /* Live road route from OSRM, with the measured table as the fallback. */
  useEffect(() => {
    if (!from || !to || sameArea) { setRoute(null); return; }
    const key = `${from.id}|${to.id}`;
    if (route?.key === key) return;

    const controller = new AbortController();
    const url =
      `https://router.project-osrm.org/route/v1/driving/${from.lng},${from.lat};${to.lng},${to.lat}` +
      '?overview=full&geometries=geojson';

    fetch(url, { signal: controller.signal })
      .then((r) => r.json())
      .then((json) => {
        const found = json?.routes?.[0];
        if (!found) throw new Error('no route');
        const km = Math.round(found.distance / 1000);
        setRoute({
          key,
          km,
          minutes: Math.max(Math.round(found.duration / 60), typicalMinutes(km)),
          path: found.geometry.coordinates.map((c: [number, number]) => [c[1], c[0]] as [number, number]),
        });
      })
      .catch(() => { /* the measured table covers it */ });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [from, to, sameArea]);

  /* Pickup and return days both count: 2 to 4 December is 3. */
  const days = useMemo(() => {
    if (!roundTrip) return 1;
    if (!date || !returnDate) return planned && planned.to === dropoff ? planned.days : 1;
    const [y1, m1, d1] = date.split('-').map(Number);
    const [y2, m2, d2] = returnDate.split('-').map(Number);
    const span = Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86_400_000);
    return Math.max(1, span + 1);
  }, [roundTrip, date, returnDate, planned, dropoff]);

  const priced = vehicle === 'auto' ? vehicleForGroup(Number(pax) || 1) : vehicle;

  /* Distance, drive time and the indicative band. */
  const estimate = useMemo(() => {
    if (!from || !to) return null;
    const approx = Boolean(from.approx || to.approx);
    if (sameArea) {
      return { km: null, minutes: null, band: quote({ from, to, km: 0, vehicle: priced, roundTrip, days, service }), measured: false, live: false, approx, sameArea: true };
    }
    const live = route?.key === `${from.id}|${to.id}` ? route : null;
    const table = legFor(from, to);
    // HTH's own measured pairs win; the router only fills the gaps.
    const useLive = live !== null && !table.measured;
    const km = useLive ? live!.km : table.km;
    const minutes = useLive ? live!.minutes : table.minutes;
    const band = quote({ from, to, km, vehicle: priced, roundTrip, days, service });
    return { km, minutes, band, measured: table.measured, live: useLive, approx, sameArea: false };
  }, [from, to, sameArea, route, priced, roundTrip, days, service]);

  useEffect(() => {
    if (!estimate || !from || !to) return;
    const key = `${from.id}|${to.id}`;
    if (trackedKey.current === key) return;
    trackedKey.current = key;
    track('quote_generated', { from: from.id.startsWith('geo:') ? 'address' : from.id, to: to.id.startsWith('geo:') ? 'address' : to.id });
  }, [estimate, from, to]);

  const status = searching
    ? copy.statusSearching
    : estimate
      ? estimate.sameArea
        ? copy.statusSameArea
        : estimate.measured
          ? copy.statusMeasured
          : estimate.approx
            ? copy.statusApprox
            : estimate.live
              ? copy.statusRoad
              : copy.statusEstimate
      : (pickup + dropoff).trim().length > 2
        ? copy.statusUnknownPlace
        : copy.statusRegion;

  const vehicleName = useCallback(
    (key: VehicleKey) => {
      const found = fleet.find((v) => v.key === (key === 'auto' ? priced : key));
      const name = found ? (en ? text(found.nameEn) : found.name) : '';
      if (key !== 'auto') return name;
      return en ? text('{name} (our suggestion)', { name }) : `${name} (HTH đề xuất)`;
    },
    [en, priced, text],
  );

  const onSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (sending) return;
      const data = new FormData(event.currentTarget);
      const get = (name: string) => String(data.get(name) ?? '').trim();

      if (!date || !time) {
        setError(copy.missingDateTime);
        return;
      }
      if (roundTrip && !returnDate) {
        setError(copy.missingReturn);
        return;
      }
      if (roundTrip && returnDate < date) {
        setError(copy.returnBeforePickup);
        return;
      }
      const [y, m, d] = date.split('-').map(Number);
      const [hh, mm] = time.split(':').map(Number);
      if (new Date(y, m - 1, d, hh, mm).getTime() < Date.now() - 5 * 60_000) {
        setError(copy.pastTime);
        return;
      }
      const digits = phoneDigits(get('phone'));
      if (!/^\+?[\d\s().-]+$/.test(get('phone')) || digits < (get('phone').startsWith('+') ? 7 : 9) || digits > 15) {
        setError(copy.invalidPhone);
        return;
      }
      // Nghị định 13/2023: an explicit, unticked-by-default consent, recorded with its time.
      if (data.get('consent') !== 'yes') {
        setError(copy.missingConsent);
        return;
      }
      const consentAt = new Date().toISOString();

      const pax = get('pax');
      // A place written in the customer's language reaches dispatch with its Vietnamese name.
      const forStaff = (typed: string, place: typeof from) =>
        isTranslated(locale) && place && !place.approx && !place.vi.includes(typed) ? `${typed} (${place.vi})` : typed;
      // Customer fallback channels use their language. Dispatch always receives Vietnamese.
      const compose = (lang: Locale) => {
        const en = lang !== 'vi';
        const copy = t(lang, messages).booking;
        const model = fleet.find((v) => v.key === (vehicle === 'auto' ? priced : vehicle))?.name ?? '';
        const car = en ? vehicleName(vehicle) : vehicle === 'auto' ? model + ' (HTH đề xuất)' : model;
        const L = copy.messageLabels;
        const serviceLabel = copy.services.find((s) => s.id === service)?.label ?? '';
        const pickupText = en ? get('pickup') : forStaff(get('pickup'), from);
        const dropoffText = en ? get('dropoff') : forStaff(get('dropoff'), to);
        const located = (typed: string, place: typeof from) =>
          place?.approx && place.full ? `${typed} (${L.located}: ${place.full})` : typed;
        const leg = `${pickupText}${dropoffText ? ` → ${dropoffText}` : ''}`;
        const when = isTranslated(lang) ? new Date(y, m - 1, d, hh, mm).toLocaleString(calendarLocale(lang), { dateStyle: 'short', timeStyle: 'short' }) : `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y} ${time}`;
        const trip = roundTrip ? L.roundTrip : L.oneWay;
        const back = roundTrip && returnDate ? isTranslated(lang) ? new Date(returnDate + 'T00:00').toLocaleDateString(calendarLocale(lang)) : formatDmy(returnDate) : '';

        const estimateText = estimate
          ? [
              estimate.km !== null ? en ? text('{km} km', { km: estimate.km.toLocaleString(lang) }) : `${estimate.km} km` : '',
              days > 1 ? en ? text('{days} days', { days }) : `${days} ngày` : '',
              estimate.band
                ? `${formatVnd(estimate.band.low, lang)} – ${formatVnd(estimate.band.high, lang)}₫`
                : copy.quoteOnRequest,
            ].filter(Boolean).join(' · ')
          : '';

        const summary = isTranslated(lang)
          ? text(back ? '{service} · {leg} · {when} · {pax} pax · {trip} (back {back})' : '{service} · {leg} · {when} · {pax} pax · {trip}', { service: serviceLabel, leg, when, pax, trip, back })
          : `${serviceLabel} · ${leg} · ${when} · ${pax} ${en ? 'pax' : 'khách'} · ${trip.toLowerCase()}${back ? ` (${en ? 'back' : 'về'} ${back})` : ''}`;

        const lines = [
          copy.messageHeading,
          `${L.service}: ${serviceLabel}`,
          `${L.pickup}: ${located(pickupText, from)}`,
          dropoffText ? `${L.dropoff}: ${located(dropoffText, to)}` : '',
          `${L.when}: ${when}`,
          back ? `${L.returnDate}: ${back}` : '',
          `${L.passengers}: ${pax} · ${trip}`,
          `${L.vehicle}: ${car}`,
          estimateText ? `${L.estimate}: ${estimateText}` : '',
          `${L.customer}: ${get('name')} · ${get('phone')}`,
          get('note') ? `${L.note}: ${get('note')}` : '',
          `${en ? text('Consent to data processing') : 'Đồng ý xử lý dữ liệu'}: ${consentAt}`,
        ].filter(Boolean);

        return { summary, message: lines.join('\n'), serviceLabel, trip, estimateText, car };
      };
      const { summary, message } = compose(locale);
      const staff = compose('vi');

      setSending(true);
      setError('');
      let delivered = false;
      try {
        const response = await fetch('/api/lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            summary: staff.summary,
            message: staff.message,
            company: get('company'),
            elapsed: Date.now() - mountedAt.current,
            fields: {
              locale,
              service: staff.serviceLabel,
              pickup: forStaff(get('pickup'), from),
              dropoff: forStaff(get('dropoff'), to),
              date,
              time,
              returnDate: roundTrip ? returnDate : '',
              passengers: pax,
              trip: staff.trip,
              vehicle: staff.car,
              estimate: staff.estimateText,
              name: get('name'),
              phone: get('phone'),
              note: get('note'),
              page: window.location.pathname,
              consentAt,
            },
          }),
        });
        delivered = response.ok && (await response.json())?.delivered === true;
      } catch {
        delivered = false;
      }

      track('booking_submitted', { service, vehicle, round_trip: roundTrip, delivered, locale });

      setSending(false);
      setSent({ summary, message, delivered });
    },
    [sending, service, roundTrip, date, time, returnDate, vehicle, estimate, days, vehicleName, copy, locale, from, to, text, messages, priced],
  );

  const waHref = sent ? `${site.phone.whatsapp}?text=${encodeURIComponent(sent.message)}` : site.phone.whatsapp;
  const mailHref = sent
    ? `mailto:${site.email}?subject=${encodeURIComponent(copy.emailSubject)}&body=${encodeURIComponent(sent.message)}`
    : `mailto:${site.email}`;

  const listId = `hth-places-${locale}`;
  const low = useTween(estimate?.band ? estimate.band.low : null);
  const high = useTween(estimate?.band ? estimate.band.high : null);

  return (
    <div className={`${styles.module} ${variant === 'overlay' ? styles.overlay : ''}`} id="dat-xe">
      <div className={styles.grid}>
        <div className={styles.form}>
          <div className={styles.head}>
            <h2 className={styles.title}>{copy.title}</h2>
            <span className={styles.headNote}>{copy.note}</span>
          </div>

          {sent ? (
            <div className={styles.sent} role="status">
              <div className={styles.sentTop}>
                <span className={styles.tick} aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path className={styles.tickPath} d="m4.5 10.5 3.8 3.8L15.5 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div className="stack stack-10">
                  <h3>{sent.delivered ? copy.sentTitle : copy.sentTitleFallback}</h3>
                  <p className="u-quiet" style={{ fontSize: 15 }}>
                    {sent.delivered ? copy.sentDelivered : copy.sentFallback}
                  </p>
                </div>
              </div>

              <p className={styles.sentSummary}>{sent.summary}</p>

              <div className={styles.sentActions}>
                <a href={site.phone.zalo} target="_blank" rel="noopener" className={`btn ${styles.submit}`}>
                  {copy.sendZalo}
                </a>
                <a href={waHref} target="_blank" rel="noopener" className="btn btn--outline">WhatsApp</a>
                <a href={mailHref} className="btn btn--outline">{copy.email}</a>
                <a href={`tel:${site.phone.tel}`} className="btn btn--outline">
                  {t(locale, messages).callAction} {site.phone.display}
                </a>
              </div>

              <button
                type="button"
                className="tlink tlink--onDark"
                onClick={() => {
                  setSent(null);
                  formRef.current?.reset();
                  setDate('');
                  setTime('');
                  setReturnDate('');
                  setRoundTrip(true);
                  setPax('2');
                }}
              >
                {copy.newRequest}
              </button>
            </div>
          ) : (
            <>
              <Segmented
                className={styles.tabs}
                label={copy.serviceGroup}
                options={copy.services}
                value={service}
                onChange={setService}
              />

              <form ref={formRef} onSubmit={onSubmit}>
                {/* Hidden from people; bots fill it in. */}
                <div className={styles.trap} aria-hidden="true">
                  <label>
                    Company
                    <input name="company" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>

                {/* Narrow screens: two fields a row. Wide form: the rows dissolve
                    into one six-column grid (see .c1 / .c2 / .c3 / .c4). */}
                <div className={styles.row}>
                  <div className={`${styles.field} ${styles.c3}`}>
                    <span className="label" id={`${listId}-pickup`}>{copy.pickup}</span>
                    <PlaceInput
                      name="pickup"
                      required
                      locale={locale}
                      labelId={`${listId}-pickup`}
                      placeholder={copy.pickupPlaceholder}
                      value={pickup}
                      onChange={setPickup}
                    />
                  </div>
                  <div className={`${styles.field} ${styles.c3}`}>
                    <span className="label" id={`${listId}-dropoff`}>{copy.dropoff}</span>
                    <PlaceInput
                      name="dropoff"
                      locale={locale}
                      labelId={`${listId}-dropoff`}
                      placeholder={copy.dropoffPlaceholder}
                      value={dropoff}
                      onChange={setDropoff}
                    />
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={`${styles.field} ${styles.c2}`}>
                    <span className="label">{copy.trip}</span>
                    <input type="hidden" name="trip" value={roundTrip ? 'round' : 'one'} />
                    <Segmented
                      className={styles.segFill}
                      label={copy.trip}
                      options={[
                        { id: 'round', label: copy.roundTrip },
                        { id: 'one', label: copy.oneWay },
                      ]}
                      value={roundTrip ? 'round' : 'one'}
                      onChange={(id) => setRoundTrip(id === 'round')}
                    />
                  </div>
                  <div className={`${styles.field} ${styles.c2}`}>
                    <span className="label" id={`${listId}-date`}>{copy.date}</span>
                    <DatePicker
                      name="date"
                      value={date}
                      onChange={setDate}
                      min={minDate}
                      placeholder={copy.datePlaceholder}
                      labelId={`${listId}-date`}
                      locale={locale}
                      labels={{ prevMonth: copy.prevMonth, nextMonth: copy.nextMonth, choose: copy.chooseDate }}
                    />
                  </div>
                  <div className={`${styles.field} ${styles.c2}`}>
                    <span className="label" id={`${listId}-time`}>{copy.time}</span>
                    <TimePicker
                      locale={locale}
                      name="time"
                      value={time}
                      onChange={setTime}
                      min={minTime}
                      placeholder={copy.timePlaceholder}
                      labelId={`${listId}-time`}
                      label={copy.chooseTime}
                    />
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={`${styles.field} ${styles.c2}`}>
                    <span className="label" id={`${listId}-return`}>{copy.returnDate}</span>
                    <DatePicker
                      name="returnDate"
                      value={roundTrip ? returnDate : ''}
                      onChange={setReturnDate}
                      min={date || minDate}
                      disabled={!roundTrip}
                      placeholder={roundTrip ? copy.datePlaceholder : copy.returnNotNeeded}
                      labelId={`${listId}-return`}
                      locale={locale}
                      labels={{ prevMonth: copy.prevMonth, nextMonth: copy.nextMonth, choose: copy.chooseDate }}
                    />
                  </div>
                </div>

                <div className={styles.row}>
                  <label className={`${styles.field} ${styles.c2}`}>
                    <span className="label">{copy.vehicle}</span>
                    <select
                      name="vehicle"
                      value={vehicle}
                      onChange={(e) => setVehicle(e.target.value as VehicleKey)}
                    >
                      <option value="auto">{copy.vehicleAuto}</option>
                      {fleet.map((v) => (
                        <option key={v.key} value={v.key}>
                          {en ? text(v.nameEn) : v.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className={`${styles.field} ${styles.c2}`}>
                    <span className="label">{copy.passengers}</span>
                    <input name="pax" type="number" inputMode="numeric" min={1} max={47} value={pax} onChange={(e) => setPax(e.target.value)} required />
                  </label>
                </div>

                <div className={styles.row}>
                  <label className={`${styles.field} ${styles.c3}`}>
                    <span className="label">{copy.phone}</span>
                    <input
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      maxLength={24}
                      placeholder={copy.phonePlaceholder}
                    />
                  </label>
                  <label className={`${styles.field} ${styles.c3}`}>
                    <span className="label">{copy.name}</span>
                    <input name="name" required maxLength={80} autoComplete="name" placeholder={copy.namePlaceholder} />
                  </label>
                </div>

                <label className={styles.consent}>
                  <input type="checkbox" name="consent" value="yes" required />
                  <span>
                    {isTranslated(locale) ? text('I agree that HTH Limousine may use my name and phone number to quote, confirm and contact me about this trip, as set out in the {policy}. I can withdraw this consent at any time.').split('{policy}').map((part, i) => (
                      <span key={i}>{i > 0 && <Link href={paths.privacy(locale)} target="_blank">{copy.consent.link}</Link>}{part}</span>
                    )) : <>
                      {copy.consent.before}
                      <Link href={paths.privacy(locale)} target="_blank">{copy.consent.link}</Link>
                      {copy.consent.after}
                    </>}
                  </span>
                </label>
                <div className={`${styles.row} ${styles.rowLast}`}>
                  <label className={`${styles.field} ${styles.c4}`}>
                    <span className="label">{copy.note2}</span>
                    <input name="note" maxLength={300} placeholder={copy.notePlaceholder} />
                  </label>
                  <div className={`${styles.submitCell} ${styles.c2}`}>
                    <button type="submit" className={`btn ${styles.submit}`} disabled={sending} aria-busy={sending}>
                      {sending ? copy.sending : copy.submit}
                    </button>
                  </div>
                </div>

                {error ? <p className={styles.error} role="alert">{error}</p> : null}
              </form>
            </>
          )}
        </div>

        <aside className={styles.aside} aria-label={copy.routeAndQuote}>
          <div className={styles.asideHead}>
            <span className="label">{copy.routeAndQuote}</span>
            <span className={styles.status} aria-live="polite">{status}</span>
          </div>

          <div className={styles.mapBox}>
            <InView>
              <QuoteMap
                from={from}
                to={to}
                path={route?.key === `${from?.id}|${to?.id}` ? route.path : null}
                locale={locale}
              />
            </InView>
            {!estimate ? (
              <div className={styles.mapHint}>
                <p>{copy.mapHint}</p>
              </div>
            ) : null}
          </div>

          <div className={styles.metrics}>
            <div className={styles.metric}>
              <div className={styles.metricLabel}>{copy.distance}</div>
              <div className={styles.metricValue}>
                {estimate ? (estimate.km !== null ? text('{km} km', { km: estimate.km.toLocaleString(locale) }) : copy.sameAreaShort) : '—'}
              </div>
            </div>
            <div className={styles.metric}>
              <div className={styles.metricLabel}>{copy.driveTime}</div>
              <div className={styles.metricValue}>
                {estimate?.minutes != null ? formatDuration(estimate.minutes, locale, text) : '—'}
              </div>
            </div>
          </div>

          <div aria-live="polite">
            <div className="label" style={{ marginBottom: 7 }}>{copy.estimate}</div>
            <div className={styles.quoteValue}>
              {low !== null && high !== null
                ? `${formatVnd(low, locale)} – ${formatVnd(high, locale)}₫`
                : estimate && !estimate.band
                  ? copy.quoteOnRequest
                  : '—'}
            </div>
            <p className={styles.quoteNote}>
              {estimate
                ? `${estimate.band ? copy.quoteNoteSuffix(vehicleName(vehicle), roundTrip, days) : copy.quoteOnRequestNote(vehicleName(priced))}${
                    estimate.sameArea ? ` ${copy.sameAreaNote}` : estimate.approx ? ` ${copy.approxNote}` : ''
                  }`
                : copy.quoteNoteEmpty}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
