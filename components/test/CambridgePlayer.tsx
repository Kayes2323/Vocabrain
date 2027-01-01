'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from '@/components/providers/LocaleProvider';

import { type CambridgeTrack } from '@/lib/ielts/cambridge-recordings';
export { recordings, type CambridgeTrack } from '@/lib/ielts/cambridge-recordings';

export function CambridgePlayer({ track, elapsed, practice, onClock, onPart }: {
  track: CambridgeTrack; elapsed: number; practice: boolean; onClock: (running: boolean) => void; onPart: (part: number) => void;
}) {
  const bn = useLocale().locale === 'bn';
  const ref = useRef<HTMLAudioElement>(null);
  const initial = useRef(practice ? 0 : elapsed);
  const part = useRef(track.parts.filter(t => initial.current >= t).length);
  const [state, setState] = useState<'ready' | 'playing' | 'review' | 'error'>(initial.current >= track.end ? 'review' : 'ready');
  useEffect(() => {
    onClock(practice || state === 'playing' || state === 'review');
  }, [state, practice, onClock]);
  useEffect(() => {
    const pause = () => { if (document.hidden) ref.current?.pause(); };
    document.addEventListener('visibilitychange', pause);
    return () => document.removeEventListener('visibilitychange', pause);
  }, []);
  return <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b bg-muted/40 px-4 py-2 text-sm">
    <strong>Cambridge {track.edition} · Test {track.n}</strong>
    <audio ref={ref} src={track.url} preload="auto" aria-label={`Cambridge ${track.edition} Listening`} controls={practice} className="h-9 max-w-full"
      onLoadedMetadata={e => { if (!practice) e.currentTarget.currentTime = Math.min(initial.current, track.end); }}
      onPlaying={e => { if (document.hidden) e.currentTarget.pause(); else setState('playing'); }}
      onWaiting={e => { if (e.currentTarget.currentTime < track.end) setState('ready'); }}
      onError={() => setState('error')}
      onPause={e => { if (e.currentTarget.currentTime < track.end) setState('ready'); }}
      onEnded={() => setState('review')}
      onTimeUpdate={e => {
        const el = e.currentTarget;
        if (!practice && el.currentTime >= track.end) { el.pause(); setState('review'); return; }
        const next = track.parts.filter(t => el.currentTime >= t).length;
        if (next !== part.current) { part.current = next; onPart(next); }
      }} />
    {state === 'error' ? <span role="alert">{bn ? 'অডিও চালানো যায়নি। পেজ রিলোড করো।' : 'Audio failed. Reload to retry.'}</span>
      : !practice && (state === 'ready' ?
        <button className="rounded-lg bg-primary px-4 py-2 text-primary-foreground" onClick={() => void ref.current?.play().catch(() => setState('error'))}>
          {bn ? 'অডিও চালাও' : 'Play audio'}</button>
        : state === 'review' ? (bn ? 'উত্তর যাচাই করো' : 'Check your answers') : (bn ? 'অডিও চলছে' : 'Listening…'))}
  </div>;
}
