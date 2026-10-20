import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { hero } from '../data/site';

const autoplayQuery = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
const subscribeAutoplay = (change: () => void) => {
  const mq = matchMedia(autoplayQuery);
  mq.addEventListener('change', change);
  return () => mq.removeEventListener('change', change);
};

export function SightGlass() {
  const video = useRef<HTMLVideoElement>(null);
  const autoplay = useSyncExternalStore(subscribeAutoplay, () => matchMedia(autoplayQuery).matches, () => false);
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? autoplay;

  useEffect(() => {
    const v = video.current;
    if (!v || !playing) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); });
    io.observe(v);
    return () => { io.disconnect(); v.pause(); };
  }, [playing]);

  const toggle = () => setChoice(!playing);

  return (
    <figure className="glass" data-reveal="fade" data-intro data-delay="0.35">
      <div className="glass__window">
        <video
          ref={video}
          src="/star-wars-obi-wan.mp4"
          poster="/obi-wan-poster.webp"
          width="640"
          height="358"
          muted
          loop
          playsInline
          preload="none"
          aria-label="Obi-Wan Kenobi saying Hello there, from Star Wars"
        />
        <span className="glass__ring" aria-hidden="true" />
      </div>
      <figcaption>
        <span className="tag">{hero.glass}</span>
        <span className="glass__line">{hero.glassLine}</span>
        <button className="glass__toggle" type="button" onClick={toggle}>
          {playing ? 'Pause clip' : 'Play clip'}
        </button>
      </figcaption>
    </figure>
  );
}
