import { gsap } from 'gsap';
import { ease, prefersReducedMotion } from './env';

let format = (p: number) => String(Math.round(p)).padStart(3, '0');
export const setLoaderFormat = (fn: (p: number) => string) => { format = fn; };
let exit: ((root: HTMLElement) => gsap.core.Timeline) | null = null;
export const setLoaderExit = (fn: (root: HTMLElement) => gsap.core.Timeline) => { exit = fn; };
let progressHook: ((p: number, root: HTMLElement) => void) | null = null;
export const setLoaderProgress = (fn: (p: number, root: HTMLElement) => void) => { progressHook = fn; };

const minSeconds = 0.6;
const maxSeconds = 2.6;
const lateBootMs = 1000;

function criticalAssets(): Promise<unknown>[] {
  const imgs = [...document.querySelectorAll<HTMLImageElement>('img[data-critical], [data-intro] img')];
  return [document.fonts.ready, ...imgs.map((i) => (i.complete ? Promise.resolve() : i.decode().catch(() => {})))];
}

export async function runLoader(): Promise<void> {
  const root = document.getElementById('loader');
  if (!root) return;
  if (document.documentElement.classList.contains('no-loader')) return finish(root);
  if (document.documentElement.classList.contains('lite') || performance.now() > lateBootMs) {
    await wait(Math.max(0, 2.7 - performance.now() / 1000));
    return finish(root);
  }
  root.style.animation = 'none';
  if (prefersReducedMotion()) {
    await Promise.race([document.fonts.ready, wait(0.4)]);
    await gsap.to(root, { autoAlpha: 0, duration: 0.3 });
    return finish(root);
  }
  const count = root.querySelector<HTMLElement>('[data-loader-count]');
  const tasks = criticalAssets();
  let done = 0;
  const shown = { v: 0 };
  const target = { v: 0 };
  tasks.forEach((t) => t.then(() => { done++; target.v = (done / tasks.length) * 100; }));
  const start = performance.now();

  await new Promise<void>((resolve) => {
    const tick = () => {
      const elapsed = (performance.now() - start) / 1000;
      const timeCap = Math.min(100, (elapsed / minSeconds) * 100);
      const goal = elapsed > maxSeconds ? 100 : Math.min(target.v, timeCap);
      shown.v += (goal - shown.v) * 0.12;
      if (goal === 100 && shown.v > 99.5) shown.v = 100;
      if (count) count.textContent = format(shown.v);
      progressHook?.(shown.v, root);
      if (shown.v === 100) { gsap.ticker.remove(tick); resolve(); }
    };
    gsap.ticker.add(tick);
  });

  if (exit) { await exit(root); return finish(root); }
  await gsap.timeline()
    .to(root.querySelectorAll('[data-loader-out]'), { yPercent: -110, duration: 0.7, ease: ease.inOut, stagger: 0.05 })
    .to(root, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1, ease: ease.inOut }, '-=0.35');
  finish(root);
}

function finish(root: HTMLElement) {
  root.hidden = true;
  document.documentElement.classList.add('is-loaded');
  try { sessionStorage.setItem('primed', '1'); } catch { return; }
}

const wait = (s: number) => new Promise((r) => setTimeout(r, s * 1000));
