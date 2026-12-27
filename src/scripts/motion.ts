import { years } from '../years';

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Keeps the number right when the site was last built before February.
document.querySelectorAll('[data-years]').forEach((el) => { el.textContent = String(years()); });

function play(art: Element) {
  art.setAttribute('data-done', '');
  if (still || art.classList.contains('play')) return;
  art.classList.add('play');
  Promise.allSettled(art.getAnimations({ subtree: true }).map((animation) => animation.finished)).then(() => art.classList.remove('play'));
}

function count(el: HTMLElement) {
  const goal = Number(el.textContent);
  if (still) return;
  let x = 0;
  let v = 0;
  let then = 0;
  el.textContent = '0';
  const tick = (now: number) => {
    const dt = Math.min(0.032, (now - (then || now)) / 1000);
    then = now;
    v += (26 * (1 - x) - 9 * v) * dt;
    x += v * dt;
    const done = Math.abs(1 - x) < 0.002 && Math.abs(v) < 0.01;
    el.textContent = String(Math.round(done ? goal : goal * x));
    if (!done) requestAnimationFrame(tick);
  };
  setTimeout(() => requestAnimationFrame(tick), 650);
}

document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) =>
  [...group.children].forEach((child, i) => (child as HTMLElement).style.setProperty('--i', String(i))));

const seen = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) if (isIntersecting) {
    seen.unobserve(target);
    if (target.matches('[data-count]')) count(target as HTMLElement);
    else if (target.matches('[data-art]')) setTimeout(() => play(target), 180);
    else target.setAttribute('data-in', '');
  }
}, { rootMargin: '0px 0px -8%' });
document.querySelectorAll('[data-reveal], [data-stagger], [data-photo], [data-count], [data-art]').forEach((el) => seen.observe(el));

document.querySelectorAll('[data-art-host]').forEach((host) =>
  host.addEventListener('pointerenter', () => { const art = host.querySelector('[data-art]'); if (art) play(art); }));
