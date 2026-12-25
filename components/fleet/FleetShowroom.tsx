'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import styles from './FleetShowroom.module.css';

export interface ShowroomCar {
  key: string;
  /** Short name on the selector button. */
  label: string;
  name: string;
  category: string;
  seats: string;
  luggage: string;
  /** Formatted amount, or null when HTH quotes per trip. */
  price: string | null;
  priceLabel: string;
  /** Detail page; absent for a class without one. */
  href?: string;
  /** Video description for screen readers. */
  alt: string;
  /** Photo set shown inside the card; base path without the -800/-1600.webp suffix. */
  photos?: ShowroomPhoto[];
  /** A class offered in several models: shown as stills, one per model, instead of a film. */
  models?: ShowroomModel[];
}

export interface ShowroomModel {
  key: string;
  name: string;
  /** Still base path; -wide.webp and -tall.webp are appended. */
  still: string;
  alt: string;
}

export interface ShowroomPhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Taken inside the vehicle, or of its luggage hold. */
  inside?: boolean;
}

const VIDEO_DIR = '/video/fleet/v1';
/** Films replaced since v1. They are cached for a year, so a new cut needs a new folder. */
const REPLACED: Record<string, string> = {
  transit16: '/video/fleet/v3',
  bus29: '/video/fleet/v4',
  bus45: '/video/fleet/v4',
};
const filmBase = (key: string, shape: string) => `${REPLACED[key] ?? VIDEO_DIR}/${key}-${shape}`;

/**
 * The fleet showroom: one cream card, one short film per car. The car drives in,
 * opens its door where it has a sliding door, and stays parked. The selector
 * swaps the film; nothing plays by itself after that.
 */
export default function FleetShowroom({
  cars,
  copy,
}: {
  cars: ShowroomCar[];
  copy: {
    selectorLabel: string;
    modelLabel: string;
    seats: string;
    luggage: string;
    from: string;
    price: string;
    onRequest: string;
    details: string;
    book: string;
    bookHref: string;
    replay: string;
    photosOutside: string;
    photosInside: string;
    prev: string;
    next: string;
  };
}) {
  const [active, setActive] = useState(0);
  const [modelAt, setModelAt] = useState(0);
  const modelRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [tall, setTall] = useState(false);
  const [still, setStill] = useState(false);
  const [ended, setEnded] = useState(false);
  // Close enough to start downloading the film.
  const [near, setNear] = useState(false);
  const [seen, setSeen] = useState(false);
  // Photo mode: the card shows the car's photos instead of the film.
  const [photoAt, setPhotoAt] = useState<number | null>(null);
  const [inside, setInside] = useState(false);
  const swipeX = useRef<number | null>(null);
  const photosRef = useRef<HTMLDivElement>(null);
  const photoOpen = useRef(false);
  photoOpen.current = photoAt !== null;
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Portrait film on phones, landscape film everywhere else.
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setTall(mq.matches);
      setStill(rm.matches);
    };
    sync();
    mq.addEventListener('change', sync);
    rm.addEventListener('change', sync);
    return () => {
      mq.removeEventListener('change', sync);
      rm.removeEventListener('change', sync);
    };
  }, []);

  // Fetch the film only as the card approaches. By then the screen shape is known,
  // so a phone never downloads the landscape film as well as the portrait one.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: '1000px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The first film waits until the card is mostly on screen, so the drive-in is not missed.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.75 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const car = cars[active];
  const models = car.models ?? [];
  const model = models.length ? models[Math.min(modelAt, models.length - 1)] : null;
  const shape = tall ? 'tall' : 'wide';
  const src = `${filmBase(car.key, shape)}.mp4`;
  const poster = `${filmBase(car.key, shape)}.webp`;

  // A different car always opens on its film.
  useEffect(() => {
    setPhotoAt(null);
    setModelAt(0);
  }, [active]);

  useEffect(() => {
    setEnded(false);
    const v = videoRef.current;
    // Photos already open (opened before the card was fully in view): leave them be.
    if (!v || still || !near || !seen || photoOpen.current) return;
    v.currentTime = 0;
    const p = v.play();
    if (p) p.catch(() => setEnded(true));
  }, [active, shape, still, near, seen]);

  // Warm the next films once the first one has played, so switching is instant.
  useEffect(() => {
    if (!ended) return;
    const links = cars
      .filter((c, i) => i !== active && !c.models)
      .map((c) => {
        const l = document.createElement('link');
        l.rel = 'prefetch';
        l.as = 'video';
        l.href = `${filmBase(c.key, shape)}.mp4`;
        document.head.appendChild(l);
        return l;
      });
    return () => links.forEach((l) => l.remove());
    // Only once per shape: the browser cache keeps them.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ended && shape]);

  // On phones the selector is a horizontal strip: bring the chosen car to
  // its centre so the visitor can see which one is playing. Scroll the strip
  // itself, not the page, so the card does not jump.
  useEffect(() => {
    const tab = tabRefs.current[active];
    const strip = tab?.parentElement;
    if (!tab || !strip || strip.scrollWidth <= strip.clientWidth) return;
    const left = tab.offsetLeft - strip.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2;
    strip.scrollTo({ left, behavior: still ? 'auto' : 'smooth' });
  }, [active, still]);

  const select = (index: number) => {
    if (index === active) {
      replay();
      return;
    }
    setActive(index);
  };

  // Two sets, each with its own button: the vehicle from outside, and its cabin.
  const sets = [
    { inside: false, label: copy.photosOutside, photos: (car.photos ?? []).filter((p) => !p.inside) },
    { inside: true, label: copy.photosInside, photos: (car.photos ?? []).filter((p) => p.inside) },
  ].filter((s) => s.photos.length);
  const photos = sets.find((s) => s.inside === inside)?.photos ?? [];
  const showing = photoAt !== null && photos.length > 0;
  const photo = showing ? photos[photoAt] : null;

  const openPhotos = (set: boolean) => {
    videoRef.current?.pause();
    setInside(set);
    setPhotoAt(0);
  };
  const step = (dir: number) =>
    setPhotoAt((i) => (i === null ? i : (i + dir + photos.length) % photos.length));

  // Move focus into the photos when they open, so arrow keys and Escape work at once.
  useEffect(() => {
    if (showing) photosRef.current?.focus({ preventScroll: true });
  }, [showing]);

  // Fetch the neighbouring photos while one is on screen, so stepping is instant.
  useEffect(() => {
    if (photoAt === null || !photos.length) return;
    const w = tall ? 800 : 1600;
    for (const d of [1, -1]) {
      const n = photos[(photoAt + d + photos.length) % photos.length];
      const img = new Image();
      img.src = `${n.src}-${w}.webp`;
    }
  }, [photoAt, photos, tall]);

  const onPhotoKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'Escape') replay();
    else return;
    e.preventDefault();
  };

  const replay = () => {
    setPhotoAt(null);
    const v = videoRef.current;
    if (!v || still) return;
    setEnded(false);
    v.currentTime = 0;
    v.play().catch(() => setEnded(true));
  };

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    let next = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (index + 1) % cars.length;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (index - 1 + cars.length) % cars.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = cars.length - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onModelKey = (e: React.KeyboardEvent, index: number) => {
    let next = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (index + 1) % models.length;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (index - 1 + models.length) % models.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = models.length - 1;
    if (next < 0) return;
    e.preventDefault();
    setModelAt(next);
    modelRefs.current[next]?.focus();
  };

  return (
    <div className={styles.showroom}>
      <div className={styles.selector} role="tablist" aria-label={copy.selectorLabel}>
        {cars.map((c, i) => (
          <button
            key={c.key}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`showroom-tab-${c.key}`}
            aria-selected={i === active}
            aria-controls="showroom-panel"
            tabIndex={i === active ? 0 : -1}
            className={styles.tab}
            onClick={() => select(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div
        className={styles.panel}
        id="showroom-panel"
        role="tabpanel"
        aria-labelledby={`showroom-tab-${car.key}`}
      >
        {model ? (
          <div className={styles.models} role="radiogroup" aria-label={copy.modelLabel}>
            {models.map((m, i) => (
              <button
                key={m.key}
                ref={(el) => {
                  modelRefs.current[i] = el;
                }}
                type="button"
                role="radio"
                aria-checked={m === model}
                tabIndex={m === model ? 0 : -1}
                className={styles.model}
                onClick={() => setModelAt(i)}
                onKeyDown={(e) => onModelKey(e, i)}
              >
                {m.name}
              </button>
            ))}
          </div>
        ) : null}

        <div ref={stageRef} className={`${styles.stage} ${tall ? styles.stageTall : ''}`}>
          {model ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={`${model.still}-${shape}`}
              src={`${model.still}-${shape}.webp`}
              alt={model.alt}
              width={tall ? 2268 : 3042}
              height={tall ? 1800 : 1440}
              className={`${styles.film} ${styles.still}`}
            />
          ) : still ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={poster} src={poster} alt={car.alt} className={styles.film} />
          ) : (
            <video
              key={src}
              ref={videoRef}
              className={styles.film}
              src={near ? src : undefined}
              muted
              playsInline
              preload="auto"
              aria-label={car.alt}
              onEnded={() => setEnded(true)}
            />
          )}
          {photo ? (
            <div
              className={styles.photos}
              role="group"
              aria-roledescription="carousel"
              aria-label={`${car.name}: ${photoAt! + 1} / ${photos.length}`}
              tabIndex={-1}
              ref={photosRef}
              onKeyDown={onPhotoKey}
              onTouchStart={(e) => {
                swipeX.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (swipeX.current === null) return;
                const dx = e.changedTouches[0].clientX - swipeX.current;
                swipeX.current = null;
                if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={photo.src}
                className={styles.photo}
                src={`${photo.src}-1600.webp`}
                srcSet={`${photo.src}-800.webp 800w, ${photo.src}-1600.webp 1600w`}
                sizes="(max-width: 640px) 100vw, min(1480px, 92vw)"
                width={photo.width}
                height={photo.height}
                alt={photo.alt}
                draggable={false}
              />
              {photos.length > 1 ? (
                <>
                  <button type="button" className={`${styles.arrow} ${styles.arrowPrev}`} onClick={() => step(-1)} aria-label={copy.prev}>
                    <span aria-hidden="true">‹</span>
                  </button>
                  <button type="button" className={`${styles.arrow} ${styles.arrowNext}`} onClick={() => step(1)} aria-label={copy.next}>
                    <span aria-hidden="true">›</span>
                  </button>
                </>
              ) : null}
              {sets.length > 1 ? (
                <div className={styles.setTabs}>
                  {sets.map((s) => (
                    <button key={s.label} type="button" aria-pressed={s.inside === inside} onClick={() => openPhotos(s.inside)}>
                      {s.label}
                    </button>
                  ))}
                </div>
              ) : null}
              <span className={styles.count} aria-hidden="true">
                {photoAt! + 1} / {photos.length}
              </span>
            </div>
          ) : sets.length ? (
            <div className={styles.photosBtns}>
              {sets.map((s) => (
                <button key={s.label} type="button" className={styles.photosBtn} onClick={() => openPhotos(s.inside)}>
                  {s.label}
                  <span className={styles.photosNum}>{s.photos.length}</span>
                </button>
              ))}
            </div>
          ) : null}
          {(ended && !still && !model) || showing ? (
            <button type="button" className={styles.replay} onClick={replay}>
              {copy.replay}
            </button>
          ) : null}
        </div>

        <div className={styles.info} aria-live="polite">
          <div className={styles.titleBlock}>
            <span className="label">{car.category}</span>
            <h2 className={styles.name}>{model ? model.name : car.name}</h2>
          </div>
          <dl className={styles.specs}>
            <div>
              <dt>{copy.seats}</dt>
              <dd>{car.seats}</dd>
            </div>
            <div>
              <dt>{copy.luggage}</dt>
              <dd>{car.luggage}</dd>
            </div>
            <div>
              <dt>{car.price ? copy.from : copy.price}</dt>
              <dd>
                {car.price ? (
                  <>
                    {car.price}₫ <small>· {car.priceLabel}</small>
                  </>
                ) : (
                  copy.onRequest
                )}
              </dd>
            </div>
          </dl>
          <div className={styles.actions}>
            <Link href={copy.bookHref} className="btn btn--gold">
              {copy.book}
            </Link>
            {car.href ? (
              <Link href={car.href} className="tlink">
                {copy.details}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
