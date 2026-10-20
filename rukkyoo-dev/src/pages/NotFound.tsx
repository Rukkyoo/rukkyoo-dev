import { notFound } from '../data/site';

export default function NotFound() {
  return (
    <section className="lost" aria-labelledby="lost-title">
      <svg className="lost__pipe" viewBox="0 0 640 120" aria-hidden="true">
        <path d="M0 60 H520" />
        <rect x="520" y="22" width="22" height="76" />
        <circle cx="531" cy="34" r="3" />
        <circle cx="531" cy="86" r="3" />
      </svg>
      <span className="tag">Error 404</span>
      <h1 id="lost-title" className="display">{notFound.title}</h1>
      <p className="lost__line">{notFound.line}</p>
      <a className="btn" href="/">
        <span className="btn__fill" aria-hidden="true" />
        <span className="btn__label">{notFound.back}</span>
      </a>
    </section>
  );
}
