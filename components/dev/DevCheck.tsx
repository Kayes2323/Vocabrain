'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, ChevronDown, ClipboardCopy, Loader2, Play, TriangleAlert, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Callout, PageHeader, Panel, ScreenSkeleton, StatusChip, type Tone } from '@/components/ds';
import { auth } from '@/lib/firebase';
import { cn } from '@/lib/utils';
import { useDevAccess, type DevScenarioInfo } from './useDevAccess';

type Status = 'idle' | 'running' | 'pass' | 'fail' | 'error';
interface Run {
  status: Status;
  ms?: number;
  model?: string;
  input?: unknown;
  output?: unknown;
  checks?: { name: string; ok: boolean; detail?: string }[];
  errorCode?: string;
  detail?: string;
}

const GROUPS: { id: string; title: string; note: string }[] = [
  { id: 'provider', title: 'AI connection', note: 'Is Mino’s brain (Gemini) reachable and answering?' },
  { id: 'mission', title: 'Word Mission', note: 'Task, Writing check, Speaking check, Bangla.' },
  { id: 'brain', title: 'My Brain', note: 'Mino judging a word-meaning answer.' },
  { id: 'vocabulary', title: 'Vocabulary', note: 'Word meaning in a sentence; a sentence with the target word.' },
  { id: 'writing', title: 'Writing Studio', note: 'A real Task 2 answer assessed on the four criteria.' },
  { id: 'content', title: 'Content inventory', note: 'What the app ships: lessons, passages, words, countries.' },
  { id: 'setup', title: 'Setup', note: 'What is configured on this deployment (yes/no only).' },
];

const SCREENS: [string, string][] = [
  ['Home', '/'], ['Today', '/today'], ['My Brain · Review', '/ielts/vocabulary/notebook'], ['My Brain · Mission', '/ielts/vocabulary/notebook?tab=mission'],
  ['My Brain · Practice', '/ielts/vocabulary/notebook?tab=practice'], ['My Brain · Words', '/ielts/vocabulary/notebook?tab=words'], ['Today’s Recall', '/review'],
  ['Word Mission (Writing)', '/ielts/vocabulary/mission?skill=writing'], ['Word Mission (Speaking)', '/ielts/vocabulary/mission?skill=speaking'], ['Writing Studio', '/ielts/writing-studio'],
  ['Foundation', '/ielts/foundation'], ['Reading', '/ielts/reading'], ['Listening', '/ielts/listening'], ['Full mock test', '/ielts/full-mock-test'], ['IELTS hub', '/ielts'],
  ['Study Abroad', '/abroad'], ['Mino chat', '/mino'], ['Profile', '/profile'],
];

const TONE: Record<Status, Tone> = { idle: 'neutral', running: 'brand', pass: 'success', fail: 'danger', error: 'warning' };
const LABEL: Record<Status, string> = { idle: 'Not run', running: 'Running…', pass: 'Pass', fail: 'Check failed', error: 'Error' };
const pretty = (v: unknown) => {
  const s = JSON.stringify(v, null, 2) ?? '';
  return s.length > 12_000 ? `${s.slice(0, 12_000)}\n… (cut)` : s;
};

/**
 * Developer check: runs every AI feature with a preset sample (no typing, nothing to answer), shows what went in, what came
 * out and plain pass/fail checks, and lists the content the app ships. For the owner only: the server decides who may see it.
 */
export function DevCheck() {
  const access = useDevAccess();
  const [runs, setRuns] = useState<Record<string, Run>>({});
  const [open, setOpen] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const stop = useRef(false);

  const scenarios = access.status === 'allowed' ? access.scenarios : [];
  const totals = useMemo(() => {
    const v = Object.values(runs);
    return { pass: v.filter((r) => r.status === 'pass').length, fail: v.filter((r) => r.status === 'fail').length, error: v.filter((r) => r.status === 'error').length, done: v.filter((r) => ['pass', 'fail', 'error'].includes(r.status)).length };
  }, [runs]);

  async function runOne(s: DevScenarioInfo) {
    setRuns((r) => ({ ...r, [s.id]: { status: 'running' } }));
    try {
      const token = await auth!.currentUser!.getIdToken();
      const res = await fetch('/api/dev/check', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ id: s.id }) });
      const body = (await res.json()) as Run & { ok: boolean; error?: string };
      if (!body.ok) throw new Error(body.error ?? `HTTP ${res.status}`);
      setRuns((r) => ({ ...r, [s.id]: body }));
    } catch (e) {
      setRuns((r) => ({ ...r, [s.id]: { status: 'error', errorCode: 'request', detail: (e as Error).message } }));
    }
  }

  async function runMany(list: DevScenarioInfo[]) {
    if (busy) return;
    setBusy(true);
    stop.current = false;
    // Two at a time: quick enough, gentle on the AI quota.
    const queue = [...list];
    const worker = async () => {
      while (queue.length && !stop.current) await runOne(queue.shift()!);
    };
    await Promise.all([worker(), worker()]);
    setBusy(false);
  }

  const report = (full: boolean) => {
    const lines = [`# Developer check · ${new Date().toISOString()}`, `Pass ${totals.pass} · Check failed ${totals.fail} · Error ${totals.error}`, ''];
    for (const s of scenarios) {
      const r = runs[s.id];
      if (!r || r.status === 'idle') continue;
      lines.push(`## ${s.title}: ${LABEL[r.status]}${r.ms ? ` (${r.ms} ms${r.model ? `, ${r.model}` : ''})` : ''}`);
      if (r.errorCode) lines.push(`Error: ${r.errorCode} ${r.detail ?? ''}`);
      for (const c of r.checks ?? []) lines.push(`- ${c.ok ? '✅' : '❌'} ${c.name}${c.detail ? ` — ${c.detail}` : ''}`);
      if (full) lines.push('```json', pretty({ input: r.input, output: r.output }).slice(0, 3000), '```');
      lines.push('');
    }
    void navigator.clipboard?.writeText(lines.join('\n'));
  };

  if (access.status === 'loading') return <ScreenSkeleton />;
  if (access.status !== 'allowed') {
    return (
      <div className="max-w-2xl space-y-4" data-testid="dev-denied">
        <PageHeader title="Not available" subtitle="This page is not available for your account." backHref="/profile" backLabel="Profile" />
        {access.status === 'unverified' && (
          <Callout tone="warning" icon={TriangleAlert}>
            <span data-testid="dev-unverified">Your email is not verified, so the Developer check stays closed. Sign in with Google (it verifies your email), then open this page again.</span>
          </Callout>
        )}
      </div>
    );
  }

  const ai = scenarios.filter((s) => s.ai);
  const local = scenarios.filter((s) => !s.ai);

  return (
    <div className="max-w-3xl space-y-6" data-testid="dev-check">
      <PageHeader title="Developer check" subtitle="Runs every AI feature automatically with a preset sample. Nothing to type or answer." backHref="/profile" backLabel="Profile" />

      {!access.ai && (
        <Callout tone="warning" icon={TriangleAlert}>
          <span data-testid="dev-no-ai">No AI key on this server, so the AI checks will report “Error”. Content and setup checks still work.</span>
        </Callout>
      )}

      <Panel className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Button size="lg" onClick={() => void runMany(scenarios)} disabled={busy} data-testid="dev-run-all">
            {busy ? <Loader2 className="animate-spin" /> : <Play />} Run all checks
          </Button>
          <Button variant="outline" onClick={() => void runMany(ai)} disabled={busy} data-testid="dev-run-ai">
            AI only ({ai.length})
          </Button>
          <Button variant="outline" onClick={() => void runMany(local)} disabled={busy} data-testid="dev-run-content">
            Content and setup only ({local.length})
          </Button>
          {busy && (
            <Button variant="ghost" onClick={() => (stop.current = true)}>
              Stop
            </Button>
          )}
        </div>
        <p className="text-xs text-muted-foreground">The AI checks use real Gemini calls (a few cents of quota in total).</p>
        <div className="flex flex-wrap items-center gap-3 text-sm" data-testid="dev-totals">
          <span className="font-medium text-success tabular-nums">{totals.pass} pass</span>
          <span className="font-medium text-destructive tabular-nums">{totals.fail} check failed</span>
          <span className="font-medium text-warning tabular-nums">{totals.error} error</span>
          <span className="text-muted-foreground tabular-nums">of {scenarios.length}</span>
          <span className="flex-1" />
          <Button variant="outline" size="sm" onClick={() => report(false)} disabled={totals.done === 0}>
            <ClipboardCopy /> Copy report
          </Button>
          <Button variant="outline" size="sm" onClick={() => report(true)} disabled={totals.done === 0}>
            Copy full report
          </Button>
        </div>
      </Panel>

      {GROUPS.map((g) => {
        const list = scenarios.filter((s) => s.group === g.id);
        if (list.length === 0) return null;
        return (
          <section key={g.id} className="space-y-2" data-testid={`dev-group-${g.id}`}>
            <div className="space-y-0.5">
              <h2 className="text-lg font-semibold">{g.title}</h2>
              <p className="text-sm text-muted-foreground">{g.note}</p>
            </div>
            <ul className="space-y-2">
              {list.map((s) => {
                const r = runs[s.id] ?? { status: 'idle' as Status };
                const isOpen = open === s.id;
                return (
                  <li key={s.id} className="rounded-2xl border bg-card" data-scenario={s.id} data-status={r.status}>
                    <div className="space-y-2 px-4 py-3">
                      <div className="flex items-start gap-3">
                        <button type="button" className="flex min-w-0 flex-1 items-start gap-3 text-left" onClick={() => setOpen(isOpen ? null : s.id)} aria-expanded={isOpen}>
                          <span className="mt-0.5 shrink-0">
                            {r.status === 'running' ? <Loader2 className="size-5 animate-spin text-brand" aria-hidden /> : r.status === 'pass' ? <CheckCircle2 className="size-5 text-success" aria-hidden /> : r.status === 'fail' ? <XCircle className="size-5 text-destructive" aria-hidden /> : r.status === 'error' ? <TriangleAlert className="size-5 text-warning" aria-hidden /> : <span className="block size-5 rounded-full border" aria-hidden />}
                          </span>
                          <span className="min-w-0 space-y-0.5">
                            <span className="block text-[15px] font-semibold">{s.title}</span>
                            <span className="block text-sm text-muted-foreground">{s.what}</span>
                          </span>
                        </button>
                        <ChevronDown className={cn('mt-1 size-4 shrink-0 text-muted-foreground transition-transform', isOpen && 'rotate-180')} aria-hidden />
                      </div>
                      <div className="flex items-center justify-between gap-3 pl-8">
                        <div className="flex min-w-0 flex-wrap items-center gap-2">
                          <StatusChip tone={TONE[r.status]}>{LABEL[r.status]}</StatusChip>
                          {r.ms !== undefined && (
                            <span className="text-[11px] text-muted-foreground tabular-nums">
                              {r.ms} ms{r.model ? ` · ${r.model}` : ''}
                            </span>
                          )}
                        </div>
                        <Button variant="outline" size="sm" aria-label={`Run ${s.title}`} onClick={() => void runOne(s)} disabled={r.status === 'running'} data-testid={`dev-run-${s.id}`}>
                          <Play /> Run
                        </Button>
                      </div>
                    </div>
                    {isOpen && (
                      <div className="space-y-3 border-t px-4 py-3" data-testid={`dev-detail-${s.id}`}>
                        {r.errorCode && (
                          <p className="text-sm text-warning">
                            Error: {r.errorCode}
                            {r.detail ? ` · ${r.detail}` : ''}
                          </p>
                        )}
                        {r.checks && r.checks.length > 0 && (
                          <ul className="space-y-1.5">
                            {r.checks.map((c) => (
                              <li key={c.name} className="flex items-start gap-2 text-sm" data-check-ok={c.ok ? '1' : '0'}>
                                {c.ok ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden /> : <XCircle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden />}
                                <span>
                                  {c.name}
                                  {c.detail && <span className="block text-xs text-muted-foreground">{c.detail}</span>}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {r.input !== undefined && (
                          <details>
                            <summary className="cursor-pointer text-sm font-medium">What went in</summary>
                            <pre className="mt-2 max-h-72 overflow-auto rounded-xl bg-muted/60 p-3 text-xs whitespace-pre-wrap" lang="en">{pretty(r.input)}</pre>
                          </details>
                        )}
                        {r.output !== undefined && (
                          <details open>
                            <summary className="cursor-pointer text-sm font-medium">What came out</summary>
                            <pre className="mt-2 max-h-96 overflow-auto rounded-xl bg-muted/60 p-3 text-xs whitespace-pre-wrap" lang="en" data-testid={`dev-output-${s.id}`}>{pretty(r.output)}</pre>
                          </details>
                        )}
                        {r.status === 'idle' && <p className="text-sm text-muted-foreground">Not run yet. Press the play button.</p>}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      <section className="space-y-2" data-testid="dev-screens">
        <div className="space-y-0.5">
          <h2 className="text-lg font-semibold">Open a screen</h2>
          <p className="text-sm text-muted-foreground">Every main screen, one tap away. Use your own account to look around.</p>
        </div>
        <ul className="grid grid-cols-2 gap-2">
          {SCREENS.map(([name, href]) => (
            <li key={href}>
              <Link href={href} className="flex min-h-11 items-center rounded-xl border bg-card px-3 text-sm font-medium hover:bg-muted/50">
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
