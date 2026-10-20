import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { boot, cleanup, enter, leave, scrollToTarget } from './index';

type Pending = { transition: boolean; hash: string } | null;

export function EngineBridge({ setup }: { setup: () => void }) {
  const navigate = useNavigate();
  const location = useLocation();
  const pending = useRef<Pending>(null);
  const busy = useRef(false);
  const first = useRef(true);

  useEffect(() => {
    boot(setup).then(() => {
      if (location.hash) scrollToTarget(location.hash);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onClick = async (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest('a');
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname.startsWith('/api')) return;
      e.preventDefault();
      if (url.pathname === window.location.pathname) {
        if (url.hash) {
          const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
          scrollToTarget(target ?? url.hash);
          if (target?.hasAttribute('tabindex')) target.focus({ preventScroll: true });
          history.replaceState(history.state, '', url.hash);
        }
        return;
      }
      if (busy.current) return;
      busy.current = true;
      document.documentElement.dataset.transitionLabel =
        a.dataset.transitionLabel ?? (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 40);
      await leave();
      cleanup();
      pending.current = { transition: true, hash: url.hash };
      navigate(url.pathname + url.search + url.hash);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate]);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const p = pending.current;
    pending.current = null;
    enter({ transition: p?.transition ?? false, scrollTop: p !== null }).then(() => {
      busy.current = false;
      if (p?.hash) scrollToTarget(p.hash);
    });
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [location.pathname]);

  return null;
}

