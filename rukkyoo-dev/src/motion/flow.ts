import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, onScroll, prefersReducedMotion, scrollState } from '../engine';

const frontRatio = 0.62;
const dashPeriod = 48;

type Node = { el: HTMLElement; y: number; filled: boolean; tap?: HTMLElement };

export function startFlow() {
  onPage(() => {
    const flow = document.querySelector<HTMLElement>('[data-flow]');
    if (!flow) return;
    const rail = flow.querySelector<HTMLElement>('[data-rail]')!;
    const fill = flow.querySelector<HTMLElement>('[data-rail-fill]')!;
    const dash = flow.querySelectorAll<HTMLElement>('[data-dash]');
    const dashX = flow.querySelectorAll<HTMLElement>('[data-dash-x]');
    const front = flow.querySelector<HTMLElement>('[data-rail-front]')!;
    const frontTag = flow.querySelector<HTMLElement>('[data-front-tag]')!;
    const start = flow.querySelector<HTMLElement>('[data-rail-start]')!;
    const end = flow.querySelector<HTMLElement>('[data-rail-end]')!;
    const reduced = prefersReducedMotion();

    let top = 0;
    let height = 0;
    let flowTop = 0;
    let nodes: Node[] = [];

    const measure = () => {
      const f = flow.getBoundingClientRect();
      flowTop = f.top + scrollY;
      top = start.getBoundingClientRect().top - f.top;
      height = Math.max(0, end.getBoundingClientRect().top - f.top - top);
      rail.style.setProperty('--rail-top', `${top}px`);
      rail.style.setProperty('--rail-h', `${height}px`);
      rail.querySelectorAll('.rail__tap').forEach((t) => t.remove());
      nodes = [...flow.querySelectorAll<HTMLElement>('[data-node]')].map((el) => {
        const elTop = el.getBoundingClientRect().top - f.top - top;
        const n: Node = { el, y: elTop + el.offsetHeight * 0.25, filled: el.classList.contains('is-filled') };
        if (el.dataset.tap) {
          const tap = document.createElement('span');
          tap.className = 'rail__tap';
          tap.dataset.label = el.dataset.tap;
          tap.style.top = `${elTop + 10}px`;
          tap.classList.toggle('is-filled', n.filled);
          rail.append(tap);
          n.tap = tap;
          n.y = elTop + 10;
        }
        return n;
      });
      apply(scrollState().y);
    };

    const apply = (y: number) => {
      const level = reduced ? height : gsap.utils.clamp(0, height, y + innerHeight * frontRatio - flowTop - top);
      fill.style.clipPath = `inset(0 0 ${height - level}px 0)`;
      front.style.transform = `translate3d(0, ${level}px, 0)`;
      let passed = 0;
      for (const n of nodes) {
        if (level >= n.y) {
          passed++;
          if (!n.filled) { n.filled = true; n.el.classList.add('is-filled'); n.tap?.classList.add('is-filled'); }
        }
      }
      const label = `S-${String(passed + 1).padStart(2, '0')}`;
      if (frontTag.textContent !== label) frontTag.textContent = label;
      flow.classList.toggle('is-flowing', level > 0 && level < height);
    };

    measure();
    const offScroll = onScroll(({ y }) => apply(y));
    ScrollTrigger.addEventListener('refresh', measure);
    const ro = new ResizeObserver(() => ScrollTrigger.refresh());
    ro.observe(flow);
    document.fonts.ready.then(() => ScrollTrigger.refresh());

    let offset = 0;
    let speed = 22;
    const tick = (_t: number, dt: number) => {
      const target = 22 + Math.min(Math.abs(scrollState().velocity) * 6, 260);
      speed += (target - speed) * 0.08;
      offset = (offset + (speed * dt) / 1000) % dashPeriod;
      dash.forEach((d) => { d.style.transform = `translate3d(0, ${offset - dashPeriod}px, 0)`; });
      dashX.forEach((d) => { d.style.transform = `translate3d(${offset - dashPeriod}px, 0, 0)`; });
    };
    let idleOn = false;
    const idle = (on: boolean) => {
      if (reduced || on === idleOn) return;
      idleOn = on;
      if (on) gsap.ticker.add(tick); else gsap.ticker.remove(tick);
    };
    const st = ScrollTrigger.create({ trigger: flow, start: 'top bottom', end: 'bottom top', onToggle: (s) => idle(s.isActive) });
    idle(true);

    return () => {
      offScroll();
      ScrollTrigger.removeEventListener('refresh', measure);
      ro.disconnect();
      st.kill();
      gsap.ticker.remove(tick);
    };
  });
}
