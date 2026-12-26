type Dot = { x: number; y: number; r: number; dx: number; dy: number; dr: number; vx: number; vy: number; vr: number; wait: number };

const GAP = 30;
const REACH = 130;

export function start(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pointer = { x: -999, y: -999 };
  let dots: Dot[] = [];
  let width = 0;
  let height = 0;
  let frame = 0;
  let then = 0;
  let visible = false;
  let ring: { x: number; y: number; r: number } | null = null;

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    for (const dot of dots) {
      const r = Math.max(0, dot.r + dot.dr);
      if (r < 0.15) continue;
      const lift = Math.min(1, Math.abs(dot.dr) / 2.5);
      ctx.fillStyle = `rgb(${69 + 80 * lift} ${145 + 60 * lift} ${216 + 34 * lift} / ${Math.min(1, 0.22 + dot.r / 5 + lift * 0.6)})`;
      ctx.beginPath();
      ctx.arc(dot.x + dot.dx, dot.y + dot.dy, r, 0, 7);
      ctx.fill();
    }
  };

  const tick = (now: number) => {
    const dt = Math.min(0.032, (now - then) / 1000 || 0.016);
    then = now;
    let energy = 0;
    if (ring && (ring.r += 1100 * dt) > width + height) ring = null;
    if (ring) energy = 1;
    for (const dot of dots) {
      if (dot.wait > 0) { dot.wait -= dt; energy = 1; continue; }
      const px = dot.x - pointer.x;
      const py = dot.y - pointer.y;
      const near = Math.max(0, 1 - Math.hypot(px, py) / REACH);
      const push = near * near * 26;
      const angle = Math.atan2(py, px);
      dot.vx += (150 * (Math.cos(angle) * push - dot.dx) - 13 * dot.vx) * dt;
      dot.vy += (150 * (Math.sin(angle) * push - dot.dy) - 13 * dot.vy) * dt;
      dot.vr += (150 * (near * 2.6 - dot.dr) - 12 * dot.vr) * dt;
      if (ring && Math.abs(Math.hypot(dot.x - ring.x, dot.y - ring.y) - ring.r) < 22) dot.vr += 520 * dt;
      dot.dx += dot.vx * dt;
      dot.dy += dot.vy * dt;
      dot.dr += dot.vr * dt;
      energy = Math.max(energy, Math.abs(dot.vx), Math.abs(dot.vy), Math.abs(dot.vr), Math.abs(dot.dr));
    }
    draw();
    frame = visible && energy > 0.02 ? requestAnimationFrame(tick) : 0;
  };

  const wake = () => {
    if (frame || !visible || still) return;
    then = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const build = (intro: boolean) => {
    const ratio = Math.min(devicePixelRatio, 2);
    ({ clientWidth: width, clientHeight: height } = canvas);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    dots = [];
    for (let y = GAP / 2; y < height; y += GAP) for (let x = width - GAP / 2; x > 0; x -= GAP) {
      const risk = (x / width) * (1 - y / height);
      const animate = intro && !still;
      dots.push({ x, y, r: 0.7 + 4.2 * risk ** 1.4, dx: 0, dy: 0, dr: animate ? -(0.7 + 4.2 * risk ** 1.4) : 0, vx: 0, vy: 0, vr: 0, wait: animate ? 0.15 + Math.hypot(width - x, y) / 1300 : 0 });
    }
    draw();
  };

  const host = canvas.parentElement!;
  host.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const box = canvas.getBoundingClientRect();
    pointer.x = e.clientX - box.left;
    pointer.y = e.clientY - box.top;
    wake();
  });
  host.addEventListener('pointerdown', (e) => {
    const box = canvas.getBoundingClientRect();
    ring = { x: e.clientX - box.left, y: e.clientY - box.top, r: 0 };
    wake();
  });
  host.addEventListener('pointerleave', () => { pointer.x = pointer.y = -999; wake(); });

  let first = true;
  new ResizeObserver(() => {
    if (canvas.clientWidth === width && canvas.clientHeight === height) return;
    build(first);
    first = false;
    wake();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); }).observe(canvas);
}
