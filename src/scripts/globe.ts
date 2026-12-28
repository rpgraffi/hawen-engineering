import land from './land.txt?raw';

const RAD = Math.PI / 180;
const HOME = [47.7, 9.8];
export const places: Record<string, number[]> = {
  China: [35.9, 104.2], France: [46.6, 2.5], Germany: [51.2, 10.4], Sweden: [60.5, 15.2], Liechtenstein: [47.2, 9.5], Poland: [52.1, 19.4], Netherlands: [52.2, 5.3],
  USA: [39.8, -98.6], Romania: [45.9, 24.9], Austria: [47.6, 14.1], Italy: [42.8, 12.6], Serbia: [44.2, 20.9], Canada: [56.1, -106.3], India: [22.4, 79], Japan: [36.5, 138.3], Australia: [-25.3, 133.8], Denmark: [56, 9.5], Mexico: [23.6, -102.5],
};

const vector = ([lat, lon]: number[]) => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];

const points = land.trim().split('\n').flatMap((row, i) =>
  [...row].flatMap((bit, j) => (bit === '1' ? [vector([78 - i * 2, -180 + ((j + 0.5) * 360) / row.length])] : [])));

export function start(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const view = { lat: 24, lon: -40, vlat: 0, vlon: 0 };
  const aim = { lat: 34, lon: 24 };
  const grow = { x: 0, v: 0 };
  let place = 'Germany';
  let size = 0;
  let frame = 0;
  let then = 0;
  let time = 0;
  let drag: { x: number; y: number } | null = null;
  let visible = false;

  const project = (v: number[], lift = 1) => {
    const lon = -view.lon * RAD;
    const lat = view.lat * RAD;
    const x = v[0] * Math.cos(lon) + v[2] * Math.sin(lon);
    const z = v[2] * Math.cos(lon) - v[0] * Math.sin(lon);
    const y = v[1] * Math.cos(lat) - z * Math.sin(lat);
    const depth = v[1] * Math.sin(lat) + z * Math.cos(lat);
    const radius = size * 0.46 * lift;
    return [size / 2 + x * radius, size / 2 - y * radius, depth];
  };

  const mark = (at: number[], strong: boolean) => {
    const [x, y, z] = project(vector(at), 1.005);
    if (z < 0) return;
    if (strong) {
      const pulse = still ? 0.4 : (time * 0.55) % 1;
      ctx.strokeStyle = `rgb(125 190 246 / ${(1 - pulse) * 0.8})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(x, y, 6 + pulse * 22, 0, 7);
      ctx.stroke();
    }
    ctx.fillStyle = strong ? '#fff' : '#4591d8';
    ctx.beginPath();
    ctx.arc(x, y, strong ? 5.5 : 3.5, 0, 7);
    ctx.fill();
  };

  const draw = () => {
    ctx.clearRect(0, 0, size, size);
    const glow = ctx.createRadialGradient(size * 0.62, size * 0.32, 0, size / 2, size / 2, size * 0.46);
    glow.addColorStop(0, '#13263a');
    glow.addColorStop(1, '#070c13');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.46, 0, 7);
    ctx.fill();
    for (const point of points) {
      const [x, y, z] = project(point);
      if (z < 0.02) continue;
      ctx.fillStyle = `rgb(122 178 232 / ${0.12 + z * 0.62})`;
      const r = (0.5 + z * 0.95) * (size / 640);
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 7);
      ctx.fill();
    }
    for (const at of Object.values(places)) mark(at, false);

    const a = vector(HOME);
    const b = vector(places[place]);
    const angle = Math.acos(Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
    if (angle > 0.05) {
      ctx.strokeStyle = '#7dbef6';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      const end = Math.min(1, Math.max(0, grow.x));
      let down = false;
      for (let i = 0; i <= 60; i++) {
        const t = (i / 60) * end;
        const p = Math.sin((1 - t) * angle) / Math.sin(angle);
        const q = Math.sin(t * angle) / Math.sin(angle);
        const [x, y, z] = project([0, 1, 2].map((k) => a[k] * p + b[k] * q), 1 + Math.sin(t * Math.PI) * angle * 0.16);
        if (z < -0.1) { down = false; continue; }
        if (down) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        down = true;
      }
      ctx.stroke();
    }
    mark(places[place], true);
  };

  const tick = (now: number) => {
    const dt = Math.min(0.032, (now - then) / 1000 || 0.016);
    then = now;
    time += dt;
    if (!drag) {
      view.vlon += (38 * (aim.lon - view.lon) - 9.5 * view.vlon) * dt;
      view.vlat += (38 * (aim.lat - view.lat) - 9.5 * view.vlat) * dt;
      view.lon += view.vlon * dt;
      view.lat += view.vlat * dt;
    }
    if (Math.abs(aim.lon - view.lon) < 30) {
      grow.v += (60 * (1 - grow.x) - 13 * grow.v) * dt;
      grow.x += grow.v * dt;
    }
    draw();
    frame = visible ? requestAnimationFrame(tick) : 0;
  };

  const wake = () => {
    if (still) { view.lon = aim.lon; view.lat = aim.lat; grow.x = 1; if (size) draw(); return; }
    if (frame || !visible) return;
    then = performance.now();
    frame = requestAnimationFrame(tick);
  };

  canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    drag = { x: e.clientX, y: e.clientY };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = (e.clientX - drag.x) * -0.25;
    const dy = (e.clientY - drag.y) * 0.25;
    view.lon += dx;
    view.lat = Math.max(-60, Math.min(80, view.lat + dy));
    view.vlon = dx * 40;
    view.vlat = dy * 40;
    drag = { x: e.clientX, y: e.clientY };
  });
  const drop = () => { drag = null; };
  canvas.addEventListener('pointerup', drop);
  canvas.addEventListener('pointercancel', drop);

  new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio, 2);
    size = canvas.clientWidth;
    canvas.width = canvas.height = size * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); }).observe(canvas);

  return (name: string) => {
    if (name !== place) { grow.x = 0; grow.v = 0; }
    place = name;
    const [lat, lon] = places[name];
    aim.lat = lat * 0.62;
    aim.lon = (lon + HOME[1]) / 2 + (lon > 60 ? 12 : 8);
    wake();
  };
}
