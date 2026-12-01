'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from '@/app/(vi)/home.module.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Homepage hero: the depot at dusk turns to daylight as the visitor scrolls.
 *
 * One section holds a sticky, full-viewport stage, 100svh of run-up, and
 * the booking panel (`after`). Over the first 200svh of scroll a small WebGL
 * shader brings the day photograph in from the sky down to the forecourt,
 * the copy steps aside, and the panel rises over the daylight scene. Because
 * the panel lives inside the section, the stage stays behind it until the
 * panel has scrolled past, and the next section never starts over the photo. The day photo was warped onto the night frame
 * (prototypes/hero-night-day/src/align.py) so the two never ghost.
 *
 * Raw WebGL rather than a 3D library: one quad and one shader do not justify
 * the extra download. Without WebGL the day <img> simply fades in.
 */

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() { vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform sampler2D uNight;
uniform sampler2D uDay;
uniform float uP;
uniform float uZoom;
uniform vec2 uRes;
uniform vec2 uImg;
uniform vec2 uFocus;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}
/* object-fit: cover around a focus point, plus a slow push-in. */
vec2 cover(vec2 uv) {
  float rs = uRes.x / uRes.y, ri = uImg.x / uImg.y;
  vec2 s = rs < ri ? vec2(rs / ri, 1.0) : vec2(1.0, ri / rs);
  s /= uZoom;
  return uv * s + (1.0 - s) * uFocus;
}
void main() {
  vec2 uv = cover(vUv);
  vec3 night = texture2D(uNight, uv).rgb;
  vec3 day = texture2D(uDay, uv).rgb;
  /* 0 at the top of the frame, 1 at the forecourt, roughened by noise. */
  float v = (1.0 - uv.y) * 0.72 + fbm(uv * vec2(3.2, 2.2)) * 0.28;
  float edge = uP * 1.4 - 0.2;
  float m = 1.0 - smoothstep(edge - 0.2, edge + 0.02, v);
  vec3 col = mix(night, day, m);
  /* A faint warm line where morning meets night, gone by full day. */
  float band = smoothstep(0.0, 0.5, m) * (1.0 - smoothstep(0.5, 1.0, m));
  col += vec3(1.0, 0.78, 0.55) * band * 0.05 * (1.0 - uP);
  float r = length(vUv - 0.5);
  col *= mix(1.0, 0.86, smoothstep(0.35, 0.85, r));
  gl_FragColor = vec4(col, 1.0);
}
`;

type Scene = { draw: (p: number, zoom: number) => void; resize: () => void; dispose: () => void };

function createScene(canvas: HTMLCanvasElement, night: HTMLImageElement, day: HTMLImageElement): Scene | null {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, premultipliedAlpha: false });
  if (!gl) return null;

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  // One triangle that covers the viewport.
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const texture = (img: HTMLImageElement, unit: number, name: string) => {
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(gl.getUniformLocation(prog, name), unit);
    return t;
  };
  const tN = texture(night, 0, 'uNight');
  const tD = texture(day, 1, 'uDay');

  const u = (n: string) => gl.getUniformLocation(prog, n);
  const uP = u('uP'), uZoom = u('uZoom'), uRes = u('uRes'), uImg = u('uImg'), uFocus = u('uFocus');
  gl.uniform2f(uImg, night.naturalWidth, night.naturalHeight);

  let last = { p: 0, zoom: 1 };
  let queued = false;
  const paint = () => {
    queued = false;
    gl.uniform1f(uP, last.p);
    gl.uniform1f(uZoom, last.zoom);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const draw = (p: number, zoom: number) => {
    last = { p, zoom };
    if (!queued) { queued = true; requestAnimationFrame(paint); }
  };
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, w, h);
    // A phone frame is a narrow slice: keep the vans and the coach in it.
    gl.uniform2f(uFocus, focusX(w, h), 0.38);
    draw(last.p, last.zoom);
  };
  const dispose = () => {
    gl.deleteTexture(tN);
    gl.deleteTexture(tD);
    gl.deleteBuffer(buf);
    gl.deleteProgram(prog);
  };
  return { draw, resize, dispose };
}

/** Horizontal focus of the cover crop. A phone frame is a narrow slice, so it keeps the vans and the coach. */
const focusX = (w: number, h: number) => (w / h < 0.9 ? 0.62 : 0.55);

/** The photographs' size (the day photo is warped onto the night frame). */
const IMG_W = 1678;
const IMG_H = 937;

/**
 * Where each vehicle's body is centred in the photograph, as a fraction of
 * its width, left to right: BMW 5 Series, Kia Carnival, Ford Transit,
 * Solati D'Car, Universe coach. Measured on hero-night-2.webp.
 */
const VEHICLE_U = [0.144, 0.326, 0.506, 0.682, 0.841];

/** Gap between the fleet cards in the homepage row; matches .fleet in home.module.css. */
const FLEET_GAP = 16;

/**
 * Inset the homepage fleet row so its first card sits under the BMW and its
 * last under the coach in the photograph above, at any window size. The
 * cover crop is the same one the shader and the fallback <img> use. Written
 * as --fleet-l / --fleet-r on <html>; the CSS only reads them on a wide screen.
 */
function alignFleetRow(w: number, h: number) {
  const rs = w / h, ri = IMG_W / IMG_H;
  const s = rs < ri ? rs / ri : 1; // visible share of the photo's width
  const off = (1 - s) * focusX(w, h);
  const x = (u: number) => ((u - off) / s) * w;
  const first = x(VEHICLE_U[0]);
  const last = x(VEHICLE_U[VEHICLE_U.length - 1]);
  const card = (last - first) / 5 - FLEET_GAP; // six cards, centres a fifth apart
  const root = document.documentElement.style;
  root.setProperty('--fleet-l', `${Math.max(0, first - card / 2).toFixed(1)}px`);
  root.setProperty('--fleet-r', `${Math.max(0, w - last - card / 2).toFixed(1)}px`);
}

/** The HTH Limousine sign on the depot wall in the photograph: left, top, right, bottom as fractions of the image. */
const LOGO = [0.304, 0.275, 0.365, 0.368];
/** Space kept between the sign and the headline. */
const LOGO_GAP = 40;

/**
 * Keep the headline off the depot sign. On a wide screen, when the sign
 * falls behind the headline, the copy column moves right until it starts
 * past the sign (--logo-clear on the [data-clear-logo] element). If the
 * headline then needs more lines, the figures move under it (data-stacked).
 * Measured at the opening push-in zoom, when the headline is on screen.
 */
function clearLogo(stage: HTMLElement, box: HTMLElement | null, zoom: number) {
  const copy = box?.querySelector<HTMLElement>('[data-clear-logo]');
  const title = copy?.querySelector<HTMLElement>('h1');
  if (!copy || !title) return;
  copy.style.setProperty('--logo-clear', '0px');
  delete copy.dataset.stacked;
  if (window.innerWidth < 1000) return;

  const w = stage.clientWidth, h = stage.clientHeight;
  const rs = w / h, ri = IMG_W / IMG_H;
  const sx = (rs < ri ? rs / ri : 1) / zoom;
  const sy = (rs < ri ? 1 : ri / rs) / zoom;
  const offX = (1 - sx) * focusX(w, h);
  const offY = (1 - sy) * 0.62; // the shader's focus, 0.38 up from the bottom
  const [l, t, r, b] = [((LOGO[0] - offX) / sx) * w, ((LOGO[1] - offY) / sy) * h, ((LOGO[2] - offX) / sx) * w, ((LOGO[3] - offY) / sy) * h];

  const s = stage.getBoundingClientRect();
  const tr = title.getBoundingClientRect();
  const left = tr.left - s.left;
  if (b < tr.top - s.top || t > tr.bottom - s.top || r < left || l > tr.right - s.left) return;

  const lines = tr.height;
  copy.style.setProperty('--logo-clear', `${Math.round(r + LOGO_GAP - left)}px`);
  if (title.getBoundingClientRect().height > lines + 4) copy.dataset.stacked = '';
}

/** The dispatch clock runs from 19:40 to 06:30 the next morning. */
const CLOCK_FROM = 19 * 60 + 40;
const CLOCK_SPAN = 24 * 60 + 6 * 60 + 30 - CLOCK_FROM;
const clockText = (p: number) => {
  const m = Math.round(CLOCK_FROM + Math.min(Math.max(p, 0), 1) * CLOCK_SPAN) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};

export default function NightDayHero({
  children,
  after,
  nightAlt,
  clockLabel,
  cueLabel,
  cueHref,
  label,
}: {
  children: ReactNode;
  /** The booking panel, which rises over the daylight scene. */
  after: ReactNode;
  nightAlt: string;
  clockLabel: string;
  cueLabel: string;
  cueHref: string;
  label: string;
}) {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nightRef = useRef<HTMLImageElement>(null);
  const dayRef = useRef<HTMLImageElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const footRef = useRef<HTMLDivElement>(null);
  const dimRef = useRef<HTMLDivElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const hero = heroRef.current, stage = stageRef.current, canvas = canvasRef.current;
    const night = nightRef.current, day = dayRef.current;
    if (!hero || !stage || !canvas || !night || !day) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const state = { p: 0, zoom: reduced ? 1 : 1.07 };

    let scene: Scene | null = null;
    let disposed = false;
    // Until (or unless) the shader is ready, the day photo crossfades on its own.
    let render = () => { day.style.opacity = String(state.p); };

    // The fleet row further down lines up with the vehicles in this photograph.
    // So does the headline, which steps aside for the sign on the depot wall.
    const align = () => {
      alignFleetRow(stage.clientWidth, stage.clientHeight);
      clearLogo(stage, copyRef.current, state.zoom > 1 ? 1.07 : 1);
    };
    align();
    void document.fonts?.ready.then(() => { if (!disposed) align(); });
    const alignRo = new ResizeObserver(align);
    alignRo.observe(stage);

    const ready = (img: HTMLImageElement) =>
      img.complete && img.naturalWidth ? Promise.resolve() : img.decode().catch(() => undefined);
    let ro: ResizeObserver | null = null;
    Promise.all([ready(night), ready(day)]).then(() => {
      if (disposed || !night.naturalWidth || !day.naturalWidth) return;
      try {
        scene = createScene(canvas, night, day);
      } catch {
        scene = null;
      }
      if (!scene) return;
      const s = scene;
      render = () => s.draw(state.p, state.zoom);
      ro = new ResizeObserver(() => s.resize());
      ro.observe(stage);
      s.resize();
      day.style.opacity = '0';
      requestAnimationFrame(() => { stage.dataset.gl = 'ready'; });
    });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: () => `+=${window.innerHeight * 2}`,
          invalidateOnRefresh: true,
          scrub: reduced ? true : 0.6,
        },
        onUpdate: () => {
          render();
          if (clockRef.current) clockRef.current.textContent = clockText(state.p);
        },
      });
      // Full daylight about one screen down, before the stage scrolls away.
      tl.to(state, { p: 1, duration: 0.55, ease: 'power1.inOut' }, 0)
        .to(state, { zoom: 1, duration: 1 }, 0)
        // The headline is gone before the rising booking panel reaches it.
        .to(copyRef.current, { autoAlpha: 0, y: reduced ? 0 : -48, duration: 0.18, ease: 'power1.in' }, 0.06)
        // The clock and cue leave as the booking panel starts to rise under them.
        .to(footRef.current, { autoAlpha: 0, duration: 0.1 }, 0.04)
        .to(dimRef.current, { opacity: 0.35, duration: 0.5 }, 0.5);

      const panel = document.querySelector<HTMLElement>('[data-hero-panel]');
      if (panel) {
        gsap.from(panel, {
          y: reduced ? 0 : 120,
          autoAlpha: 0,
          ease: 'power2.out',
          // Settled by the time the scene is halfway from night to day.
          scrollTrigger: { trigger: panel, start: 'top bottom', end: 'top 60%', scrub: reduced ? true : 0.6 },
        });
      }
    }, hero);

    return () => {
      disposed = true;
      ro?.disconnect();
      alignRo.disconnect();
      ctx.revert();
      scene?.dispose();
    };
  }, []);

  return (
    <section ref={heroRef} className={styles.hero} aria-label={label}>
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.stageMedia}>
          <Image
            ref={nightRef}
            src="/img/hero-night-2.webp"
            alt={nightAlt}
            fill
            priority
            sizes="100vw"
            className={styles.stageImg}
          />
          <Image
            ref={dayRef}
            src="/img/hero-day-2.webp"
            alt=""
            aria-hidden="true"
            fill
            loading="eager"
            sizes="100vw"
            className={`${styles.stageImg} ${styles.stageDay}`}
          />
        </div>
        <canvas ref={canvasRef} className={styles.stageGl} aria-hidden="true" />
        <div className={styles.stageScrim} />
        <div ref={dimRef} className={styles.stageDim} />

        <div ref={copyRef} className={styles.stageCopy}>{children}</div>

        <div ref={footRef} className={styles.stageFoot}>
          <div className={`wrap ${styles.stageFootRow}`}>
            <div className={styles.clock} aria-hidden="true">
              <span ref={clockRef} className={styles.clockTime}>19:40</span>
              <span className={styles.clockLabel}>{clockLabel}</span>
            </div>
            <a className={styles.cue} href={cueHref}>
              {cueLabel}
              <span className={styles.cueLine} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* The scroll the scene turns over before the panel arrives. */}

      {/* No line reveal on the panel's title: the panel itself makes the entrance. */}
      <div className={styles.book} data-no-split>
        <div className="wrap" data-hero-panel>{after}</div>
      </div>
    </section>
  );
}
