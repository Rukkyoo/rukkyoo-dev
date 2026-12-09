import { useParams } from 'react-router';
import { gsap } from 'gsap';
import { Bubble } from '../components/Bubble';
import { Rail } from '../components/Rail';
import { projects } from '../data/site';
import { canIntro, ease } from '../engine';
import { usePage } from '../engine/usePage';
import NotFound from './NotFound';

export default function Work() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  usePage(({ intro }) => {
    const media = document.querySelector('.case__hero-media');
    if (!media || !canIntro() || document.documentElement.dataset.flip) return;
    intro.add(gsap.fromTo(media, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: ease.out }), 0.15);
  });
  if (index === -1) return <NotFound />;
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <div className="flow" data-flow>
    <Rail />
    <article className="case">
      <header className="case__head">
        <div className="case__tagline">
          <span className="case__nozzle" data-rail-start aria-hidden="true" />
          <Bubble tag={p.tag} />
          <span className="tag">{p.tag}, on the main line</span>
        </div>
        <h1 className="case__title" data-split="lines" data-intro>{p.title}</h1>
        <p className="case__summary" data-split="lines" data-intro data-delay="0.15">{p.summary}</p>
      </header>

      <figure className="case__hero">
        <img className="case__hero-media" src={p.shots[0].src} alt={p.shots[0].alt} width="1900" height="930" fetchPriority="high" data-critical />
        <figcaption className="tag">{p.shots[0].caption}</figcaption>
      </figure>

      <div className="case__body">
        <aside className="case__meta" aria-label="Project details">
          <dl>
            <div><dt className="tag">Role</dt><dd>{p.role}</dd></div>
            <div><dt className="tag">Stack</dt><dd><ul>{p.stack.map((s) => <li key={s}>{s}</li>)}</ul></dd></div>
          </dl>
          <p className="case__links">
            <a className="link" href={p.live} target="_blank" rel="noopener noreferrer">Visit the live site<span className="sr-only"> (opens in a new tab)</span></a>
            {p.code ? (
              <a className="link" href={p.code} target="_blank" rel="noopener noreferrer">Read the source<span className="sr-only"> (opens in a new tab)</span></a>
            ) : (
              <span className="tag">Private, company project</span>
            )}
          </p>
        </aside>

        <div className="case__story">
          <section aria-labelledby="ctx" data-node data-tap="Context">
            <h2 id="ctx" className="case__h">Context</h2>
            <p data-split="lines">{p.context}</p>
          </section>
          <section aria-labelledby="idea" data-node data-tap="Idea">
            <h2 id="idea" className="case__h">The idea</h2>
            <p data-split="lines">{p.idea}</p>
          </section>
          <section aria-labelledby="craft" className="case__craft" data-node data-tap="Build">
            <h2 id="craft" className="case__h">In the build</h2>
            {p.shots.slice(1).map((s) => (
              <figure key={s.src} className="case__shot">
                <span className="case__shot-frame" data-reveal="clip">
                  <img src={s.src} alt={s.alt} width="1900" height="930" loading="lazy" decoding="async" />
                </span>
                <figcaption>{s.caption}</figcaption>
              </figure>
            ))}
          </section>
          <section aria-labelledby="out" data-node data-tap="Shipped">
            <h2 id="out" className="case__h">What shipped</h2>
            <p data-split="lines">{p.outcome}</p>
          </section>
        </div>
      </div>

      <nav className="case__next" aria-label="Next project" data-node>
        <span className="case__arrive" data-rail-end aria-hidden="true" />
        <span className="tag">Next on the line</span>
        <a className="next" href={`/work/${next.slug}`} data-transition-label={`${next.tag} ${next.title}`}>
          <span className="next__fill" aria-hidden="true" />
          <Bubble tag={next.tag} />
          <span className="next__title">{next.title}</span>
        </a>
      </nav>
    </article>
    </div>
  );
}
