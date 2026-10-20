import { useSyncExternalStore } from 'react';
import { site } from '../data/site';

const format = () =>
  new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: site.timeZone });

const subscribe = (tick: () => void) => {
  const id = setInterval(tick, 30_000);
  return () => clearInterval(id);
};

export function Clock() {
  const time = useSyncExternalStore(subscribe, format, () => '');
  return <time className="clock">{time || '--:--'}</time>;
}
