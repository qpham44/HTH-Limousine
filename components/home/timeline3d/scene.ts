import type { Locale } from '@/lib/i18n';
/**
 * The homepage timeline as a 3D scene: a night map of Việt Nam, one elevated
 * road out of Sài Gòn, and a model D'Car that drives it as the page scrolls.
 * At 2026 the camera lifts off and every route HTH drives lights up.
 *
 * Loaded on demand by Timeline.tsx (three.js is ~600 KB, so it never sits on
 * the homepage's critical path). The DOM — intro, cards, outro, year rail — is
 * rendered by React; this module only drives it and draws the canvas.
 *
 * Data in /public/timeline/v1 (bump the folder for new data: it is cached for
 * a year): scene.json (route, coast, labels, drives), lights.bin (city lights,
 * Int16 x/z at 1/32 km then Uint8 brightness), two terrain textures.
 * Built from OSM/OSRM and Terrarium tiles by prototypes/timeline-road/build_map.py.
 */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const BASE = '/timeline/v1/';
/** Phones get the map on top and the story as a sheet below it (keep in step with the CSS). */
const PHONE_MAX = 767;

export type TimelineDom = {
  /** The tall scroll track; its sticky child is the stage. */
  section: HTMLElement;
  canvas: HTMLCanvasElement;
  intro: HTMLElement;
  outro: HTMLElement;
  cards: HTMLElement[];
  railBtns: HTMLButtonElement[];
  fill: HTMLElement;
  /** Class of the invisible snap points on touch screens. */
  snapClass: string;
};

type Bounds = { img: string; x0: number; x1: number; z0: number; z1: number };
type Label = { t: string; en: string; x: number; z: number; k: 'city' | 'town' | 'sea' | 'isl'; near?: number };
type SceneData = {
  proj: { kx: number; kz: number };
  outer: Bounds;
  inner: Bounds;
  route: [number, number][];
  step: number;
  drives: [number, number][][];
  coast: [number, number][][];
  labels: Label[];
  islands: [number, number][];
  hub: [number, number];
  ends: [number, number][];
};
type Pose = { x: number; z: number; D: number; pitch: number; dir: [number, number] };
type Beat = { kind: 'intro' | 'dwell' | 'travel' | 'finale' | 'outro'; len: number; b0: number; b1: number; i?: number; s0?: number; s1?: number; d?: number };

/** Mounts the scene; resolves to a cleanup function. Rejects if WebGL is unavailable. */
export async function mountTimelineScene(dom: TimelineDom, opts: { locale: Locale; text: (s: string) => string; reduced: boolean; signal: AbortSignal }): Promise<() => void> {
  const { section, canvas, intro, outro, cards, railBtns, fill, snapClass } = dom;
  const { locale, reduced, signal } = opts;
  const isPhone = () => window.innerWidth <= PHONE_MAX;
  const root = getComputedStyle(document.documentElement);
  const serif = root.getPropertyValue('--font-serif').trim() || '"Cormorant Garamond", serif';
  const sans = root.getPropertyValue(locale === 'vi' || locale === 'en' ? '--font-montserrat' : '--font-sans').trim() || 'Montserrat, sans-serif';

  /* ---------------------------------------------------------------- data */

  const [D, lightsBuf] = await Promise.all([
    fetch(BASE + 'scene.json', { signal }).then((r) => r.json() as Promise<SceneData>),
    fetch(BASE + 'lights.bin', { signal }).then((r) => r.arrayBuffer()),
    document.fonts.load(`600 96px ${serif}`, 'Sài Gòn Đà Nẵng Hà Nội'),
    document.fonts.load(`italic 500 96px ${serif}`, 'Biển Đông Quần đảo Hoàng Sa'),
    document.fonts.load(`600 58px ${sans}`, 'HTH LIMOUSINE'),
  ]);
  if (signal.aborted) return () => {};

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  let dirty = true;
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(o: T) => { disposables.push(o); return o; };

  const DECK = 0.55;   // road deck height above the map
  const ROAD_W = 2.6;
  const LANE = 0.62;   // the van keeps to the right-hand lane
  const STEP = D.step;
  const N = D.route.length;
  const TOTAL = (N - 1) * STEP;
  // The drive is symbolic: the years sit close together on the first stretch
  // out of Sài Gòn, and the rest of the country lights up in the finale.
  const STOP_GAP = 13;
  const STOP_S = cards.map((_, i) => 0.5 + i * STOP_GAP);

  const PX = new Float32Array(N), PZ = new Float32Array(N), TX = new Float32Array(N), TZ = new Float32Array(N);
  D.route.forEach(([x, z], i) => { PX[i] = x; PZ[i] = z; });
  for (let i = 0; i < N; i++) {
    const a = Math.max(0, i - 1), b = Math.min(N - 1, i + 1);
    const dx = PX[b] - PX[a], dz = PZ[b] - PZ[a], l = Math.hypot(dx, dz) || 1;
    TX[i] = dx / l; TZ[i] = dz / l;
  }
  function smoothHeading(win: number): [Float32Array, Float32Array] {
    const cx = new Float64Array(N + 1), cz = new Float64Array(N + 1);
    for (let i = 0; i < N; i++) { cx[i + 1] = cx[i] + TX[i]; cz[i + 1] = cz[i] + TZ[i]; }
    const hx = new Float32Array(N), hz = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const a = Math.max(0, i - win), b = Math.min(N, i + win + 1);
      const x = cx[b] - cx[a], z = cz[b] - cz[a], l = Math.hypot(x, z) || 1;
      hx[i] = x / l; hz[i] = z / l;
    }
    return [hx, hz];
  }
  const H_NEAR = smoothHeading(30), H_FAR = smoothHeading(360);
  function at(s: number) {
    const f = Math.min(Math.max(s / STEP, 0), N - 1.0001), i = f | 0, t = f - i;
    const tx = TX[i] + (TX[i + 1] - TX[i]) * t, tz = TZ[i] + (TZ[i + 1] - TZ[i]) * t, l = Math.hypot(tx, tz) || 1;
    return { x: PX[i] + (PX[i + 1] - PX[i]) * t, z: PZ[i] + (PZ[i + 1] - PZ[i]) * t, tx: tx / l, tz: tz / l };
  }
  function headingAt(s: number, far: boolean): [number, number] {
    const i = Math.min(Math.max(Math.round(s / STEP), 0), N - 1);
    const [hx, hz] = far ? H_FAR : H_NEAR;
    return [hx[i], hz[i]];
  }

  /* ---------------------------------------------------------------- renderer */

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x07080a);
  const fog = new THREE.Fog(0x07080a, 60, 600);
  scene.fog = fog;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const envTex = track(pmrem.fromScene(room, 0.04).texture);
  room.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); (o.material as THREE.Material).dispose(); } });
  pmrem.dispose();
  scene.environment = envTex;
  scene.environmentIntensity = 0.32;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 20000);
  scene.add(new THREE.HemisphereLight(0x8d9ab4, 0x1b150e, 0.75));
  const moon = new THREE.DirectionalLight(0xa9b8d8, 0.9);
  scene.add(moon, moon.target);

  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const texLoader = new THREE.TextureLoader();

  /* ---------------------------------------------------------------- the map */

  const groundVert = /* glsl */ `
    varying vec2 vUv; varying vec3 vW;
    void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
  const groundFrag = /* glsl */ `
    uniform sampler2D map; uniform float uFeather; uniform float uEdge; uniform vec2 uK; uniform vec2 uFog; uniform vec3 uFogColor;
    varying vec2 vUv; varying vec3 vW;
    float grid(vec2 c) { vec2 g = abs(fract(c - 0.5) - 0.5) / fwidth(c); return 1.0 - min(min(g.x, g.y), 1.0); }
    void main() {
      vec3 col = texture2D(map, vUv).rgb * 1.45;
      // Printed graticule: whole degrees always, quarter degrees when close.
      vec2 deg = vec2(vW.x / uK.x, -vW.z / uK.y);
      float fine = clamp(1.0 - length(fwidth(deg * 4.0)) * 5.0, 0.0, 1.0);
      col += vec3(0.85, 0.78, 0.62) * (grid(deg) * 0.022 + grid(deg * 4.0) * 0.012 * fine);
      // Paper grain so the map holds up in close-up.
      float n = fract(sin(dot(floor(vW.xz * 5.0), vec2(12.9898, 78.233))) * 43758.5453);
      float near = clamp(1.0 - length(fwidth(vW.xz)) * 2.0, 0.0, 1.0);
      col *= 1.0 + (n - 0.5) * 0.08 * near;
      float d = distance(cameraPosition, vW);
      col = mix(col, uFogColor, smoothstep(uFog.x, uFog.y, d) * 0.85);
      float a = 1.0;
      if (uEdge > 0.0) { vec2 e = min(vUv, 1.0 - vUv); col = mix(uFogColor, col, smoothstep(0.0, uEdge, min(e.x, e.y))); }
      if (uFeather > 0.0) { vec2 e = min(vUv, 1.0 - vUv); a = smoothstep(0.0, uFeather, min(e.x, e.y)); }
      gl_FragColor = vec4(col, a);
    }`;
  const fogUniform = { value: new THREE.Vector2(60, 600) };
  const fogColor = { value: new THREE.Color(0x07080a) };
  function groundPlane(info: Bounds, feather: number, y: number, edge = 0) {
    const tex = track(texLoader.load(BASE + info.img, () => { dirty = true; }));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    const geo = new THREE.PlaneGeometry(info.x1 - info.x0, info.z1 - info.z0);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.ShaderMaterial({
      vertexShader: groundVert, fragmentShader: groundFrag, transparent: feather > 0, depthWrite: feather === 0,
      uniforms: { map: { value: tex }, uFeather: { value: feather }, uEdge: { value: edge }, uK: { value: new THREE.Vector2(D.proj.kx, D.proj.kz) }, uFog: fogUniform, uFogColor: fogColor },
    });
    const m = new THREE.Mesh(geo, mat);
    m.position.set((info.x0 + info.x1) / 2, y, (info.z0 + info.z1) / 2);
    m.renderOrder = feather > 0 ? 1 : 0;
    scene.add(m);
  }
  groundPlane(D.outer, 0, 0, 0.12);
  groundPlane(D.inner, 0.03, 0.01);

  const coastMat = new THREE.LineBasicMaterial({ color: 0x9a8a6c, transparent: true, opacity: 0.34 });
  for (const ring of D.coast) {
    const l = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(ring.map(([x, z]) => new THREE.Vector3(x, 0.05, z))), coastMat);
    l.renderOrder = 2; scene.add(l);
  }

  // HTH's own drives from Quận 1, faint until the finale.
  const driveMat = new THREE.LineBasicMaterial({ color: 0x7a6648, transparent: true, opacity: 0.4 });
  for (const line of D.drives) {
    const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(line.map(([x, z]) => new THREE.Vector3(x, 0.045, z))), driveMat);
    l.renderOrder = 2; scene.add(l);
  }

  // City lights.
  const lightsMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uPx: { value: 1 } },
    vertexShader: /* glsl */ `
      attribute float b; uniform float uPx; varying float vB; varying float vK;
      void main() {
        vB = b; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
        vK = clamp(90.0 / -mv.z, 0.16, 1.0);
        gl_PointSize = uPx * (1.0 + 1.8 * b) * clamp(150.0 / -mv.z, 0.9, 1.7);
      }`,
    fragmentShader: /* glsl */ `
      varying float vB; varying float vK;
      void main() {
        float r = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.1, r);
        vec3 c = mix(vec3(1.0, 0.52, 0.2), vec3(1.0, 0.82, 0.56), vB) * (0.55 + 1.5 * vB) * vK;
        gl_FragColor = vec4(c * a, a);
      }`,
  });
  {
    const n = Math.floor(lightsBuf.byteLength / 5);
    const xz = new Int16Array(lightsBuf, 0, n * 2), br = new Uint8Array(lightsBuf, n * 4, n);
    const pos = new Float32Array(n * 3), bright = new Float32Array(n);
    for (let i = 0; i < n; i++) { pos[i * 3] = xz[i * 2] / 32; pos[i * 3 + 1] = 0.08; pos[i * 3 + 2] = xz[i * 2 + 1] / 32; bright[i] = br[i] / 255; }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('b', new THREE.BufferAttribute(bright, 1));
    const pts = new THREE.Points(g, lightsMat);
    pts.renderOrder = 3; pts.frustumCulled = false;
    scene.add(pts);
  }

  // Printed labels.
  function textCanvas(text: string, font: string, color: string, spacing: number, pad: number, halo: number) {
    const c = document.createElement('canvas'), ctx = c.getContext('2d')!;
    const px = parseInt(/(\d+)px/.exec(font)![1], 10);
    ctx.font = font; ctx.letterSpacing = `${spacing}px`;
    const w = Math.ceil(ctx.measureText(text).width) + pad * 2, h = Math.ceil(px * 1.35) + pad;
    c.width = w; c.height = h;
    ctx.font = font; ctx.letterSpacing = `${spacing}px`; ctx.fillStyle = color; ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
    if (halo) { ctx.lineJoin = 'round'; ctx.lineWidth = halo; ctx.strokeStyle = 'rgba(7,8,10,0.82)'; ctx.strokeText(text, w / 2, h / 2); }
    ctx.fillText(text, w / 2, h / 2);
    const t = track(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso;
    return { tex: t, aspect: w / h };
  }
  const LABEL_STYLE: Record<Label['k'], [string, string, number, number]> = {
    city: [`600 96px ${serif}`, 'rgba(240,232,212,0.9)', 2, 0.0175],
    town: [`600 80px ${serif}`, 'rgba(238,230,210,0.7)', 1, 0.014],
    sea: [`italic 500 96px ${serif}`, 'rgba(170,186,204,0.46)', 14, 0.021],
    isl: [`italic 500 72px ${serif}`, 'rgba(196,204,216,0.72)', 3, 0.0145],
  };
  const dotGeo = new THREE.CircleGeometry(0.09, 20).rotateX(-Math.PI / 2);
  const dotMat = new THREE.MeshBasicMaterial({ color: 0xeee6d2, transparent: true, opacity: 0.9, depthWrite: false, fog: false });
  const labels = D.labels.map((lb) => {
    const [font, color, sp, size] = LABEL_STYLE[lb.k];
    const point = lb.k === 'city' || lb.k === 'town';
    const { tex, aspect } = textCanvas(locale !== 'vi' ? opts.text(lb.en) : lb.t, font, color, ['vi', 'en', 'ru'].includes(locale) ? sp : 0, 24, point ? 14 : 0);
    const geo = new THREE.PlaneGeometry(aspect, 1);
    if (point) geo.translate(aspect / 2 + 0.1, 0, 0);
    geo.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, fog: false }));
    m.position.set(lb.x, 0.12, lb.z); m.renderOrder = 4;
    m.userData = { size, near: !!lb.near };
    if (point) m.add(new THREE.Mesh(dotGeo, dotMat));
    scene.add(m);
    return m;
  });
  scene.add(new THREE.Points(
    new THREE.BufferGeometry().setFromPoints(D.islands.map(([x, z]) => new THREE.Vector3(x, 0.1, z))),
    new THREE.PointsMaterial({ color: 0xcfc6b2, size: 3, sizeAttenuation: false, transparent: true, opacity: 0.75 }),
  ));

  /* ---------------------------------------------------------------- the road */

  function asphaltTexture() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 1024;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#2b2c2f'; ctx.fillRect(0, 0, 256, 1024);
    for (let i = 0; i < 14000; i++) {
      const v = 30 + Math.random() * 40; ctx.fillStyle = `rgba(${v},${v},${v + 2},0.5)`;
      ctx.fillRect(Math.random() * 256, Math.random() * 1024, 1.5, 1.5);
    }
    ctx.fillStyle = '#dcd6c8';
    ctx.fillRect(14, 0, 7, 1024); ctx.fillRect(235, 0, 7, 1024);   // edge lines
    ctx.fillRect(125, 0, 6, 400);                                   // centre dash
    const t = track(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.ClampToEdgeWrapping; t.wrapT = THREE.RepeatWrapping; t.anisotropy = maxAniso;
    return t;
  }
  function gradientTexture(stops: [number, string][], w = 256, h = 4, radial = false) {
    const c = document.createElement('canvas'); c.width = w; c.height = radial ? w : h;
    const ctx = c.getContext('2d')!;
    const g = radial ? ctx.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2) : ctx.createLinearGradient(0, 0, w, 0);
    stops.forEach(([o, col]) => g.addColorStop(o, col));
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, radial ? w : h);
    return track(new THREE.CanvasTexture(c));
  }
  // A strip that follows the route between two lateral offsets and heights.
  function strip(offA: number, offB: number, yA: number, yB: number, vScale = 0) {
    const pos = new Float32Array(N * 6), uv = new Float32Array(N * 4), idx: number[] = [];
    for (let i = 0; i < N; i++) {
      const rx = -TZ[i], rz = TX[i];
      pos.set([PX[i] + rx * offA, yA, PZ[i] + rz * offA, PX[i] + rx * offB, yB, PZ[i] + rz * offB], i * 6);
      const v = vScale ? (i * STEP) / vScale : 0;
      uv.set([0, v, 1, v], i * 4);
      if (i < N - 1) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    return g;
  }
  const concrete = new THREE.MeshStandardMaterial({ color: 0x6c6862, roughness: 0.86, side: THREE.DoubleSide });
  const deckMat = new THREE.MeshStandardMaterial({ map: asphaltTexture(), roughness: 0.78, metalness: 0, side: THREE.DoubleSide });
  {
    const shadow = new THREE.Mesh(strip(-ROAD_W * 1.1 + 0.5, ROAD_W * 1.1 + 0.5, 0.03, 0.03),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.6, depthWrite: false, alphaMap: gradientTexture([[0, '#000'], [0.5, '#fff'], [1, '#000']]) }));
    shadow.renderOrder = 2; scene.add(shadow);
    scene.add(new THREE.Mesh(strip(-ROAD_W / 2, ROAD_W / 2, DECK, DECK, 7), deckMat));
    scene.add(new THREE.Mesh(strip(-ROAD_W / 2, -ROAD_W / 2, DECK - 0.17, DECK + 0.1), concrete));
    scene.add(new THREE.Mesh(strip(ROAD_W / 2, ROAD_W / 2, DECK - 0.17, DECK + 0.1), concrete));
    scene.add(new THREE.Mesh(strip(-ROAD_W / 2 - 0.06, -ROAD_W / 2, DECK + 0.1, DECK + 0.1), concrete));
    scene.add(new THREE.Mesh(strip(ROAD_W / 2, ROAD_W / 2 + 0.06, DECK + 0.1, DECK + 0.1), concrete));
  }

  const dummy = new THREE.Object3D();
  const yawOf = (tx: number, tz: number) => Math.atan2(-tx, -tz);   // models face -z
  {
    const list: number[] = []; for (let s = 1.4; s < TOTAL; s += 2.8) list.push(s);
    const m = new THREE.InstancedMesh(new THREE.BoxGeometry(0.5, DECK - 0.17, 0.34), new THREE.MeshStandardMaterial({ color: 0x5f5a52, roughness: 0.9 }), list.length);
    list.forEach((s, k) => {
      const p = at(s); dummy.position.set(p.x, (DECK - 0.17) / 2, p.z); dummy.rotation.set(0, yawOf(p.tx, p.tz), 0); dummy.updateMatrix();
      m.setMatrixAt(k, dummy.matrix);
    });
    scene.add(m);
  }

  // Street lamps: they switch on behind the van, so the road it has driven glows.
  const LAMP_S: number[] = []; for (let s = 0.8; s < TOTAL; s += 2.2) LAMP_S.push(s);
  const LN = LAMP_S.length;
  const poleMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.035, 0.5, 0.035), new THREE.MeshStandardMaterial({ color: 0x3b3b3e, roughness: 0.6, metalness: 0.4 }), LN);
  const headMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.07, 0.035, 0.22), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.4, 2.2, 1.0) }), LN);
  const poolMesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.7, 1.7).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ map: gradientTexture([[0, 'rgba(255,255,255,1)'], [0.35, 'rgba(255,255,255,0.45)'], [1, 'rgba(255,255,255,0)']], 128, 0, true), color: new THREE.Color(0.75, 0.45, 0.2), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), LN);
  poolMesh.renderOrder = 5;
  const LAMP_OFF = 0.05;
  LAMP_S.forEach((s, k) => {
    const p = at(s), side = k % 2 ? 1 : -1, rx = -p.tz, rz = p.tx, yaw = yawOf(p.tx, p.tz);
    const ex = p.x + rx * side * (ROAD_W / 2 + 0.02), ez = p.z + rz * side * (ROAD_W / 2 + 0.02);
    dummy.rotation.set(0, yaw, 0);
    dummy.position.set(ex, DECK + 0.1 + 0.25, ez); dummy.updateMatrix(); poleMesh.setMatrixAt(k, dummy.matrix);
    dummy.position.set(ex - rx * side * 0.1, DECK + 0.6, ez - rz * side * 0.1);
    dummy.rotation.set(0, yaw + Math.PI / 2, 0); dummy.updateMatrix(); headMesh.setMatrixAt(k, dummy.matrix);
    dummy.rotation.set(0, 0, 0);
    dummy.position.set(ex - rx * side * 0.62, DECK + 0.01, ez - rz * side * 0.62); dummy.updateMatrix(); poolMesh.setMatrixAt(k, dummy.matrix);
    headMesh.setColorAt(k, new THREE.Color(LAMP_OFF, LAMP_OFF, LAMP_OFF));
    poolMesh.setColorAt(k, new THREE.Color(0, 0, 0));
  });
  scene.add(poleMesh, headMesh, poolMesh);
  const lampLit = new Float32Array(LN);
  let lampPrevS = -1;
  const tmpC = new THREE.Color();
  const lowerBound = (arr: number[], v: number) => { let lo = 0, hi = arr.length; while (lo < hi) { const m = (lo + hi) >> 1; if (arr[m] < v) lo = m + 1; else hi = m; } return lo; };
  function updateLamps(vs: number, force: boolean) {
    const a = force ? 0 : lowerBound(LAMP_S, Math.min(lampPrevS, vs) - 4);
    const b = force ? LN : Math.min(LN, lowerBound(LAMP_S, Math.max(lampPrevS, vs) + 4));
    for (let k = a; k < b; k++) {
      const v = Math.min(Math.max((vs - LAMP_S[k]) / 2.4, 0), 1);
      if (v === lampLit[k] && !force) continue;
      lampLit[k] = v;
      const h = LAMP_OFF + (1 - LAMP_OFF) * v;
      headMesh.setColorAt(k, tmpC.setRGB(h, h, h));
      poolMesh.setColorAt(k, tmpC.setRGB(v, v, v));
    }
    headMesh.instanceColor!.needsUpdate = true; poolMesh.instanceColor!.needsUpdate = true;
    lampPrevS = vs;
  }

  // The road already driven, as one gold line for when the camera is high.
  const trailMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uS: { value: 0 }, uA: { value: 0 } },
    vertexShader: 'attribute float s; varying float vS; void main(){ vS = s; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform float uS; uniform float uA; varying float vS; void main(){ if (vS > uS) discard; gl_FragColor = vec4(vec3(1.5, 0.95, 0.38) * uA, uA); }',
  });
  {
    const pos = new Float32Array(N * 3), s = new Float32Array(N);
    for (let i = 0; i < N; i++) { pos.set([PX[i], DECK + 0.3, PZ[i]], i * 3); s[i] = i * STEP; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('s', new THREE.BufferAttribute(s, 1));
    const l = new THREE.Line(g, trailMat); l.renderOrder = 6; l.frustumCulled = false; scene.add(l);
  }

  // Arcs from Quận 1 to every destination, drawn in the finale.
  const arcMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uDraw: { value: 0 } },
    vertexShader: 'attribute float t; varying float vT; void main(){ vT = t; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform float uDraw; varying float vT; void main(){ if (vT > uDraw) discard; float a = 0.22 + 0.5 * smoothstep(uDraw - 0.12, uDraw, vT); gl_FragColor = vec4(vec3(1.6, 1.3, 0.95) * a, a); }',
  });
  {
    const [hx, hz] = D.hub;
    for (const [ex, ez] of D.ends) {
      const d = Math.hypot(ex - hx, ez - hz); if (d < 25) continue;
      const pts: number[] = [], ts: number[] = [];
      const px = -(ez - hz) / d, pz = (ex - hx) / d, bend = d * 0.28 * (px > 0 ? 1 : -1);
      const cx = (hx + ex) / 2 + px * bend, cz = (hz + ez) / 2 + pz * bend;
      for (let k = 0; k <= 64; k++) {
        const t = k / 64, u = 1 - t;
        pts.push(u * u * hx + 2 * u * t * cx + t * t * ex, 4 * t * u * d * 0.12 + 0.2, u * u * hz + 2 * u * t * cz + t * t * ez); ts.push(t);
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); g.setAttribute('t', new THREE.Float32BufferAttribute(ts, 1));
      const l = new THREE.Line(g, arcMat); l.renderOrder = 7; l.frustumCulled = false; scene.add(l);
    }
  }

  /* ---------------------------------------------------------------- the van */

  function decal() {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 96;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#d9a756';
    ctx.font = `600 58px ${sans}`; ctx.letterSpacing = '22px'; ctx.textBaseline = 'middle';
    ctx.fillText('HTH LIMOUSINE', 40, 50);
    const t = track(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso; return t;
  }
  const decalTex = decal();
  function buildVan() {
    const g = new THREE.Group();
    // The drawn van: shown until the real van (loadRealVan) arrives, and kept if it cannot load.
    const box = new THREE.Group(); g.add(box);
    const W = 0.84, B = 0.04;
    const paint = new THREE.MeshPhysicalMaterial({ color: 0x0b0b0d, metalness: 0.3, roughness: 0.38, clearcoat: 0.8, clearcoatRoughness: 0.18, envMapIntensity: 0.45 });
    const glass = new THREE.MeshPhysicalMaterial({ color: 0x06080b, metalness: 0.3, roughness: 0.06, envMapIntensity: 2.2 });
    const trim = new THREE.MeshStandardMaterial({ color: 0x151516, roughness: 0.6 });
    const chrome = new THREE.MeshStandardMaterial({ color: 0xd9d9dc, metalness: 1, roughness: 0.22 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xd69e4a, metalness: 1, roughness: 0.3 });

    // Side profile: high-roof van, nose to -z.
    const p = new THREE.Shape();
    p.moveTo(1.2, 0.16); p.lineTo(1.2, 0.93); p.quadraticCurveTo(1.2, 1.0, 1.12, 1.0);
    p.lineTo(-0.6, 1.0); p.quadraticCurveTo(-0.74, 1.0, -0.8, 0.94);
    p.lineTo(-0.98, 0.64); p.quadraticCurveTo(-1.02, 0.58, -1.12, 0.56);
    p.quadraticCurveTo(-1.2, 0.54, -1.2, 0.46); p.lineTo(-1.2, 0.16); p.closePath();
    const shell = new THREE.ExtrudeGeometry(p, { depth: W - 2 * B, bevelEnabled: true, bevelThickness: B, bevelSize: B, bevelSegments: 4, curveSegments: 12 });
    shell.translate(0, 0, -(W - 2 * B) / 2); shell.rotateY(-Math.PI / 2);
    box.add(new THREE.Mesh(shell, paint));

    const sideX = W / 2 + 0.003;
    const labelMat = new THREE.MeshBasicMaterial({ map: decalTex, transparent: true });
    for (const side of [-1, 1]) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.27, 1.72), glass); band.position.set(side * sideX, 0.8, 0.3); box.add(band);
      for (const z of [-0.2, 0.3, 0.8]) { const post = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.28, 0.05), paint); post.position.set(side * (sideX + 0.002), 0.8, z); box.add(post); }
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.26, 0.24), glass); door.position.set(side * sideX, 0.79, -0.68); box.add(door);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.012, 2.25), gold); stripe.position.set(side * (sideX + 0.001), 0.42, 0.02); box.add(stripe);
      const lab = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.122), labelMat);
      lab.position.set(side * (sideX + 0.004), 0.55, 0.32); lab.rotation.y = (side * Math.PI) / 2; box.add(lab);
      const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.04), paint); mirror.position.set(side * (W / 2 + 0.05), 0.72, -0.74); box.add(mirror);
      for (const z of [-0.78, 0.74]) {
        const arch = new THREE.Mesh(new THREE.RingGeometry(0.17, 0.2, 24, 1, 0, Math.PI), trim);
        arch.rotation.y = (side * Math.PI) / 2; arch.position.set(side * (sideX + 0.002), 0.16, z); box.add(arch);
      }
    }
    // Windscreen, leaning back with the bodywork.
    const ws = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.12, 0.33), glass);
    const c0 = new THREE.Vector3(0, 0.79, -0.9), n0 = new THREE.Vector3(0, 0.2, -0.34).normalize();
    ws.position.copy(c0).addScaledVector(n0, 0.045); ws.lookAt(ws.position.clone().add(n0)); box.add(ws);
    const rear = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.28), glass); rear.position.set(0, 0.79, 1.2 + B + 0.003); box.add(rear);
    // Front: lamps, grille, bumper.
    const lamp = new THREE.MeshBasicMaterial({ color: new THREE.Color(9, 8, 6.5) });
    const tail = new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 0.25, 0.12) });
    const fz = -1.2 - B - 0.004;
    for (const side of [-1, 1]) {
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.06, 0.02), lamp); h.position.set(side * 0.27, 0.48, fz); box.add(h);
      const t = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.28, 0.02), tail); t.position.set(side * 0.36, 0.62, 1.2 + B + 0.006); box.add(t);
    }
    const grille = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.12, 0.02), trim); grille.position.set(0, 0.35, fz); box.add(grille);
    for (const y of [0.32, 0.36, 0.4]) { const bar = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.008, 0.024), chrome); bar.position.set(0, y, fz); box.add(bar); }
    const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.02, 20).rotateX(Math.PI / 2), gold); badge.position.set(0, 0.36, fz - 0.01); box.add(badge);
    for (const z of [fz - 0.02, 1.2 + B + 0.02]) { const bump = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.09, 0.06), trim); bump.position.set(0, 0.2, z); box.add(bump); }

    // Wheels: a visible five-spoke rim so the turning reads.
    const tyreG = new THREE.CylinderGeometry(0.16, 0.16, 0.11, 32).rotateZ(Math.PI / 2);
    const rimG = new THREE.CylinderGeometry(0.1, 0.1, 0.115, 28).rotateZ(Math.PI / 2);
    const spokeG = new THREE.BoxGeometry(0.012, 0.19, 0.03);
    const hubG = new THREE.CylinderGeometry(0.03, 0.03, 0.02, 16).rotateZ(Math.PI / 2);
    const tyre = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.85 });
    const rim = new THREE.MeshStandardMaterial({ color: 0x2a2a2c, metalness: 0.6, roughness: 0.4 });
    const wheels: THREE.Group[] = [];
    for (const [side, z] of [[-1, -0.78], [1, -0.78], [-1, 0.74], [1, 0.74]]) {
      const w = new THREE.Group();
      w.add(new THREE.Mesh(tyreG, tyre), new THREE.Mesh(rimG, rim));
      for (let k = 0; k < 5; k++) {
        const sp = new THREE.Mesh(spokeG, chrome);
        sp.position.x = side * 0.06; sp.rotation.x = (k / 5) * Math.PI * 2; w.add(sp);
      }
      const hub = new THREE.Mesh(hubG, chrome); hub.position.x = side * 0.066; w.add(hub);
      w.position.set(side * (W / 2 - 0.03), 0.16, z);
      box.add(w); wheels.push(w);
    }
    const blob = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 2.7).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.7, depthWrite: false, alphaMap: gradientTexture([[0, '#fff'], [0.55, '#888'], [1, '#000']], 128, 0, true) }));
    blob.position.y = 0.005; g.add(blob);

    const spot = new THREE.SpotLight(0xffefd2, 26, 11, 0.5, 0.6, 1.4);
    spot.position.set(0, 0.5, -1.15); spot.target.position.set(0, 0, -6);
    g.add(spot, spot.target);
    return { g, box, wheels };
  }
  const van = buildVan();
  scene.add(van.g);
  // What the scroll turns: the drawn wheels about x until the real vehicle replaces them.
  const spinner = { set: (a: number) => van.wheels.forEach((w) => { w.rotation.x = -a; }), r: 0.16 };

  /* The real vehicle: "Kia Carnival" by geyges on Sketchfab (Free Standard
     licence), simplified and compressed with glTF-Transform. In the file the
     nose points to -x, y is up, the car is about 5.17 long and the wheels stand
     on y = 0. 'tire 1' and 'tire 2' are the front wheels and 'tire 3' the rear
     axle, each pivoting on its own centre. 'Doors_Open' swings the front doors
     and slides the side doors; 'Lights_LowBeam' switches the lamps on. */
  const REAL = { url: BASE + 'hth-carnival.glb', len: 2.2, r: 0.371, wheels: ['tire 1', 'tire 2', 'tire 3'] };
  let doors: { mixer: THREE.AnimationMixer; action: THREE.AnimationAction; t0: number; t1: number; open: number } | null = null;
  let closed = false;

  // The first moment any track of a clip moves: the door clip sits late on its timeline.
  function motionStart(clip: THREE.AnimationClip) {
    let t0 = clip.duration;
    for (const tr of clip.tracks) {
      const n = tr.values.length / tr.times.length;
      for (let k = 1; k < tr.times.length; k++) {
        let moved = false;
        for (let c = 0; c < n; c++) if (Math.abs(tr.values[k * n + c] - tr.values[c]) > 1e-4) { moved = true; break; }
        if (moved) { t0 = Math.min(t0, tr.times[k - 1]); break; }
      }
    }
    return t0;
  }

  // A float copy of the attributes a merge needs, so world matrices can be baked
  // into geometry that arrives quantized.
  function floatGeometry(src: THREE.BufferGeometry, m: THREE.Matrix4) {
    const g = new THREE.BufferGeometry();
    for (const name of ['position', 'normal', 'uv']) {
      const a = src.getAttribute(name);
      if (!a) continue;
      const f = new Float32Array(a.count * a.itemSize);
      for (let i = 0; i < a.count; i++) for (let c = 0; c < a.itemSize; c++) f[i * a.itemSize + c] = a.getComponent(i, c);
      g.setAttribute(name, new THREE.BufferAttribute(f, a.itemSize));
    }
    const idx = src.index ? Uint32Array.from(src.index.array) : Uint32Array.from({ length: g.getAttribute('position').count }, (_, i) => i);
    // a mirrored part keeps its faces pointing out once its matrix is baked in
    if (m.determinant() < 0) for (let i = 0; i < idx.length; i += 3) { const t = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = t; }
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    g.applyMatrix4(m);
    return g;
  }

  async function loadRealVan() {
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);
    const gltf = await loader.loadAsync(REAL.url);
    const root = gltf.scene;
    const textures = new Set<THREE.Texture>();
    root.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      for (const mat of [m.material].flat() as THREE.MeshStandardMaterial[]) {
        for (const t of [mat.map, mat.normalMap, mat.roughnessMap, mat.metalnessMap, mat.emissiveMap]) if (t) { t.anisotropy = Math.min(8, maxAniso); textures.add(t); }
        mat.envMapIntensity = 1.6;
        // only the lamps glow through the bloom; the dashboard screen and tyre lettering stay dim
        if (!mat.name.startsWith('light_')) mat.emissiveIntensity = Math.min(mat.emissiveIntensity, 0.2);
      }
    });
    if (closed || signal.aborted) {
      root.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.geometry.dispose(); [m.material].flat().forEach((x) => x.dispose()); } });
      textures.forEach((t) => t.dispose());
      return;
    }
    textures.forEach((t) => track(t));

    // Lamps on, as for a night drive, and the door clip ready to be scrubbed.
    const mixer = new THREE.AnimationMixer(root);
    const clip = (name: string) => gltf.animations.find((c) => c.name === name);
    const low = clip('Lights_LowBeam');
    if (low) {
      const a = mixer.clipAction(low);
      a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; a.play(); a.time = low.duration;
    }
    const doorClip = clip('Doors_Open');
    let doorAction: THREE.AnimationAction | null = null;
    if (doorClip) {
      doorAction = mixer.clipAction(doorClip);
      doorAction.setLoop(THREE.LoopOnce, 1); doorAction.clampWhenFinished = true; doorAction.play();
      doorAction.time = motionStart(doorClip);
    }
    mixer.update(0);
    root.updateMatrixWorld(true);

    // The wheels turn about the car's side axis, expressed in each wheel's own frame.
    const q = new THREE.Quaternion(), side = new THREE.Vector3(0, 0, 1);
    const rig = REAL.wheels.map((n) => root.getObjectByName(n)).filter((o): o is THREE.Object3D => !!o).map((o) => ({
      o, q0: o.quaternion.clone(), ax: side.clone().applyQuaternion(o.getWorldQuaternion(q).invert()).normalize(),
    }));

    // Fewer draw calls: every part that never moves on its own is baked into
    // one mesh per material. Lamps switched off (scaled to nothing) are dropped.
    const moving = new Set<THREE.Object3D>(rig.map((w) => w.o));
    doorClip?.tracks.forEach((tr) => { const o = root.getObjectByName(THREE.PropertyBinding.parseTrackName(tr.name).nodeName); if (o) moving.add(o); });
    const movesWith = (o: THREE.Object3D | null): boolean => !!o && (moving.has(o) || movesWith(o.parent));
    const groups = new Map<string, { mat: THREE.Material; geos: THREE.BufferGeometry[] }>();
    const baked: THREE.Mesh[] = [];
    root.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh || Array.isArray(m.material) || movesWith(m)) return;
      baked.push(m);
      if (Math.abs(m.matrixWorld.determinant()) < 1e-12) return;
      const g = floatGeometry(m.geometry, m.matrixWorld);
      const key = m.material.uuid + Object.keys(g.attributes).join();
      const e = groups.get(key) ?? { mat: m.material, geos: [] };
      e.geos.push(g); groups.set(key, e);
    });
    const still = new THREE.Group();
    for (const { mat, geos } of groups.values()) {
      const merged = mergeGeometries(geos, false);
      geos.forEach((g) => g.dispose());
      if (merged) still.add(new THREE.Mesh(merged, mat));
    }
    const used = new Set<THREE.Material>([...groups.values()].map((e) => e.mat));
    for (const m of baked) {
      m.removeFromParent(); m.geometry.dispose();
      if (!used.has(m.material as THREE.Material)) (m.material as THREE.Material).dispose();
    }
    root.add(still);

    const bb = new THREE.Box3().setFromObject(root);
    const level = new THREE.Group();
    level.add(root);
    level.position.set(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2);
    const S = REAL.len / (bb.max.x - bb.min.x);
    const fit = new THREE.Group();
    fit.rotation.y = -Math.PI / 2;   // nose from -x to -z, like the drawn van
    fit.scale.setScalar(S);
    fit.add(level);

    van.g.remove(van.box);
    van.box.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.geometry.dispose(); [m.material].flat().forEach((x) => x.dispose()); } });
    van.g.add(fit);
    const spin = new THREE.Quaternion();
    // rolling toward -x turns the wheels positively about +z
    Object.assign(spinner, { set: (a: number) => rig.forEach((w) => w.o.quaternion.copy(w.q0).multiply(spin.setFromAxisAngle(w.ax, a))), r: REAL.r * S });
    if (doorAction && doorClip) doors = { mixer, action: doorAction, t0: motionStart(doorClip), t1: doorClip.duration - 1e-3, open: 0 };
    dirty = true;
  }

  /* ---------------------------------------------------------------- checkpoints */

  function pinGeometry() {
    const pts = [new THREE.Vector2(0, 0)], R = 0.42, cy = 1.3, a0 = -Math.PI / 3;
    const tx = R * Math.cos(a0), ty = cy + R * Math.sin(a0);
    for (let k = 1; k <= 6; k++) pts.push(new THREE.Vector2((tx * k) / 6, (ty * k) / 6));
    for (let k = 1; k <= 28; k++) { const a = a0 + ((Math.PI / 2 - a0) * k) / 28; pts.push(new THREE.Vector2(Math.max(R * Math.cos(a), 1e-4), cy + R * Math.sin(a))); }
    return new THREE.LatheGeometry(pts, 48);
  }
  const pinGeo = pinGeometry();
  const eyeGeo = new THREE.CircleGeometry(0.13, 40);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x15110c });
  const ringGeo = new THREE.RingGeometry(0.5, 0.58, 64).rotateX(-Math.PI / 2);
  const baseGeo = new THREE.CircleGeometry(0.6, 40).rotateX(-Math.PI / 2);
  const baseMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.55, depthWrite: false, alphaMap: gradientTexture([[0, '#fff'], [1, '#000']], 64, 0, true) });
  const pins = STOP_S.map((s) => {
    const p = at(s), rx = -p.tz, rz = p.tx;
    const g = new THREE.Group();
    g.position.set(p.x + rx * (ROAD_W / 2 + 1.2), 0, p.z + rz * (ROAD_W / 2 + 1.2));
    const mat = new THREE.MeshPhysicalMaterial({ color: 0xd69e4a, metalness: 1, roughness: 0.26, clearcoat: 0.6, emissive: 0x6b4413, emissiveIntensity: 0.15 });
    const head = new THREE.Group();
    head.add(new THREE.Mesh(pinGeo, mat));
    const eye = new THREE.Mesh(eyeGeo, eyeMat);
    eye.position.set(0, 1.3, 0.425); head.add(eye);
    g.add(head);
    g.scale.setScalar(0.85);
    const ringMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2, 0.8), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.y = 0.06; g.add(ring);
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.position.y = 0.04; g.add(base);
    scene.add(g);
    return { g, head, mat, ring, ringMat, on: false, lift: 0 };
  });
  const markDirty = () => { dirty = true; };
  function setPin(i: number, on: boolean) {
    const pin = pins[i]; if (pin.on === on) return; pin.on = on;
    gsap.to(pin, { lift: on ? 1 : 0, duration: on ? 0.9 : 0.3, ease: 'expo.out', onUpdate: markDirty });
    gsap.to(pin.mat, { emissiveIntensity: on ? 1.1 : 0.15, duration: 0.6, ease: 'power2.out' });
    if (on && !reduced) {
      pin.ring.scale.setScalar(1); pin.ringMat.opacity = 0.9;
      gsap.to(pin.ring.scale, { x: 3.4, z: 3.4, duration: 1.4, ease: 'power2.out' });
      gsap.to(pin.ringMat, { opacity: 0, duration: 1.4, ease: 'power2.out', onUpdate: markDirty });
    }
  }

  /* ---------------------------------------------------------------- post */

  // Tilt-shift with a round lens: a golden-angle disc blur whose radius grows
  // away from the focus band, so out-of-focus lights become soft discs.
  const tilt = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uFocus: { value: 0.5 }, uBand: { value: 0.1 }, uMax: { value: 6 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uFocus; uniform float uBand; uniform float uMax;
      varying vec2 vUv;
      void main() {
        float d = abs(vUv.y - uFocus);
        float r = smoothstep(uBand, uBand + 0.4, d) * uMax;
        vec4 base = texture2D(tDiffuse, vUv);
        if (r < 0.6) { gl_FragColor = base; return; }
        vec3 acc = base.rgb; float w = 1.0;
        float rot = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) * 6.2831853;
        for (int i = 0; i < 48; i++) {
          float fi = float(i) + 0.5;
          float a = fi * 2.39996323 + rot;
          vec2 o = vec2(cos(a), sin(a)) * sqrt(fi / 48.0) * r / uRes;
          acc += textureLod(tDiffuse, vUv + o, 0.0).rgb; w += 1.0;
        }
        gl_FragColor = vec4(acc / w, 1.0);
      }`,
  });
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }));
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(tilt);
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.5, 0.4, 0.95);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  let focus = { x: 0.7, y: 0.5 };
  function resize() {
    const W = canvas.clientWidth || 1, H = canvas.clientHeight || 1;
    const dpr = Math.min(window.devicePixelRatio, isPhone() ? 1.4 : 1.6);
    renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
    composer.setPixelRatio(dpr); composer.setSize(W, H);
    bloom.resolution.set(W / 2, H / 2);
    tilt.uniforms.uRes.value.set(W * dpr, H * dpr);
    lightsMat.uniforms.uPx.value = dpr;
    camera.aspect = W / H;
    focus = isPhone() ? { x: 0.5, y: 0.24 } : { x: 0.7, y: 0.5 };
    tilt.uniforms.uFocus.value = 1 - focus.y;
    camera.setViewOffset(W, H, -(focus.x - 0.5) * W, (0.5 - focus.y) * H, W, H);
    camera.updateProjectionMatrix();
    dirty = true;
  }

  /* ---------------------------------------------------------------- the story, in beats */

  // The doors open once, at the first year (the start of the story). Later years
  // are short pauses, so one scroll reads the card and the next drives on.
  const DWELL = 0.85, STOP = 0.35, TRAVEL = 0.45, CREEP = 0, ROLL = 0.8;
  const beats: Beat[] = [];
  let bt = 0;
  const push = (o: Omit<Beat, 'b0' | 'b1'>): Beat => { const b = { ...o, b0: bt, b1: bt + o.len } as Beat; bt += o.len; beats.push(b); return b; };
  push({ kind: 'intro', len: 0.6 });
  const dwellBeats: Beat[] = [];
  STOP_S.forEach((s, i) => {
    dwellBeats.push(push({ kind: 'dwell', i, len: i === 0 ? DWELL : STOP, s0: s, s1: s + CREEP }));
    if (i < STOP_S.length - 1) push({ kind: 'travel', i, len: TRAVEL, s0: s + CREEP, s1: STOP_S[i + 1], d: STOP_S[i + 1] - s - CREEP });
  });
  const FIN_S = STOP_S[STOP_S.length - 1] + CREEP;
  const finaleBeat = push({ kind: 'finale', len: 1.2, s0: FIN_S, s1: FIN_S + ROLL });
  push({ kind: 'outro', len: 0.7 });
  const TOTAL_B = bt;

  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);
  const smooth = (a: number, b: number, v: number) => { const x = clamp01((v - a) / (b - a)); return x * x * (3 - 2 * x); };
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const D2R = Math.PI / 180;
  const rot = ([x, z]: [number, number], a: number): [number, number] => { const c = Math.cos(a), s = Math.sin(a); return [x * c - z * s, x * s + z * c]; };
  // Directions blend by angle, the short way round: the chase camera now looks
  // back at the van while the overviews look north, and a straight blend of two
  // far-apart vectors would cut through the middle and swing the view.
  const mixDir = (a: [number, number], b: [number, number], t: number): [number, number] => {
    const a0 = Math.atan2(a[1], a[0]);
    let d = Math.atan2(b[1], b[0]) - a0;
    if (d > Math.PI) d -= 2 * Math.PI; else if (d < -Math.PI) d += 2 * Math.PI;
    const r = a0 + d * t;
    return [Math.cos(r), Math.sin(r)];
  };

  const NORTH: [number, number] = [0, -1];
  const camNear = () => (isPhone() ? 18 : 12.5);
  const OVER_SOUTH: Pose = { x: 70, z: 560, D: 520, pitch: 58, dir: NORTH };
  const OVER_ALL = (): Pose => (isPhone() ? { x: 270, z: 70, D: 8200, pitch: 70, dir: NORTH } : { x: 150, z: 40, D: 3500, pitch: 64, dir: NORTH });

  // The camera waits ahead of the van and looks back at it, so the van drives
  // toward the reader, top to bottom, its nose turned a little to the right,
  // away from the text.
  function chase(vs: number, Z: number): Pose {
    const p = at(vs);
    const h = mixDir(headingAt(vs, false), headingAt(vs, true), clamp01((Z - 1.5) / 8));
    const dir = mixDir(rot([-h[0], -h[1]], 0.3), NORTH, clamp01((Z - 8) / 30));
    return { x: p.x, z: p.z, D: camNear() * Z, pitch: 34 + 26 * clamp01((Z - 1) / 10), dir };
  }
  const blendPose = (a: Pose, b: Pose, t: number): Pose => ({
    x: lerp(a.x, b.x, t), z: lerp(a.z, b.z, t), D: Math.exp(lerp(Math.log(a.D), Math.log(b.D), t)), pitch: lerp(a.pitch, b.pitch, t), dir: mixDir(a.dir, b.dir, t),
  });

  function evaluate(b: number) {
    const k = beats.findIndex((x) => b < x.b1);
    const bk = beats[k < 0 ? beats.length - 1 : k];
    const t = clamp01((b - bk.b0) / bk.len);
    let vs = 0, pose: Pose, finale = 0, trail = -1, door = 0;
    if (bk.kind === 'intro') {
      pose = blendPose(OVER_SOUTH, chase(0, 1), ease(t));
    } else if (bk.kind === 'dwell') {
      vs = lerp(bk.s0!, bk.s1!, t); pose = chase(vs, 1);
      if (bk.i === 0) door = smooth(0.04, 0.3, t) * (1 - smooth(0.72, 0.95, t));
    } else if (bk.kind === 'travel') {
      vs = lerp(bk.s0!, bk.s1!, ease(t));
      const zmax = Math.min(Math.max(1 + bk.d! / 40, 1.35), 16);
      pose = chase(vs, 1 + (zmax - 1) * Math.pow(Math.sin(Math.PI * t), 1.4));
    } else if (bk.kind === 'finale') {
      // the camera lifts off and the road lights up the length of the country
      vs = lerp(bk.s0!, bk.s1!, ease(t));
      pose = blendPose(chase(vs, 1 + 30 * Math.pow(t, 1.6)), OVER_ALL(), ease(clamp01((t - 0.3) / 0.7)));
      trail = lerp(vs, TOTAL, ease(clamp01((t - 0.15) / 0.75)));
      finale = clamp01((t - 0.3) / 0.7);
    } else {
      vs = finaleBeat.s1!; pose = OVER_ALL(); finale = 1 + t; trail = TOTAL;
    }
    return { vs, pose, finale, trail: trail < 0 ? vs : trail, door };
  }

  const GAP = -2;   // between two stops: no card
  function cardFor(b: number) {
    if (b < beats[0].b1 - 0.15) return -1;
    for (let i = 0; i < dwellBeats.length; i++) {
      const d = dwellBeats[i], next = beats[beats.indexOf(d) + 1];
      const hold = next.kind === 'finale' ? 0.6 : 0.3;   // 2026 stays while the country lights up
      if (b >= d.b0 - 0.15 && b < next.b0 + next.len * hold) return i;
    }
    // Between two years the van drives with no text; the outro only comes after 2026.
    return b >= finaleBeat.b0 ? cards.length : GAP;
  }
  function stopIndexAt(vs: number) {
    for (let i = 0; i < STOP_S.length - 1; i++) if (vs < STOP_S[i + 1]) return i + (vs - STOP_S[i]) / (STOP_S[i + 1] - STOP_S[i]);
    return STOP_S.length - 1;
  }

  /* ---------------------------------------------------------------- text transitions */

  const elFor = (c: number) => (c === -1 ? intro : c === cards.length ? outro : c >= 0 ? cards[c] : null);
  let shownCard = -1;
  function showCard(next: number, prev: number) {
    const out = elFor(prev), inn = elFor(next);
    if (out) {
      gsap.killTweensOf(out);
      gsap.to(out, { autoAlpha: 0, y: reduced ? 0 : -14, duration: 0.28, ease: 'power2.out' });
    }
    if (next !== GAP) railBtns.forEach((b, i) => (i === next ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')));
    if (!inn) return;
    gsap.killTweensOf(inn);
    gsap.set(inn, { autoAlpha: 1, y: 0 });
    const parts = inn.querySelectorAll('[data-part]');
    const photo = inn.querySelector<HTMLElement>('[data-photo]');
    if (photo) {
      gsap.fromTo(photo, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.out', delay: 0.05 });
      const img = photo.querySelector('img');
      if (img) gsap.fromTo(img, { scale: 1.08 }, { scale: 1, duration: 1.2, ease: 'expo.out', delay: 0.05 });
    }
    gsap.fromTo(parts, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'expo.out', stagger: 0.06, delay: photo ? 0.18 : 0 });
  }

  /* ---------------------------------------------------------------- apply a frame */

  const camTarget = new THREE.Vector3();
  /** The reader's own turn of the view (drag to turn, below), in radians round the target. */
  let orbit = 0, orbitV = 0;
  function apply(b: number, withText: boolean) {
    const { vs, pose, finale, trail, door } = evaluate(b);
    const p = at(vs), rx = -p.tz, rz = p.tx;
    van.g.position.set(p.x + rx * LANE, DECK, p.z + rz * LANE);
    van.g.rotation.y = yawOf(p.tx, p.tz);
    spinner.set(vs / spinner.r);   // the wheels turn with the distance driven
    if (doors && Math.abs(door - doors.open) > 1e-4) {
      doors.open = door;
      doors.action.time = lerp(doors.t0, doors.t1, door);
      doors.mixer.update(0);
    }
    updateLamps(trail, lampPrevS < 0);

    const pitch = pose.pitch * D2R, [dx, dz] = orbit ? rot(pose.dir, orbit) : pose.dir;
    camTarget.set(pose.x, DECK + 0.3, pose.z);
    camera.position.set(pose.x - dx * Math.cos(pitch) * pose.D, DECK + 0.3 + Math.sin(pitch) * pose.D, pose.z - dz * Math.cos(pitch) * pose.D);
    camera.lookAt(camTarget);
    camera.near = Math.max(0.05, pose.D * 0.02); camera.far = pose.D * 40 + 400; camera.updateProjectionMatrix();
    const fogNear = pose.D * 1.6, fogFar = pose.D * 9;
    fog.near = fogNear; fog.far = fogFar; fogUniform.value.set(fogNear, fogFar);
    // moonlight from behind the camera's left shoulder, so the side we see is lit
    moon.position.set(pose.x + 60 * dz - 40 * dx, 120, pose.z - 60 * dx - 40 * dz); moon.target.position.set(pose.x, 0, pose.z);

    // labels keep a steady size on screen and turn to face the camera
    const yaw = Math.atan2(-dx, -dz);
    for (const l of labels) {
      const dist = camera.position.distanceTo(l.position);
      l.scale.setScalar(Math.max(dist * l.userData.size, 0.6));
      l.rotation.y = yaw;
      if (l.userData.near) { const o = 1 - clamp01((dist - 700) / 900); (l.material as THREE.MeshBasicMaterial).opacity = o; l.visible = o > 0.01; }
    }
    for (const pin of pins) {
      pin.head.position.y = pin.lift * 0.35;
      pin.head.rotation.y = Math.atan2(camera.position.x - pin.g.position.x, camera.position.z - pin.g.position.z);
    }
    STOP_S.forEach((s, i) => setPin(i, vs >= s - 0.05));

    const Z = pose.D / camNear();
    trailMat.uniforms.uS.value = trail;
    trailMat.uniforms.uA.value = clamp01((Z - 4) / 10) * 0.9;
    arcMat.uniforms.uDraw.value = clamp01(finale - 0.25) * 1.25;
    driveMat.opacity = 0.4 + 0.45 * clamp01(finale);

    // depth of field: strong in close-up for the miniature look, light from above
    const dpr = renderer.getPixelRatio();
    tilt.uniforms.uMax.value = (isPhone() ? 7 : 11) * dpr * (1 - 0.85 * clamp01((Z - 2) / 20));
    tilt.uniforms.uBand.value = isPhone() ? 0.07 : 0.1;

    if (!withText) return;
    const c = cardFor(b);
    if (c !== shownCard) showCard(c, shownCard);
    shownCard = c;
    fill.style.transform = `scaleX(${Math.max(0, Math.min(STOP_S.length - 1, stopIndexAt(vs))) / (STOP_S.length - 1)})`;
    railBtns.forEach((btn, i) => btn.toggleAttribute('data-past', vs >= STOP_S[i] - 0.05));
  }

  /* ---------------------------------------------------------------- run */

  const cleanups: (() => void)[] = [];
  let raf = 0;
  /** Asks for a frame after the reader turns the view (the reduced-motion branch has no loop). */
  let wake = () => { dirty = true; };

  /* Drag to turn: dragging sideways on the map swings the camera round the van,
     or round the whole country in the overview. A flick keeps it turning for a
     moment; scrolling on eases the view back to the front of the van. */
  const TURN = (2 * Math.PI) / 1100;   // one full turn for about 1100 px of drag
  let dragId = -1, dragX = 0, dragT = 0;
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0 || dragId !== -1) return;
    dragId = e.pointerId; dragX = e.clientX; dragT = e.timeStamp; orbitV = 0;
    canvas.setPointerCapture(e.pointerId);
    canvas.dataset.dragging = '';
    if (e.pointerType === 'mouse') e.preventDefault();   // no text selection while dragging
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerId !== dragId) return;
    const d = (e.clientX - dragX) * TURN, dtm = Math.max(e.timeStamp - dragT, 1);
    dragX = e.clientX; dragT = e.timeStamp;
    orbit += d;
    orbitV = orbitV * 0.6 + ((d / dtm) * 1000) * 0.4;   // rad/s, smoothed for the flick
    wake();
  };
  const onUp = (e: PointerEvent) => {
    if (e.pointerId !== dragId) return;
    dragId = -1;
    if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    delete canvas.dataset.dragging;
    // a flick only if the pointer was still moving when it let go
    if (reduced || e.type === 'pointercancel' || e.timeStamp - dragT > 80) orbitV = 0;
  };
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);
  cleanups.push(() => {
    canvas.removeEventListener('pointerdown', onDown);
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerup', onUp);
    canvas.removeEventListener('pointercancel', onUp);
  });

  if (reduced) {
    // A still overview with every route lit; the stops are a plain list (CSS).
    resize();
    apply(TOTAL_B - 0.01, false);
    composer.render();
    const onResize = () => { resize(); apply(TOTAL_B - 0.01, false); composer.render(); };
    window.addEventListener('resize', onResize);
    cleanups.push(() => window.removeEventListener('resize', onResize));
    wake = () => {
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; apply(TOTAL_B - 0.01, false); composer.render(); });
    };
  } else {
    gsap.set([...cards, outro], { autoAlpha: 0 });
    let target = 0, cur = 0;
    let onDriveToggle = () => {};
    const st = ScrollTrigger.create({
      trigger: section, start: 'top top', end: 'bottom bottom', invalidateOnRefresh: true,
      onUpdate: (self) => { target = self.progress * TOTAL_B; },
      onToggle: () => onDriveToggle(),
    });
    cleanups.push(() => st.kill());
    // Start where the reader already is, without replaying the intro.
    cur = target = st.progress * TOTAL_B;

    /** Where the page rests to read stop i, as a share of the whole drive. */
    const restAt = (i: number) => (dwellBeats[i].b0 + dwellBeats[i].len * 0.45) / TOTAL_B;

    // Touch screens: one swipe, one milestone. Each stop is a snap point that a
    // flick may not run past, however fast it is (scroll-snap-stop: always).
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
      const html = document.documentElement;
      const pad = parseFloat(getComputedStyle(html).scrollPaddingTop) || 0;
      // The lift-off after 2026 is long: one more rest inside it, so a slow drag gets through too.
      const liftOff = (finaleBeat.b0 + finaleBeat.len * 0.75) / TOTAL_B;
      const points = [0, ...dwellBeats.map((_, i) => restAt(i)), liftOff, 1].map((p) => {
        const el = document.createElement('i');
        el.className = snapClass;
        el.setAttribute('aria-hidden', 'true');
        el.style.top = `calc((100% - 100svh) * ${p.toFixed(5)} + ${pad}px)`;
        section.appendChild(el);
        return el;
      });
      // During the drive the page always comes to rest on a stop, never between
      // two years where no card shows. Outside it the page scrolls freely.
      let scripted = false;
      const setSnap = () => { html.style.scrollSnapType = scripted ? 'none' : st.isActive ? 'y mandatory' : 'y proximity'; };
      onDriveToggle = setSnap;
      // Scripted scrolling (the year rail, "skip", in-page links) must not be
      // caught by the snap points on its way, so it runs with snapping off
      // until the next touch.
      const on = () => { scripted = false; setSnap(); };
      const off = (e: Event) => {
        if ((e.target as Element | null)?.closest?.('a[href*="#"], [data-rail] button')) { scripted = true; setSnap(); }
      };
      on();
      window.addEventListener('touchstart', on, { passive: true });
      document.addEventListener('click', off, true);
      cleanups.push(() => {
        onDriveToggle = () => {};
        window.removeEventListener('touchstart', on);
        document.removeEventListener('click', off, true);
        html.style.scrollSnapType = '';
        points.forEach((el) => el.remove());
      });
    }

    railBtns.forEach((btn, i) => {
      const onClick = () => {
        const y = st.start + (st.end - st.start) * restAt(i);
        const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: { duration?: number }) => void } }).__lenis;
        if (lenis) lenis.scrollTo(y, { duration: 1.4 });
        else window.scrollTo({ top: y, behavior: 'smooth' });
      };
      btn.addEventListener('click', onClick);
      cleanups.push(() => btn.removeEventListener('click', onClick));
    });

    resize();
    apply(cur, true);
    let visible = true, last = performance.now();
    const tick = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min((now - last) / 1000, 0.1); last = now;
      const k = 1 - Math.exp(-dt * 6);
      if (Math.abs(target - cur) > 1e-4) {
        const step = (target - cur) * k;
        cur += step; dirty = true;
        // scrolling on brings the view back to the front of the van, the short way round
        if (dragId === -1 && !orbitV && orbit) {
          orbit = Math.atan2(Math.sin(orbit), Math.cos(orbit)) * Math.exp(-Math.abs(step) * 5);
          if (Math.abs(orbit) < 1e-3) orbit = 0;
        }
      }
      if (dragId === -1 && orbitV) {
        orbit += orbitV * dt; orbitV *= Math.exp(-dt * 4);
        if (Math.abs(orbitV) < 0.02) orbitV = 0;
        dirty = true;
      }
      if (dirty) { apply(cur, true); composer.render(); dirty = false; }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((es) => {
      visible = es[es.length - 1].isIntersecting;
      if (visible && !raf) { last = performance.now(); dirty = true; raf = requestAnimationFrame(tick); }
    }, { rootMargin: '200px 0px' });
    io.observe(section);
    cleanups.push(() => io.disconnect());
    const onResize = () => resize();
    window.addEventListener('resize', onResize);
    cleanups.push(() => window.removeEventListener('resize', onResize));
  }

  // The real van follows once the scene runs; the drawn van stays if it cannot load.
  loadRealVan().then(() => {
    if (closed || !reduced) return;
    apply(TOTAL_B - 0.01, false);
    composer.render();
  }).catch(() => {});

  return () => {
    closed = true;
    if (raf) cancelAnimationFrame(raf);
    cleanups.forEach((f) => f());
    gsap.killTweensOf([intro, outro, ...cards, ...pins, ...pins.map((p) => p.mat), ...pins.map((p) => p.ringMat), ...pins.map((p) => p.ring.scale)]);
    scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      const mats = m.material ? (Array.isArray(m.material) ? m.material : [m.material]) : [];
      mats.forEach((x) => x.dispose());
    });
    disposables.forEach((d) => d.dispose());
    composer.dispose();
    renderer.dispose();
  };
}
