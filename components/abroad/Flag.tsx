'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

/**
 * Windows desktop browsers have no flag emoji: they draw the two letters ("CA") instead, which looks like a bug.
 * Detect that once (draw a flag on a canvas and check it is coloured) and, when flags are not supported, show a clean
 * country-code chip instead. Phones and Macs keep the emoji.
 */
let supported: boolean | null = null;

function flagsSupported(): boolean {
  if (supported !== null) return supported;
  try {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 16;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return (supported = true);
    ctx.textBaseline = 'top';
    ctx.font = '14px sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji"';
    ctx.fillText('\u{1F1E8}\u{1F1E6}', 0, 0); // Canada
    const data = ctx.getImageData(0, 0, 16, 16).data;
    // A real flag has red/white pixels; letter glyphs are drawn in one grey/black ink.
    let coloured = false;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] > 0 && (Math.abs(data[i] - data[i + 1]) > 40 || Math.abs(data[i + 1] - data[i + 2]) > 40)) {
        coloured = true;
        break;
      }
    }
    supported = coloured;
  } catch {
    supported = true; // unknown: keep the emoji
  }
  return supported;
}

export function Flag({ country, className }: { country: { code: string; flag: string }; className?: string }) {
  // Server and first client render both show the emoji; the check runs after mount (no hydration mismatch).
  const [ok, setOk] = useState(true);
  useEffect(() => setOk(flagsSupported()), []);
  if (ok) {
    return (
      <span aria-hidden className={className}>
        {country.flag}
      </span>
    );
  }
  return (
    <span aria-hidden className={cn('inline-flex items-center rounded bg-muted px-1 align-middle text-[0.62em] leading-[1.6] font-semibold tracking-wide text-muted-foreground', className)}>
      {country.code}
    </span>
  );
}
