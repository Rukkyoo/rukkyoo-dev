import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { cv } from '../data/site';
import { startScroll, stopScroll } from '../engine';

const links = [
  { label: 'Work', href: '/#work' },
  { label: 'Notes', href: '/#notes' },
  { label: 'Reports', href: '/#reports' },
  { label: 'Contact', href: '/#contact' },
];

function NavLabel({ text }: { text: string }) {
  return (
    <span className="nav-link__box">
      <span className="nav-link__text">{text}</span>
      <span className="nav-link__ghost" aria-hidden="true">{text}</span>
    </span>
  );
}

export function Header() {
  const { pathname } = useLocation();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [closing, setClosing] = useState(false);
  const openMenu = () => { setClosing(false); setOpenOn(pathname); };
  const closeMenu = () => { if (open) setClosing(true); };
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  const onCase = pathname.startsWith('/work/');

  useEffect(() => {
    if (!open) return;
    stopScroll();
    const first = menu.current?.querySelector<HTMLElement>('a, button');
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setClosing(true); button.current?.focus(); return; }
      if (e.key !== 'Tab' || !menu.current) return;
      const items = [...menu.current.querySelectorAll<HTMLElement>('a, button')];
      const [a, z] = [items[0], items[items.length - 1]];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); startScroll(); };
  }, [open]);

  return (
    <>
      <header className="frame">
        <a className="frame__name" href="/" aria-label="rukkyoo, Michael Omonedo, home">
          <img src="/art.png" alt="" width="28" height="26" />
          <span>rukkyoo</span>
        </a>
        <nav className="frame__nav" aria-label="Main">
          <ul>
            {links.map((l) => (
              <li key={l.label}>
                <a className="nav-link" href={l.href} aria-current={onCase && l.label === 'Work' ? 'page' : undefined}>
                  <NavLabel text={l.label} />
                </a>
              </li>
            ))}
            {cv && (
              <li>
                <a className="nav-link" href={cv} download aria-label="Download CV (PDF)"><NavLabel text="CV" /></a>
              </li>
            )}
          </ul>
        </nav>
        <button
          ref={button}
          className="frame__menu"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => (open ? closeMenu() : openMenu())}
        >
          {open && !closing ? 'Close' : 'Menu'}
        </button>
      </header>
      <nav
        id="menu"
        ref={menu}
        className={`menu ${closing ? 'is-closing' : ''}`}
        aria-label="Menu"
        hidden={!open}
        onAnimationEnd={(e) => {
          if (closing && e.target === e.currentTarget) { setOpenOn(null); setClosing(false); }
        }}
      >
        <ul>
          {links.map((l, i) => (
            <li key={l.label} style={{ '--i': i } as React.CSSProperties}>
              <a href={l.href} onClick={() => { startScroll(); closeMenu(); }}>{l.label}</a>
            </li>
          ))}
          {cv && (
            <li style={{ '--i': links.length } as React.CSSProperties}>
              <a href={cv} download aria-label="Download CV (PDF)" onClick={() => { startScroll(); closeMenu(); }}>CV</a>
            </li>
          )}
        </ul>
        <button className="menu__close" onClick={() => { closeMenu(); button.current?.focus(); }}>
          Close menu
        </button>
      </nav>
    </>
  );
}
