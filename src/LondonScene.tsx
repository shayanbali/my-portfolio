import { useEffect, useRef, useState } from 'react';

// Pixel-art view of the Thames, drawn on a small canvas and scaled up.
const HEIGHT = 108;
const DECK = 62;
const WATER = 76;
const FRAME_MS = 80;

const times = ['dawn', 'day', 'dusk', 'night'] as const;
type Time = (typeof times)[number];

type Palette = {
  sky: string[];
  orb: string;
  cloud: string;
  cloudShade: string;
  far: string;
  near: string;
  window: string;
  bridge: string;
  bridgeShade: string;
  water: string;
  ripple: string;
  bank: string;
  reeds: string[];
};

const palettes: Record<Time, Palette> = {
  dawn: {
    sky: ['#a9a3b8', '#cfb0ac', '#ecc3a0', '#f8dcb4'],
    orb: '#fff0c9', cloud: '#fbe3cc', cloudShade: '#deb9ab',
    far: '#c9a596', near: '#9c7a74', window: '#f8dcb4',
    bridge: '#c79f7e', bridgeShade: '#8f6a58', water: '#b9a3a3', ripple: '#f0cda9',
    bank: '#7c5a41', reeds: ['#8d6844', '#b58a55', '#d9b377', '#ecd09a'],
  },
  day: {
    sky: ['#b9d0d8', '#cddad6', '#e2e2cf', '#f3e4c6'],
    orb: '#f3cf82', cloud: '#fdf5e4', cloudShade: '#dfdccb',
    far: '#c2c3b4', near: '#9aa398', window: '#c9cdbf',
    bridge: '#d8bd94', bridgeShade: '#a5825f', water: '#94b3b4', ripple: '#cfdcd0',
    bank: '#8a6a42', reeds: ['#94703f', '#bd9450', '#dcb96f', '#efd798'],
  },
  dusk: {
    sky: ['#6b4a63', '#a35d60', '#d98559', '#f4b978'],
    orb: '#ffdf9a', cloud: '#e9a07a', cloudShade: '#b96f66',
    far: '#9c5f58', near: '#643f49', window: '#ffd27a',
    bridge: '#9a6350', bridgeShade: '#5f3b3e', water: '#7a5160', ripple: '#eba26c',
    bank: '#4f3029', reeds: ['#5b382b', '#875033', '#b8713f', '#dc9a55'],
  },
  night: {
    sky: ['#1d1a2e', '#28223b', '#382c47', '#523b50'],
    orb: '#f6e7c4', cloud: '#4a3b55', cloudShade: '#382e47',
    far: '#3b3049', near: '#231d30', window: '#f3b65f',
    bridge: '#5b4650', bridgeShade: '#33283a', water: '#2a2439', ripple: '#8a6457',
    bank: '#1f1719', reeds: ['#2f2221', '#4a332a', '#694632', '#8b5f3d'],
  },
};

const fixed: Record<string, string> = {
  R: '#b8321f', r: '#8c2316', G: '#f7e3b5', K: '#2b211e', W: '#fbf3e4', w: '#d9cbb6', O: '#dd7a35', B: '#6e4a33',
};

const bus = [
  '.RRRRRRRRRRRRRRRR.',
  'RGGRGGRGGRGGRGGRRR',
  'RGGRGGRGGRGGRGGRRR',
  'RRRRRRRRRRRRRRRRRR',
  'RWWWWWWWWWWWWRRRRR',
  'RGGRGGRGGRGGRRRGGR',
  'RGGRGGRGGRGGRRRGGR',
  'rRRRRRRRRRRRRRRRRG',
  '..KKK.......KKK...',
];
const taxi = ['...KKKKK....', '..KGGKGGK...', 'KKKKKKKKKKKG', 'KKKKKKKKKKKK', '.KK......KK.'];
const boat = [
  '......RR............',
  '......WW............',
  '...WWWWWWWWWWW......',
  '...WKWKWKWKWKW......',
  'BWWWWWWWWWWWWWWWWWWB',
  '.BBBBBBBBBBBBBBBBBB.',
  '..BBBBBBBBBBBBBBBB..',
];
const swan = ['.......WW.', '......WWOO', '......W...', '.WW...W...', 'WWWWW.WW..', '.WWWWWWWw.', '..wwwwww..'];

// Repeatable noise, so the scene looks the same on every visit.
const noise = (n: number) => {
  const x = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};
const wrap = (x: number, size: number) => ((x % size) + size) % size;

function londonTime(now = new Date()): Time {
  // Day length at 51.5° north; solar noon in London is close to 12:00 UTC.
  const day = (now.getTime() - Date.UTC(now.getUTCFullYear(), 0, 0)) / 86400000;
  const half = (12.2 + 4.4 * Math.cos((2 * Math.PI * (day - 172)) / 365)) / 2;
  const hour = now.getUTCHours() + now.getUTCMinutes() / 60;
  if (Math.abs(hour - (12 - half)) < 0.75) return 'dawn';
  if (Math.abs(hour - (12 + half)) < 0.75) return 'dusk';
  return Math.abs(hour - 12) < half ? 'day' : 'night';
}

type Ctx = CanvasRenderingContext2D;
const rect = (c: Ctx, color: string, x: number, y: number, w: number, h: number) => {
  c.fillStyle = color;
  c.fillRect(Math.round(x), Math.round(y), w, h);
};

function sprite(c: Ctx, rows: string[], x: number, y: number, flip = false) {
  rows.forEach((row, j) =>
    [...row].forEach((ch, i) => {
      if (ch !== '.') rect(c, fixed[ch], x + (flip ? row.length - 1 - i : i), y + j, 1, 1);
    }),
  );
}

const landmarks: Record<string, (c: Ctx, p: Palette, x: number) => void> = {
  bigBen(c, p, x) {
    rect(c, p.near, x - 4, 26, 8, DECK - 26);
    rect(c, p.near, x - 5, 24, 10, 11);
    for (let i = 0; i < 5; i++) rect(c, p.near, x - 4 + i, 22 - i * 2, 8 - i * 2 || 1, 2);
    rect(c, p.near, x - 0.5, 8, 1, 6);
    rect(c, fixed.G, x - 2, 27, 4, 5);
    rect(c, fixed.G, x - 3, 28, 6, 3);
    rect(c, p.near, x, 28, 1, 2);
    for (let y = 38; y < DECK; y += 4) { rect(c, p.far, x - 2, y, 1, 2); rect(c, p.far, x + 1, y, 1, 2); }
    rect(c, p.near, x + 4, 48, 34, DECK - 48);
    for (let i = 7; i < 38; i += 5) { rect(c, p.near, x + i, 45, 1, 3); rect(c, p.window, x + i, 52, 2, 3); }
  },
  eye(c, p, x) {
    const cy = 37;
    for (let a = 0; a < 360; a += 1.5) {
      const rad = (a * Math.PI) / 180;
      rect(c, p.near, x + Math.cos(rad) * 19, cy + Math.sin(rad) * 19, 1, 1);
      if (a % 30 === 0) for (let r = 2; r < 19; r += 2) rect(c, p.far, x + Math.cos(rad) * r, cy + Math.sin(rad) * r, 1, 1);
    }
    for (let a = 0; a < 360; a += 22.5) {
      const rad = (a * Math.PI) / 180;
      rect(c, p.window, x + Math.cos(rad) * 21 - 0.5, cy + Math.sin(rad) * 21 - 0.5, 2, 2);
    }
    for (let i = 0; i < DECK - cy; i++) { rect(c, p.near, x - i * 0.42, cy + i, 1, 1); rect(c, p.near, x + i * 0.42, cy + i, 1, 1); }
    rect(c, p.near, x - 1, cy - 1, 3, 3);
  },
  stPauls(c, p, x) {
    rect(c, p.near, x - 0.5, 27, 1, 6);
    rect(c, p.near, x - 1.5, 29, 3, 1);
    rect(c, p.near, x - 2, 33, 4, 3);
    [5, 8, 10, 12, 13, 14, 14].forEach((w, i) => rect(c, p.near, x - w / 2, 36 + i, w, 1));
    rect(c, p.near, x - 8, 43, 16, 7);
    for (let i = -6; i < 8; i += 3) rect(c, p.far, x + i, 44, 1, 5);
    rect(c, p.near, x - 17, 50, 34, DECK - 50);
    for (const side of [-17, 12]) { rect(c, p.near, x + side, 43, 5, 8); rect(c, p.near, x + side + 2, 39, 1, 4); }
    for (let i = -14; i < 15; i += 5) rect(c, p.window, x + i, 54, 2, 3);
  },
  gherkin(c, p, x) {
    [2, 4, 6, 8, 9, 10, 11, 12].forEach((w, i) => rect(c, p.near, x - w / 2, 26 + i * 2, w, 2));
    rect(c, p.near, x - 6, 42, 12, DECK - 42);
    for (let y = 32; y < DECK; y += 1) if (y % 3) rect(c, p.far, x - 4 + ((y * 1) % 8), y, 1, 1);
  },
  shard(c, p, x) {
    for (let y = 6; y < DECK; y++) {
      const w = Math.max(1, Math.round((y - 4) * 0.3));
      rect(c, p.near, x - w / 2, y, w, 1);
      if (y > 14 && y % 4 === 0) rect(c, p.window, x - w / 2 + 1 + Math.floor(noise(y) * (w - 2)), y, 1, 1);
      if (y > 10) rect(c, p.far, x + w * 0.12, y, 1, 1);
    }
  },
};

function drawSky(c: Ctx, width: number, time: Time) {
  const p = palettes[time];
  p.sky.forEach((color, i) => rect(c, color, 0, i * 19, width, 20));

  if (time === 'night') {
    for (let i = 0; i < width / 5; i++) rect(c, i % 4 ? '#8d7f93' : '#f6e7c4', noise(i) * width, noise(i + 500) * 42, 1, 1);
  }
  const orbY = time === 'day' || time === 'night' ? 17 : 44;
  const orbX = Math.round(width * 0.9);
  for (let y = -8; y <= 8; y++) {
    const half = Math.round(Math.sqrt(70 - y * y));
    if (half) rect(c, p.orb, orbX - half, orbY + y, half * 2, 1);
  }
  if (time === 'night') { rect(c, '#dcc9a4', orbX - 4, orbY - 3, 3, 2); rect(c, '#dcc9a4', orbX + 1, orbY + 2, 4, 2); }

}

function drawCity(c: Ctx, width: number, time: Time) {
  const p = palettes[time];
  for (let x = 0, i = 0; x < width; i++) {
    const w = 7 + Math.floor(noise(i + 40) * 12);
    const top = 44 + Math.floor(noise(i + 90) * 13);
    rect(c, p.far, x, top, w, DECK - top);
    if (time === 'night' || time === 'dusk') {
      for (let y = top + 2; y < DECK - 1; y += 3)
        for (let k = 1; k < w - 1; k += 3) if (noise(x * 7 + y * 31 + k) > 0.6) rect(c, p.window, x + k, y, 1, 1);
    }
    x += w + (noise(i + 7) > 0.7 ? 2 : 0);
  }

  const placed: [string, number][] =
    width < 230
      ? [['bigBen', 0.13], ['eye', 0.55], ['shard', 0.87]]
      : [['eye', 0.13], ['bigBen', 0.28], ['stPauls', 0.52], ['gherkin', 0.66], ['shard', 0.79]];
  placed.forEach(([name, at]) => landmarks[name](c, p, Math.round(width * at)));

  rect(c, p.water, 0, WATER - 6, width, HEIGHT);
  // Bridge arches, cut out of a solid span.
  rect(c, p.bridge, 0, DECK, width, 3);
  rect(c, p.bridgeShade, 0, DECK + 3, width, 1);
  for (let x = -10; x < width; x += 38) {
    for (let i = 0; i < 38; i++) {
      const u = (i - 19) / 16;
      const bottom = Math.abs(u) >= 1 ? WATER + 3 : DECK + 14 - Math.round(Math.sqrt(1 - u * u) * 9);
      rect(c, p.bridge, x + i, DECK + 4, 1, bottom - DECK - 4);
      if (Math.abs(u) < 1) rect(c, p.bridgeShade, x + i, bottom, 1, 1);
    }
    rect(c, p.bridgeShade, x - 3, WATER + 2, 6, 2);
    rect(c, p.bridgeShade, x, DECK - 6, 1, 6);
    rect(c, time === 'day' ? p.bridgeShade : p.window, x - 1, DECK - 8, 3, 2);
  }
}

const clouds = [
  { x: 20, y: 12, speed: 0.012 },
  { x: 130, y: 24, speed: 0.008 },
  { x: 260, y: 8, speed: 0.01 },
  { x: 380, y: 20, speed: 0.013 },
];

function drawFrame(c: Ctx, sky: HTMLCanvasElement, city: HTMLCanvasElement, width: number, time: Time, t: number) {
  const p = palettes[time];
  c.drawImage(sky, 0, 0);
  for (const cloud of clouds.slice(0, Math.max(2, Math.round(width / 110)))) {
    const x = wrap(cloud.x + t * cloud.speed * 10, Math.max(width, 420) + 60) - 60;
    rect(c, p.cloudShade, x - 4, cloud.y + 7, 48, 3);
    rect(c, p.cloud, x, cloud.y + 4, 40, 4);
    rect(c, p.cloud, x + 8, cloud.y + 1, 22, 3);
    rect(c, p.cloud, x + 13, cloud.y - 2, 10, 3);
  }

  c.drawImage(city, 0, 0);

  const road = width + 80;
  sprite(c, bus, wrap(width * 0.35 + t * 0.7, road) - 40, DECK - 9);
  sprite(c, taxi, wrap(width * 0.75 - t * 1.1, road) - 40, DECK - 5, true);

  for (let i = 0; i < width / 3; i++) {
    const y = WATER + 5 + Math.floor(noise(i + 300) * 20);
    const x = wrap(noise(i + 200) * width + Math.sin(t * 0.05 + i) * 3, width);
    if (Math.sin(t * 0.08 + i * 2.3) > -0.2) rect(c, p.ripple, x, y, 3 + (i % 5), 1);
  }

  const boatX = wrap(width * 0.1 + t * 0.22, width + 60) - 30;
  sprite(c, boat, boatX, WATER + 1);
  rect(c, p.ripple, boatX - 6, WATER + 8, 24, 1);

  [[0.42, 0.05, false], [0.36, 0.05, false], [0.8, -0.04, true]].forEach(([at, speed, flip], i) => {
    const x = wrap(width * Number(at) + t * Number(speed), width + 30) - 15;
    const y = WATER + 9 + (i % 2) * 3 + Math.round(Math.sin(t * 0.06 + i * 2) * 0.6);
    sprite(c, swan, x, y, Boolean(flip));
    rect(c, p.ripple, x, y + 7, 10, 1);
  });

  for (let x = 0; x < width; x++) rect(c, p.bank, x, 102 + Math.round(Math.sin(x * 0.09) * 1.5), 1, 10);
  const count = Math.round(width * 1.3);
  for (let i = 0; i < count; i++) {
    const depth = i / count;
    const x = noise(i + 1000) * width;
    const clump = 0.55 + 0.45 * Math.sin(x * 0.045 + 1);
    const height = Math.round((6 + noise(i + 2000) * 13) * clump + 4 - depth * 3);
    const sway = Math.sin(t * 0.055 - x * 0.04 + noise(i) * 1.2) * 1.8 + 0.8;
    const head = noise(i + 3000) > 0.45;
    const base = HEIGHT - 1 + Math.round(depth * 2);
    for (let j = 0; j < height; j++) {
      const f = j / height;
      const dx = sway * f * f;
      const isHead = head && f > 0.62;
      const tone = isHead ? 2 + (i % 2) : i % 2;
      rect(c, p.reeds[tone], x + dx, base - j, isHead && j % 2 ? 2 : 1, 1);
    }
  }
}

export default function LondonScene() {
  const holder = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const clock = useRef(0);
  const [time, setTime] = useState<Time>(() => londonTime());
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const el = holder.current!;
    const view = canvas.current!;
    const c = view.getContext('2d')!;
    const sky = document.createElement('canvas');
    const city = document.createElement('canvas');
    let frame = 0;
    let last = 0;
    let visible = false;

    const resize = () => {
      const scale = el.clientHeight / HEIGHT;
      const width = Math.ceil(el.clientWidth / scale);
      view.width = sky.width = city.width = width;
      view.height = sky.height = city.height = HEIGHT;
      drawSky(sky.getContext('2d')!, width, time);
      drawCity(city.getContext('2d')!, width, time);
      drawFrame(c, sky, city, width, time, clock.current);
    };
    const tick = (now: number) => {
      if (now - last >= FRAME_MS) {
        last = now;
        clock.current += 1;
        drawFrame(c, sky, city, view.width, time, clock.current);
      }
      frame = requestAnimationFrame(tick);
    };

    const sizeWatcher = new ResizeObserver(resize);
    sizeWatcher.observe(el);
    // Animate only while the scene is on screen.
    const viewWatcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === visible) return;
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible && !paused) frame = requestAnimationFrame(tick);
    });
    viewWatcher.observe(el);

    return () => {
      cancelAnimationFrame(frame);
      sizeWatcher.disconnect();
      viewWatcher.disconnect();
    };
  }, [time, paused]);

  return (
    <div className="scene" ref={holder}>
      <canvas
        ref={canvas}
        role="img"
        aria-label={`Pixel-art view of London across the Thames at ${time}, with a red bus crossing a bridge, a boat, swans and reeds`}
      />
      <div className="scene-controls">
        <button
          type="button"
          title="Change the time of day"
          onClick={() => setTime(times[(times.indexOf(time) + 1) % times.length])}
        >
          London, {time}
        </button>
        <button type="button" onClick={() => setPaused(!paused)}>
          {paused ? 'Play' : 'Pause'}
        </button>
      </div>
    </div>
  );
}
