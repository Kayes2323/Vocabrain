'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useTestSessions } from './useTestSessions';

type Track = { n: number; end: number; parts: number[] };
// Exact recording fingerprints. Part cues follow the long inter-part gaps.
// Skip trailing silence and leave the remaining session time for checking.
const tracks: Record<string, Track> = {
  '31ac07748129e4e6f7bc9758f9f03f6477477ce1252860d7fc88bf18c371341f': { n: 1, parts: [465, 909, 1330], end: 1709 },
  'bf30aa2bb237907283dbc9596a4904143cb61732b6d46a3df20b49987c3065cc': { n: 1, parts: [470, 906, 1321], end: 1700 },
  '1cff3f376664b915eccd73c47f7fe75ab49a40e186a142812b349751c770ad7b': { n: 2, parts: [484, 873, 1294], end: 1699 },
  'f29b55010c940e2a526bd3a5aad8a1b69c2a95a7020718ee07b2faa6996747aa': { n: 4, parts: [340, 756, 1188], end: 1648 },
};
type Recording = { file: Blob; hash: string };
export type LocalTrack = Track & { url: string };

async function identify(file: Blob) {
  if (file.size > 40000000) return;
  const bytes = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
  const hash = Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('');
  if (tracks[hash]) return { file, hash };
}

function recording(key: string, value?: Recording): Promise<Recording | undefined> {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open('mino-c19-audio', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('tracks');
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result;
      const tx = db.transaction('tracks', value ? 'readwrite' : 'readonly');
      const store = tx.objectStore('tracks');
      const request = value ? store.put(value, key) : store.get(key);
      tx.oncomplete = () => resolve(value ?? request.result);
      tx.onabort = () => reject(tx.error);
      db.close();
    };
  });
}

export function useCambridgeAudio(testId: string, listening: boolean) {
  const { userId } = useTestSessions();
  const { locale } = useLocale();
  const bn = locale === 'bn';
  const n = listening ? Number(/^cambridge-19-test-([124])$/.exec(testId)?.[1]) : 0;
  const key = userId + ':' + n;
  const [saved, setSaved] = useState<{ key: string; data?: Recording }>();
  const [track, setTrack] = useState<LocalTrack & { key: string }>();
  const [skip, setSkip] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  useEffect(() => {
    if (!n) return;
    let active = true;
    recording(key).catch(() => undefined).then(data => {
      if (active) setSaved({ key, data });
    });
    return () => { active = false; };
  }, [key, n]);
  useEffect(() => {
    if (!saved?.data || saved.key !== key) return;
    const url = URL.createObjectURL(saved.data.file);
    setTrack({ ...tracks[saved.data.hash], key, url });
    return () => URL.revokeObjectURL(url);
  }, [saved, key]);

  async function select(files: File[]) {
    setBusy(true);
    let current: Recording | undefined;
    let persistent = true;
    try {
      for (const file of files) {
        const data = await identify(file);
        if (!data) continue;
        const number = tracks[data.hash].n;
        if (number === n) current = data;
        await recording(userId + ':' + number, data).catch(() => { persistent = false; });
      }
      if (current) setSaved({ key, data: current });
      setMessage(!current ? (bn ? 'এই টেস্টের সঠিক MP3 বেছে নাও।' : 'Choose the matching MP3 for this test.')
        : persistent ? '' : (bn ? 'শুধু এই সেশনে চলবে।' : 'Available for this session only.'));
    } catch {
      setMessage(bn ? 'ফাইল পড়া যায়নি। আবার চেষ্টা করো।' : 'Cannot read file. Try again.');
    } finally { setBusy(false); }
  }

  const audio = n && track?.key === key ? track : undefined;
  const picker = n ? (
    <div className="mx-auto my-4 max-w-lg space-y-3 rounded-xl border bg-card p-4">
      <strong>Cambridge 19 · Test {n} · Listening</strong>
      <p className="text-sm">{audio ? (bn ? 'অডিও প্রস্তুত' : 'Audio ready') :
        (bn ? 'Test 1, 2 ও 4-এর MP3 একসঙ্গে বেছে নাও। অডিও এই ব্রাউজারেই থাকবে।' : 'Select the matching Test 1, 2 and 4 MP3s together. Audio stays in this browser.')}</p>
      <input type="file" multiple accept=".mp3,audio/mpeg" className="max-w-full text-sm" aria-label="Cambridge 19 MP3" disabled={busy || saved?.key !== key}
        onChange={e => { const files = Array.from(e.target.files ?? []); e.target.value = ''; if (files.length) void select(files); }} />
      <p role="status">{busy ? (bn ? 'যাচাই করছি…' : 'Checking…') : message}</p>
      {!audio && saved?.key === key && !saved.data && <button type="button" className="block text-sm underline" disabled={busy} onClick={() => setSkip(key)}>
        {bn ? 'MP3 ছাড়াই প্রশ্ন দেখো' : 'Continue without MP3'}
      </button>}
      {!audio && <a className="underline" href="/ielts/tests">{bn ? 'ফিরে যাও' : 'Back to tests'}</a>}
    </div>
  ) : null;
  return { audio, picker, required: Boolean(n) && skip !== key };
}

export function CambridgePlayer({ track, elapsed, practice, onClock, onPart }: {
  track: LocalTrack; elapsed: number; practice: boolean; onClock: (running: boolean) => void; onPart: (part: number) => void;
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
    <strong>Cambridge 19 · Test {track.n}</strong>
    <audio ref={ref} src={track.url} preload="auto" controls={practice} className="h-9 max-w-full"
      onLoadedMetadata={e => { if (!practice) e.currentTarget.currentTime = Math.min(initial.current, track.end); }}
      onPlaying={() => setState('playing')}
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
