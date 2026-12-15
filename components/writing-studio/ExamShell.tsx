'use client';

import { useEffect, useRef, useState } from 'react';
import { clearDraft, readDraft, writeDraft } from '@/lib/writing-studio/draft';
import { withRevisionFromAnswer } from '@/lib/learning/revision';
import Link from 'next/link';
import { Clock, LogOut, Play, RotateCcw, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Callout, Panel, Section, StatusChip } from '@/components/ds';
import { MinoMark } from '@/components/shell/MinoMark';
import { useRouter } from 'next/navigation';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useProfile } from '@/components/providers/ProfileProvider';
import { writingStudioFeedback } from '@/lib/ai/client';
import { cn } from '@/lib/utils';
import { CHART_DATASETS, chartToTable } from '@/lib/writing-studio/charts';
import { EXAM_CONTENT } from '@/lib/writing-studio/content';
import { checkEssay, errorCodesOf, examOverall, fromAI, fromLocal, isRetryableFailure, MIN_WORDS_FOR_BAND, type UnifiedFeedback } from '@/lib/writing-studio/feedback';
import { recordExam, recordMistakes, recordSubmission } from '@/lib/writing-studio/progress';
import type { ExamMode } from '@/lib/writing-studio/types';
import { FeedbackPanel } from './FeedbackPanel';
import { ImproveFlow } from './ImproveFlow';
import { WSChart } from './WSChart';

function formatClock(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

/**
 * Exam Simulation Mode (spec §10): a separate, full-screen, distraction-free
 * layout. No trainer messages or hints while the clock is running — exactly
 * the discipline of the real test — then a structured evaluation report
 * once time is up or the student submits.
 */
export function ExamShell({ mode }: { mode: ExamMode }) {
  const { locale } = useLocale();
  const { updateProfile } = useProfile();
  const tasks = mode === 'full' ? [EXAM_CONTENT.task1, EXAM_CONTENT.task2] : [EXAM_CONTENT[mode]];
  const totalMinutes = tasks.reduce((n, t) => n + t.minutes, 0);
  const [taskIndex, setTaskIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>(Object.fromEntries(tasks.map((t) => [t.task, ''])));
  const [remaining, setRemaining] = useState(totalMinutes * 60);
  const [started, setStarted] = useState(false);
  const [assessing, setAssessing] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  // 'empty': nothing written yet; 'short': under the minimum; 'leave': leaving the exam.
  const [notice, setNotice] = useState<null | 'empty' | 'short' | 'leave'>(null);
  const router = useRouter();
  const [results, setResults] = useState<Record<string, UnifiedFeedback> | null>(null);
  const latest = useRef(answers);
  latest.current = answers;
  const finishing = useRef(false);
  // Device-local draft autosave so a refresh or a dropped connection never loses the writing.
  // The clock is not paused or restored: a restored draft starts a fresh timed attempt.
  const draftLoaded = useRef(false);
  useEffect(() => {
    setAnswers((prev) => {
      const next = { ...prev };
      tasks.forEach((t) => {
        const saved = readDraft(`exam-${mode}-${t.task}`);
        if (saved) next[t.task] = saved;
      });
      return next;
    });
    draftLoaded.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);
  useEffect(() => {
    if (!draftLoaded.current) return;
    tasks.forEach((t) => writeDraft(`exam-${mode}-${t.task}`, answers[t.task] ?? ''));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answers, mode]);

  /** Records the attempt once. Ungraded attempts are kept in the history but are not counted as exams taken. */
  const committed = useRef(false);
  const examStamp = useRef(Date.now().toString(36));
  const commit = (out: Record<string, UnifiedFeedback>) => {
    if (committed.current) return;
    committed.current = true;
    tasks.forEach((t) => clearDraft(`exam-${mode}-${t.task}`));
    const graded = tasks.every((t) => out[t.task].source === 'ai' || !out[t.task].fallbackReason);
    const t1 = mode !== 'task2' ? out[EXAM_CONTENT.task1.task]?.band ?? null : null;
    const t2 = mode !== 'task1' ? out[EXAM_CONTENT.task2.task]?.band ?? null : null;
    const overall = examOverall(mode, t1, t2);
    updateProfile((p) => {
      let next = recordExam(p.writingStudio, mode, t1, t2, overall, graded);
      let withRevision: typeof p = p;
      tasks.forEach((t) => {
        const taskNum: 1 | 2 = t.task === 'task1' ? 1 : 2;
        const r = out[t.task];
        const text = (latest.current[t.task] ?? '').trim();
        if (text) {
          next = recordSubmission(next, {
            id: `exam-${mode}-${t.task}-${examStamp.current}`,
            at: new Date().toISOString(),
            task: taskNum,
            source: `exam:${mode}`,
            title: t.title,
            originalText: text,
            wordCount: r.wordCount,
            band: r.band,
            graded: r.source === 'ai' && r.band !== null,
            errorCodes: errorCodesOf(r),
          });
          withRevision = withRevisionFromAnswer(withRevision, errorCodesOf(r), r.source === 'ai' && r.band !== null, new Date().toISOString());
        }
        const weakest = r.criteria?.slice().sort((a, b) => (a.band ?? 9) - (b.band ?? 9))[0]?.criterion;
        next = recordMistakes(
          next,
          taskNum,
          r.source,
          r.mistakes.map((m) => ({ category: m.category ?? weakest ?? 'General', quote: m.quote, fix: m.fix, why: m.why, ...(m.code ? { code: m.code } : {}) })),
        );
      });
      return { ...withRevision, writingStudio: next };
    });
  };

  const hasRetryable = (out: Record<string, UnifiedFeedback>) =>
    tasks.some((t) => out[t.task].source === 'local' && isRetryableFailure(out[t.task].fallbackReason));

  /** Asks Mino about one task. Nothing (or almost nothing) written is never sent and never gets a band. */
  const evaluateTask = async (t: (typeof tasks)[number]): Promise<UnifiedFeedback> => {
    const text = latest.current[t.task] ?? '';
    const local = checkEssay(text, t.minWords, t.task, 'full');
    if (local.wordCount < MIN_WORDS_FOR_BAND) return fromLocal(local);
    const taskNum: 1 | 2 = t.task === 'task1' ? 1 : 2;
    const chart = t.chartId ? CHART_DATASETS[t.chartId] : undefined;
    const res = await writingStudioFeedback(
      { task: taskNum, prompt: `${t.instructions} ${t.prompt}`, minWords: t.minWords, chart: chart ? chartToTable(chart) : undefined },
      text,
      locale === 'bn' ? 'bn' : 'en',
    );
    return res.ok ? fromAI(res.feedback, local.wordCount, t.minWords) : fromLocal(local, res.error);
  };

  const finish = async () => {
    if (finishing.current) return;
    finishing.current = true;
    setAssessing(true);
    const out: Record<string, UnifiedFeedback> = {};
    await Promise.all(
      tasks.map(async (t) => {
        out[t.task] = await evaluateTask(t);
      }),
    );
    setResults(out);
    setAssessing(false);
    setSubmitted(true);
    // A failure that may pass by asking again is not recorded yet: the learner can retry, or leave without a grade.
    if (!hasRetryable(out)) commit(out);
  };

  /** Asks Mino again about one task, using exactly the answer that was written. */
  const retryTask = async (key: string) => {
    const t = tasks.find((x) => x.task === key);
    if (!t || !results) return;
    setAssessing(true);
    const fresh = await evaluateTask(t);
    const out = { ...results, [key]: fresh };
    setResults(out);
    setAssessing(false);
    if (!hasRetryable(out)) commit(out);
  };

  const wordsOf = (key: string) => (answers[key] ?? '').trim().match(/\S+/g)?.length ?? 0;

  /** Submit button: never score an empty page, and ask before submitting a short answer. */
  const requestSubmit = () => {
    if (tasks.every((t) => wordsOf(t.task) === 0)) {
      setNotice('empty');
      return;
    }
    if (tasks.some((t) => wordsOf(t.task) < t.minWords)) {
      setNotice('short');
      return;
    }
    void finish();
  };

  useEffect(() => {
    if (!started || submitted || assessing) return;
    const id = window.setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          window.clearInterval(id);
          void finish();
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, submitted, assessing]);

  if (!started && !submitted) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-5 px-4 py-20 text-center">
        <Clock className="size-10 text-brand" aria-hidden />
        <h1 className="text-2xl font-semibold">Exam Simulation · {mode === 'full' ? 'Full Writing test' : tasks[0].title}</h1>
        <p className="text-muted-foreground">
          You have {totalMinutes} minutes. The clock starts as soon as you tap Start. There are no hints while it runs, just like the real test, and you can submit early at any time.
        </p>
        <div className="flex w-full flex-col gap-2 sm:flex-row sm:justify-center">
          <Button onClick={() => setStarted(true)} size="lg">
            <Play /> Start exam
          </Button>
          <Button variant="outline" size="lg" onClick={() => router.back()}>
            Not now
          </Button>
        </div>
      </div>
    );
  }

  if (assessing) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 py-24 text-center">
        <MinoMark size="xl" thinking />
        <p className="font-medium">Mino is assessing your {tasks.length > 1 ? 'answers' : 'answer'}…</p>
        <p className="text-sm text-muted-foreground">This usually takes under a minute.</p>
      </div>
    );
  }

  if (submitted && results) {
    const t1 = mode !== 'task2' ? results[EXAM_CONTENT.task1.task]?.band ?? null : null;
    const t2 = mode !== 'task1' ? results[EXAM_CONTENT.task2.task]?.band ?? null : null;
    const overall = examOverall(mode, t1, t2);
    const unresolved = hasRetryable(results);
    return (
      <div className="mx-auto max-w-2xl space-y-6 px-4 py-8">
        <header className="space-y-1.5 text-center">
          <p className="text-sm text-muted-foreground">Exam Simulation · {mode === 'full' ? 'Full Writing test (60 min)' : tasks[0].title}</p>
          <h1 className="text-3xl font-semibold">{overall !== null ? `Indicative estimate: ${overall.toFixed(1)}` : 'Indicative estimate: —'}</h1>
          {overall === null && <p className="text-sm text-muted-foreground" data-testid="exam-no-overall">{mode === 'full' ? 'A Writing band needs both tasks assessed by Mino.' : 'No band for this attempt.'}</p>}
          <p className="text-sm text-muted-foreground">Unofficial and indicative — a practice tool, not a real examiner's score.</p>
        </header>
        {tasks.map((t) => (
          <Section key={t.task} title={t.title} variant="label">
            <FeedbackPanel
              feedback={results[t.task]}
              onRetryAssessment={() => void retryTask(t.task)}
              onRetry={() => {
                setSubmitted(false);
                setStarted(false);
                setNotice(null);
                setRemaining(totalMinutes * 60);
                finishing.current = false;
                committed.current = false;
                examStamp.current = Date.now().toString(36);
              }}
            />
            <ImproveFlow
              feedback={results[t.task]}
              essay={(answers[t.task] ?? '').trim()}
              task={t.task === 'task1' ? 1 : 2}
              prompt={`${t.instructions} ${t.prompt}`}
              chartText={t.chartId && CHART_DATASETS[t.chartId] ? [chartToTable(CHART_DATASETS[t.chartId]).caption, chartToTable(CHART_DATASETS[t.chartId]).headers.join(' | '), ...chartToTable(CHART_DATASETS[t.chartId]).rows.map((r) => r.join(' | '))].join('\n') : undefined}
              submissionId={`exam-${mode}-${t.task}-${examStamp.current}`}
            />
          </Section>
        ))}
        {unresolved && (
          <Callout tone="neutral" icon={Sparkles}>
            Your answer is kept. You can ask Mino again above, or finish now without a grade. An ungraded attempt is not counted as an exam taken.
            <div className="mt-3">
              <Button variant="outline" data-testid="finish-ungraded" onClick={() => commit(results)}>
                Finish without a grade
              </Button>
            </div>
          </Callout>
        )}
        <Button asChild variant="outline" className="w-full">
          <Link href={mode === 'full' ? '/ielts/writing-studio' : `/ielts/writing-studio/${mode}`}>
            <RotateCcw /> {mode === 'full' ? 'Back to the Writing Studio' : `Back to Writing ${mode === 'task1' ? 'Task 1' : 'Task 2'}`}
          </Link>
        </Button>
      </div>
    );
  }

  const task = tasks[taskIndex];
  const chart = task.chartId ? CHART_DATASETS[task.chartId] : undefined;
  const words = (answers[task.task] ?? '').trim().match(/\S+/g)?.length ?? 0;

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-background">
      <header className="flex h-14 shrink-0 items-center gap-2 border-b px-3 sm:px-4">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">Exam Simulation · {task.title}</p>
          <p className="truncate text-xs text-muted-foreground">Prototype mock — not an official IELTS test.</p>
        </div>
        <div
          role="timer"
          aria-label="Time remaining"
          className={cn(
            'flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-semibold tabular-nums',
            remaining < 120 && 'border-destructive text-destructive',
          )}
        >
          <Clock className="size-4" /> {formatClock(remaining)}
        </div>
        <Button size="sm" variant="ghost" onClick={() => setNotice('leave')}>
          <LogOut /> Leave
        </Button>
        <Button size="sm" onClick={requestSubmit}>Submit</Button>
      </header>

      {notice && (
        <div role="alertdialog" aria-live="assertive" className="shrink-0 border-b bg-muted/60 px-4 py-3">
          {notice === 'empty' && (
            <div className="flex flex-wrap items-center gap-3">
              <p className="flex-1 text-sm">You have not written anything yet. Write your answer first, then submit.</p>
              <Button size="sm" onClick={() => setNotice(null)}>Keep writing</Button>
            </div>
          )}
          {notice === 'short' && (
            <div className="flex flex-wrap items-center gap-3">
              <p className="flex-1 text-sm" data-testid="short-warning">
                {tasks.filter((t) => wordsOf(t.task) < t.minWords).map((t) => `${t.title}: ${wordsOf(t.task)} of ${t.minWords} words`).join('; ')}. An answer under the minimum loses marks in the real test, and a very short one cannot be given a band. Submit anyway?
              </p>
              <Button size="sm" variant="outline" onClick={() => setNotice(null)}>Keep writing</Button>
              <Button size="sm" onClick={() => { setNotice(null); void finish(); }}>Submit anyway</Button>
            </div>
          )}
          {notice === 'leave' && (
            <div className="flex flex-wrap items-center gap-3">
              <p className="flex-1 text-sm">Leave the exam? Your answer will not be saved or scored.</p>
              <Button size="sm" variant="outline" onClick={() => setNotice(null)}>Stay</Button>
              <Button size="sm" variant="destructive" onClick={() => router.push('/ielts/writing-studio')}>Leave exam</Button>
            </div>
          )}
        </div>
      )}

      {tasks.length > 1 && (
        <div className="flex shrink-0 gap-1 border-b p-1.5">
          {tasks.map((t, i) => (
            <button
              key={t.task}
              onClick={() => setTaskIndex(i)}
              className={cn('flex-1 rounded-md py-1.5 text-sm font-medium', taskIndex === i ? 'bg-muted' : 'text-muted-foreground')}
            >
              {t.title}
            </button>
          ))}
        </div>
      )}

      <div className="min-h-0 flex-1 overflow-y-auto lg:grid lg:grid-cols-2 lg:divide-x lg:overflow-hidden">
        <article className="space-y-4 px-4 py-6 sm:px-8 lg:overflow-y-auto">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{task.title} · {task.minutes} minutes</p>
          <p className="leading-7 whitespace-pre-line" lang="en">{task.instructions}</p>
          <p className="leading-7 whitespace-pre-line" lang="en">{task.prompt}</p>
          {chart && (
            <Panel className="space-y-2">
              <p className="text-sm font-medium">{chart.title}</p>
              <WSChart dataset={chart} height={220} />
            </Panel>
          )}
          <StatusChip>Minimum {task.minWords} words</StatusChip>
        </article>
        <div className="flex min-h-[60vh] flex-col px-4 pb-4 sm:px-8 lg:min-h-0 lg:py-6">
          <label htmlFor="exam-answer" className="sr-only">Your answer</label>
          <div className="mb-2 flex justify-end">
            <StatusChip tone={words >= task.minWords ? 'success' : 'neutral'}>{words} words</StatusChip>
          </div>
          <Textarea
            id="exam-answer"
            lang="en"
            spellCheck={false}
            value={answers[task.task] ?? ''}
            onChange={(e) => setAnswers((a) => ({ ...a, [task.task]: e.target.value }))}
            placeholder="Write your answer here…"
            className="min-h-0 flex-1 resize-none rounded-xl border bg-card p-4 text-[15px] leading-7"
          />
        </div>
      </div>

      <Callout tone="neutral" icon={Sparkles} className="m-3 shrink-0 rounded-xl">
        Exam mode gives no hints or live correction, exactly like the real test. Your report appears once you submit or time runs out.
      </Callout>
    </div>
  );
}
