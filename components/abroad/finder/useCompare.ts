'use client';

import { useCallback, useEffect, useState } from 'react';
import { MAX_COMPARE } from '@/lib/abroad/compare';

const KEY = 'mino:abroad:programme-compare';

/** Programmes picked for comparison. Kept in this browser tab only; it is a convenience, never saved to the profile. */
export function useProgrammeCompare() {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => {
    try {
      const raw = JSON.parse(sessionStorage.getItem(KEY) ?? '[]');
      if (Array.isArray(raw)) setIds(raw.filter((x): x is string => typeof x === 'string').slice(0, MAX_COMPARE));
    } catch {
      /* storage blocked: start empty */
    }
  }, []);
  const write = useCallback((next: string[]) => {
    setIds(next);
    try {
      sessionStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }, []);
  const toggle = useCallback((id: string) => write(ids.includes(id) ? ids.filter((x) => x !== id) : ids.length >= MAX_COMPARE ? ids : [...ids, id]), [ids, write]);
  return { ids, toggle, set: write, full: ids.length >= MAX_COMPARE, max: MAX_COMPARE };
}
