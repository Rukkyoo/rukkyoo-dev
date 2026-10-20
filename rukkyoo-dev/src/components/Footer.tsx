import { useLocation } from 'react-router';
import { projects, site } from '../data/site';
import { Clock } from './Clock';

export function Footer() {
  const { pathname } = useLocation();
  const project = projects.find((p) => pathname === `/work/${p.slug}`);
  const sheet = project ? `${project.tag} ${project.title}` : pathname === '/' ? 'Main line' : 'Dead leg';
  return (
    <footer className="titleblock">
      <dl>
        <div><dt>Drawn by</dt><dd>{site.name}</dd></div>
        <div><dt>Discipline</dt><dd>Frontend & chemical</dd></div>
        <div><dt>Sheet</dt><dd>{sheet}</dd></div>
        <div><dt>Lagos</dt><dd><Clock /></dd></div>
        <div className="titleblock__links">
          <dt>Contact</dt>
          <dd>
            <a href={`mailto:${site.email}`}>Email</a>
            {site.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}
          </dd>
        </div>
      </dl>
      <p className="titleblock__rev">Rev. {new Date().getFullYear()}. Rukkyoo.</p>
    </footer>
  );
}
