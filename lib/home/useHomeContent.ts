'use client';

import { useEffect, useMemo, useState } from 'react';
import { DEFAULT_SLIDES, DEFAULT_UPDATES } from './default-content';
import { PREVIEW_UPDATES, PREVIEW_VIDEOS } from './preview-fixtures';
import type { HomeUpdate, HomeVideo } from './types';

/**
 * The content Home and the Updates pages show. Today it is the content that ships with the app; admin-published content will
 * replace it behind this one hook. `?homePreview=1` adds clearly marked samples, in development builds only.
 */
export function useHomeContent(): { now: number; preview: boolean; slides: typeof DEFAULT_SLIDES; updates: HomeUpdate[]; videos: HomeVideo[] } {
  const [now] = useState(() => Date.now());
  const [preview, setPreview] = useState(false);
  useEffect(() => {
    if (process.env.NODE_ENV === 'production') return;
    // Sticky for the tab, so links inside the app keep the samples; `?homePreview=0` switches it off.
    try {
      const q = new URLSearchParams(window.location.search).get('homePreview');
      if (q === '1') sessionStorage.setItem('mino.homePreview', '1');
      if (q === '0') sessionStorage.removeItem('mino.homePreview');
      setPreview(sessionStorage.getItem('mino.homePreview') === '1');
    } catch {
      setPreview(new URLSearchParams(window.location.search).get('homePreview') === '1');
    }
  }, []);
  return useMemo(
    () => ({
      now,
      preview,
      slides: DEFAULT_SLIDES,
      updates: preview ? [...PREVIEW_UPDATES, ...DEFAULT_UPDATES] : DEFAULT_UPDATES,
      // There are no published videos yet; the shelf stays hidden outside the development preview.
      videos: preview ? PREVIEW_VIDEOS : [],
    }),
    [now, preview],
  );
}
