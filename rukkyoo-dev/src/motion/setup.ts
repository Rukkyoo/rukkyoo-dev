import { gsap } from 'gsap';
import { ease, onScroll, setLoaderExit, setLoaderFormat, setLoaderProgress } from '../engine';
import { startFlow } from './flow';
import { startTransitions } from './transition';

export function setupMotion() {
  setLoaderFormat((p) => `${String(Math.round(p)).padStart(3, '0')}%`);
  setLoaderProgress((p, root) => {
    const level = root.querySelector<HTMLElement>('[data-loader-level]');
    if (level) level.style.clipPath = `inset(${100 - p}% 0 0 0)`;
  });
  setLoaderExit((root) => gsap.timeline()
    .to(root.querySelectorAll('[data-loader-out]'), { yPercent: -110, duration: 0.35, ease: ease.inOut, stagger: 0.04 })
    .to(root.querySelector('.loader__ground'), { autoAlpha: 0, duration: 0.01 }, '<0.15')
    .to(root.querySelector('[data-loader-level]'), { clipPath: 'inset(100% 0 0 0)', duration: 0.6, ease: ease.inOut }, '<'));

  startTransitions();

  let last = 0;
  onScroll(({ y }) => {
    if (Math.abs(y - last) < 4) return;
    const h = document.documentElement.classList;
    h.toggle('frame-away', y > 160 && y > last);
    h.toggle('frame-solid', y > 40);
    last = y;
  });

  startFlow();
}
