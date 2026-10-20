import { useState } from 'react';
import { gsap } from 'gsap';
import { FaGithub, FaInstagram, FaLinkedin, FaMedium, FaXTwitter } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';
import { Bubble } from '../components/Bubble';
import { ContactForm } from '../components/ContactForm';
import { FmCard } from '../components/FmCard';
import { Rail } from '../components/Rail';
import { SightGlass } from '../components/SightGlass';
import type { IconType } from 'react-icons';
import { byproducts, experience, hero, notes, outlet, projects, reports, site, type SocialLabel } from '../data/site';
import { canIntro, ease } from '../engine';
import { usePage } from '../engine/usePage';

const socialIcons: Record<SocialLabel, IconType> = { GitHub: FaGithub, LinkedIn: FaLinkedin, X: FaXTwitter, Instagram: FaInstagram, Medium: FaMedium };

function Hero() {
  usePage(({ intro }) => {
    if (!canIntro()) return;
    intro.add(gsap.fromTo('.feed__line', { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: ease.inOut }), 0);
    intro.add(gsap.fromTo('.hero__vessel', { clipPath: 'inset(-4rem 100% -4rem -100vw)' }, { clipPath: 'inset(-4rem 0% -4rem -100vw)', duration: 1.1, ease: ease.inOut, clearProps: 'clipPath' }), 0.25);
    intro.add(gsap.fromTo('.hero__name span', { fontStretch: '62%', autoAlpha: 0 }, { fontStretch: '118%', autoAlpha: 1, duration: 1.3, ease: ease.out, stagger: 0.08 }), 0.45);
  });

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__vessel">
        <div className="hero__feed" aria-hidden="true">
          <span className="feed__line"><span className="feed__dash" data-dash-x /></span>
          <span className="tag feed__tag">{hero.feed}</span>
        </div>
        <Bubble tag="V-100" className="hero__bubble" />
        <h1 id="hero-title" className="hero__name">
          <span>Trust the</span>
          <span>'Process'</span>
        </h1>
        <span className="hero__rail-start" data-rail-start />
      </div>
      <SightGlass />
      <div className="hero__meta">
        <p className="hero__line" data-split="lines" data-intro data-delay="0.6">{hero.line}</p>
        <p className="hero__hint tag" data-reveal="fade" data-intro data-delay="1">Follow the stream down</p>
      </div>
    </section>
  );
}

type Project = (typeof projects)[number];

function Vessel({ p, eager = false }: { p: Project; eager?: boolean }) {
  return (
    <a className="vessel" href={`/work/${p.slug}`} data-transition-label={`${p.tag} ${p.title}`}>
      <span className="vessel__frame">
        <img src={p.shots[0].src} alt={p.shots[0].alt} width="1900" height="930" loading={eager ? 'eager' : 'lazy'} decoding="async" data-flip-src />
        <span className="vessel__level" aria-hidden="true" />
      </span>
      <Bubble tag={p.tag} className="vessel__bubble" />
      <span className="vessel__text">
        <span className="tag vessel__role">{p.role}</span>
        <h3 className="vessel__title">{p.title}</h3>
        <span className="vessel__summary">{p.summary}</span>
        <span className="vessel__open">Open the case study</span>
      </span>
    </a>
  );
}

const Inlet = ({ className = '' }: { className?: string }) => (
  <span className={`inlet ${className}`} aria-hidden="true"><span className="inlet__dash" data-dash-x /></span>
);

function Work() {
  const lead = projects[0];
  const last = projects[projects.length - 1];
  const middle = projects.slice(1, -1);
  const pairs = Array.from({ length: Math.ceil(middle.length / 2) }, (_, i) => middle.slice(i * 2, i * 2 + 2));
  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <header className="section-head">
        <span className="tag">Main process</span>
        <h2 id="work-title" className="display" data-split="lines">Work</h2>
        <p className="section-head__intro">Four vessels on the line. Each took an idea in and shipped something people use.</p>
      </header>
      <ul className="vessels">
        <li className="row row--full vessel-unit" data-node>
          <Inlet />
          <Vessel p={lead} eager />
        </li>
        {pairs.map((pair) => (
          <li key={pair[0].slug} className="row row--pair">
            <span className="manifold" aria-hidden="true"><span className="inlet__dash" data-dash-x /></span>
            <ul className="pair">
              {pair.map((p) => (
                <li key={p.slug} className="pair__unit vessel-unit" data-node>
                  <span className="drop" aria-hidden="true" />
                  <Inlet className="inlet--stacked" />
                  <Vessel p={p} />
                </li>
              ))}
            </ul>
          </li>
        ))}
        <li className="row row--offset vessel-unit" data-node>
          <Inlet />
          <Vessel p={last} />
        </li>
      </ul>
    </section>
  );
}

function Notes() {
  return (
    <section id="notes" className="notes" aria-labelledby="notes-title" data-node>
      <figure className="notes__figure">
        <svg className="pfd" viewBox="0 0 332 400" role="img" aria-labelledby="pfd-title">
          <title id="pfd-title">{`${notes.figure.in}, through ${notes.figure.unit}, to ${notes.figure.out}`}</title>
          <path className="pfd__stream" pathLength="1" d="M0 72 H96 M224 300 V352 H320" />
          <path className="pfd__arrow" d="M88 66 L100 72 L88 78 Z M314 346 L326 352 L314 358 Z" />
          <rect className="pfd__vessel" x="100" y="40" width="148" height="260" rx="28" />
          <path className="pfd__level" d="M100 220 H248" />
          <circle className="pfd__bubble pfd__bubble--fill" cx="248" cy="70" r="24" />
          <line className="pfd__bubble" x1="224" y1="70" x2="272" y2="70" />
          <text className="pfd__tag" x="248" y="64" textAnchor="middle">R</text>
          <text className="pfd__tag" x="248" y="85" textAnchor="middle">01</text>
          <text className="pfd__label" x="0" y="56">{notes.figure.in}</text>
          <text className="pfd__unit" x="174" y="180" textAnchor="middle">{notes.figure.unit}</text>
          <text className="pfd__label" x="320" y="384" textAnchor="end">{notes.figure.out}</text>
        </svg>
        <figcaption className="tag">{notes.figureCaption}</figcaption>
      </figure>
      <div className="notes__body">
        <span className="tag">Process notes</span>
        <h2 id="notes-title" className="display display--l" data-split="lines">How I got here</h2>
        {notes.paragraphs.map((t) => <p key={t} className="notes__para" data-split="lines">{t}</p>)}
        <dl className="spec">
          {notes.spec.map((s) => (
            <div key={s.k}><dt className="tag">{s.k}</dt><dd>{s.v}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function RunLog() {
  if (!experience.items.length && !experience.freelance.length) return null;
  return (
    <section id="experience" className="runlog" aria-labelledby="runlog-title">
      <header className="section-head">
        <span className="tag">Operating history</span>
        <h2 id="runlog-title" className="display display--l" data-split="lines">{experience.heading}</h2>
        <p className="section-head__intro">{experience.intro}</p>
      </header>
      <ol className="log">
        {experience.items.map((r, i) => (
          <li key={`${r.org}-${r.period}`} className="log__run" data-node data-tap={`Run ${i + 1}`}>
            <h3 className="log__org">
              {r.href ? <a className="link" href={r.href} target="_blank" rel="noopener noreferrer">{r.org}<span className="sr-only"> (opens in a new tab)</span></a> : r.org}
            </h3>
            <p className="log__role">{r.role}</p>
            <p className="log__period tag">{r.period}</p>
          </li>
        ))}
      </ol>
      {experience.freelance.length > 0 && (
        <div className="freelance" data-node data-tap="Freelance">
          <h3 className="freelance__title">Freelance</h3>
          <ul className="freelance__list">
            {experience.freelance.map((site) => (
              <li key={site.href}>
                <a className="freelance__card" href={site.href} target="_blank" rel="noopener noreferrer">
                  <span className="freelance__shot"><img src={site.shot} alt={site.alt} width="960" height="600" loading="lazy" decoding="async" /></span>
                  <span className="freelance__name">{site.name}<span className="sr-only"> (opens in a new tab)</span></span>
                  <span className="freelance__what">{site.what}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

function ByProducts() {
  return (
    <section className="byproducts" aria-labelledby="by-title">
      <div className="byproducts__head">
        <header className="section-head">
          <span className="tag">Side streams</span>
          <h2 id="by-title" className="display display--l" data-split="lines">{byproducts.heading}</h2>
          <p className="section-head__intro">{byproducts.intro}</p>
        </header>
        <img className="byproducts__poster" src={byproducts.poster.src} alt={byproducts.poster.alt} width="1200" height="900" loading="lazy" decoding="async" />
      </div>
      <ul className="branches">
        {byproducts.items.map((b) => (
          <li key={b.tag} className={`branch ${b.media || b.fmCard ? 'has-media' : ''}`} data-node>
            <span className="branch__line" aria-hidden="true" />
            <span className="branch__drain" aria-hidden="true" />
            <div className="branch__body">
              <span className="tag">{b.tag}</span>
              <h3 className="branch__title">{b.title}</h3>
              <p>{b.text}</p>
            </div>
            {b.fmCard && <div className="branch__media branch__media--card"><FmCard /></div>}
            {b.media && (
              <img
                className={`branch__media ${b.media.pixel ? 'is-pixel' : ''}`}
                src={b.media.src}
                alt={b.media.alt}
                loading="lazy"
                decoding="async"
                width={b.media.pixel ? 564 : 480}
                height={b.media.pixel ? 516 : 270}
              />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Reports() {
  return (
    <section id="reports" className="reports" aria-labelledby="reports-title">
      <header className="section-head">
        <span className="tag">Lab</span>
        <h2 id="reports-title" className="display display--l" data-split="lines">{reports.heading}</h2>
        <p className="section-head__intro">{reports.intro}</p>
      </header>
      <ul className="index" data-index>
        {reports.items.map((r) => (
          <li key={r.href}>
            <a href={r.href} target="_blank" rel="noopener noreferrer">
              <span className="index__kind tag">{r.kind}</span>
              <span className="index__title">{r.title}</span>
              <span className="index__where">Medium<span className="sr-only"> (opens in a new tab)</span></span>
              {r.cover && <img className="index__thumb" src={r.cover} alt="" loading="lazy" decoding="async" width="320" height="200" />}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Outlet() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <section id="contact" className="outlet" aria-labelledby="contact-title" data-node>
      <span className="outlet__arrive" data-rail-end aria-hidden="true" />
      <div className="outlet__head">
        <span className="tag">Outlet</span>
        <h2 id="contact-title" className="display outlet__title" data-split="lines">{outlet.heading}</h2>
        <p className="outlet__line">{outlet.line}</p>
        <div className="outlet__actions">
          <a className="btn" href={`mailto:${site.email}`}>
            <span className="btn__fill" aria-hidden="true" />
            <span className="btn__label">Email me</span>
          </a>
          <button className="copy" type="button" onClick={copy}>
            <span aria-live="polite">{copied ? 'Copied' : 'Copy address'}</span>
          </button>
        </div>
        <ul className="socials" aria-label="Elsewhere">
          {site.socials.map((s) => {
            const Icon = socialIcons[s.label];
            return (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`}>
                  <Icon aria-hidden="true" />
                </a>
              </li>
            );
          })}
          <li>
            <a href={`mailto:${site.email}`} aria-label="Email"><MdEmail aria-hidden="true" /></a>
          </li>
        </ul>
      </div>
      <ContactForm />
    </section>
  );
}

export default function Home() {
  return (
    <div className="flow" data-flow>
      <Rail />
      <Hero />
      <Work />
      <Notes />
      <RunLog />
      <ByProducts />
      <Reports />
      <Outlet />
    </div>
  );
}
