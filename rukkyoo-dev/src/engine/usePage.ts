import { useEffect } from 'react';
import { onPage, type PageFn } from './index';

export function usePage(fn: PageFn) {
  useEffect(() => onPage(fn), []); // eslint-disable-line react-hooks/exhaustive-deps
}
