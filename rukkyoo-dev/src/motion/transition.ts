import { gsap } from 'gsap';
import { ease, setTransition } from '../engine';

let source: HTMLElement | null = null;
let ghost: HTMLElement | null = null;

const panelOf = (c: HTMLElement) => c.querySelector<HTMLElement>('.curtain__panel')!;
const labelOf = (c: HTMLElement) => c.querySelector<HTMLElement>('[data-curtain-label]');

function flipLeave(c: HTMLElement, src: HTMLElement) {
  const r = src.getBoundingClientRect();
  ghost = document.createElement('div');
  ghost.className = 'flip-ghost';
  ghost.append(src.cloneNode(true));
  Object.assign(ghost.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
  c.append(ghost);
  document.documentElement.dataset.flip = '1';
  const panel = panelOf(c);
  gsap.set(panel, { clipPath: 'inset(0% 0 0 0)', backgroundColor: 'var(--c-bg)', autoAlpha: 0 });
  labelOf(c)?.replaceChildren();
  return gsap.timeline()
    .set(c, { autoAlpha: 1 })
    .to(ghost, { scale: 1.025, boxShadow: '0 1.5rem 3rem rgb(5 15 45 / 0.45)', duration: 0.55, ease: ease.soft })
    .to(panel, { autoAlpha: 1, duration: 0.55, ease: ease.soft }, '<');
}

function flipEnter(c: HTMLElement) {
  const g = ghost!;
  const panel = panelOf(c);
  const target = document.querySelector<HTMLElement>('.case__hero-media');
  const done = () => {
    g.remove();
    ghost = null;
    delete document.documentElement.dataset.flip;
    gsap.set(panel, { clearProps: 'all' });
  };
  if (!target) {
    return gsap.timeline().to([g, panel], { autoAlpha: 0, duration: 0.4 }).set(c, { autoAlpha: 0 }).add(done);
  }
  const r = target.getBoundingClientRect();
  return gsap.timeline()
    .to(g, {
      left: r.left, top: r.top, width: r.width, height: r.height,
      scale: 1, boxShadow: '0 0 0 rgb(5 15 45 / 0)',
      borderWidth: 2, padding: 0,
      duration: 0.9, ease: ease.inOut,
    })
    .to(panel, { autoAlpha: 0, duration: 0.45, ease: ease.soft }, '-=0.3')
    .set(c, { autoAlpha: 0 })
    .add(done);
}

function wipeLeave(c: HTMLElement) {
  const label = labelOf(c);
  if (label) label.textContent = document.documentElement.dataset.transitionLabel ?? '';
  return gsap.timeline()
    .set(c, { autoAlpha: 1 })
    .fromTo(panelOf(c), { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.85, ease: ease.inOut })
    .fromTo(label, { yPercent: 110 }, { yPercent: 0, duration: 0.5, ease: ease.out }, '-=0.35');
}

function wipeEnter(c: HTMLElement) {
  return gsap.timeline()
    .to(labelOf(c), { yPercent: -110, duration: 0.35, ease: ease.inOut })
    .to(panelOf(c), { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: ease.inOut }, '<0.1')
    .set(c, { autoAlpha: 0 });
}

export function startTransitions() {
  document.addEventListener('click', (e) => {
    const link = (e.target as HTMLElement).closest('a');
    source = link?.querySelector<HTMLElement>('[data-flip-src]') ?? null;
  }, true);

  setTransition({
    leave: (c) => (source ? flipLeave(c, source) : wipeLeave(c)),
    enter: (c) => (ghost ? flipEnter(c) : wipeEnter(c)),
  });
}
