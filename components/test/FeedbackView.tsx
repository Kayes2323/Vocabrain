'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Callout, Panel, Section, StatusChip } from '@/components/ds';
import { useAuth } from '@/components/providers/AuthProvider';
import { useLocale } from '@/components/providers/LocaleProvider';
import { assessSession } from '@/lib/ai/client';
import { formatBand } from '@/lib/engine';
import { getErrorCode } from '@/lib/learning/error-codes';
import { noteAttemptOnce } from '@/lib/learning/revision';
import { useProfile } from '@/components/providers/ProfileProvider';
import type { PracticeTest, ProductiveFeedback, TaskFeedback, TestSession } from '@/lib/ielts';
import { FullMockNext } from './FullMockNext';
import { ResultSheet } from './ResultSheet';

type State = { status: 'idle' | 'loading' | 'failed' | 'guest' } | { status: 'done' };

/** Gets Mino's feedback once for a submitted Writing/Speaking attempt. */
export function useAssessment(session: TestSession | null, onFeedback: (f: ProductiveFeedback) => void) {
  const { isGuest } = useAuth();
  const { locale } = useLocale();
  const [state, setState] = useState<State>({ status: 'idle' });
  const started = useRef<string | null>(null);

  const run = useCallback(async () => {
    if (!session) return;
    if (isGuest) return setState({ status: 'guest' });
    setState({ status: 'loading' });
    const res = await assessSession(session.id, locale === 'bn' ? 'bn' : 'en');
    if (res.ok) {
      onFeedback(res.feedback);
      setState({ status: 'done' });
    } else setState({ status: res.error === 'unauthenticated' ? 'guest' : 'failed' });
  }, [session, isGuest, locale, onFeedback]);

  useEffect(() => {
    if (session?.status === 'submitted' && !session.feedback && started.current !== session.id) {
      started.current = session.id;
      void run();
    }
  }, [session, run]);

  return { state, retry: run };
}

function Band({ band }: { band: number | null }) {
  const { t } = useLocale();
  return band === null ? <StatusChip>{t('tests.feedback.notAssessed')}</StatusChip> : <StatusChip tone="brand">{formatBand(band)}</StatusChip>;
}

function TaskBlock({ task, answer, minWords, speaking }: { task: TaskFeedback; answer?: string; minWords?: number; speaking?: boolean }) {
  const { t, locale } = useLocale();
  const bn = locale === 'bn';
  const list = (title: string, items: React.ReactNode[]) =>
    items.length > 0 && (
      <div className="space-y-1.5">
        <p className="text-sm font-semibold">{title}</p>
        <ul className="space-y-1.5 text-sm">{items}</ul>
      </div>
    );
  return (
    <Panel className="space-y-5">
      <div className="flex items-center justify-between gap-2">
        <p className="font-semibold">
          {task.title}
          {task.wordCount !== undefined && <span className="ml-2 text-sm font-normal text-muted-foreground">{t('tests.feedback.words', { n: task.wordCount })}</span>}
        </p>
        {minWords !== undefined && task.wordCount !== undefined && task.wordCount < minWords && (
          <StatusChip tone="warning">{t('tests.writing.under', { n: minWords })}</StatusChip>
        )}
        <Band band={task.band} />
      </div>
      <div className="divide-y rounded-lg border">
        {task.criteria.map((c) => (
          <div key={c.criterion} className="space-y-1 px-3 py-2.5">
            <div className="flex items-center justify-between gap-2 text-sm">
              <span className="font-medium">{c.criterion}</span>
              <Band band={c.band} />
            </div>
            {c.comment && <p className="text-sm text-muted-foreground">{c.comment}</p>}
            {(c.evidence || c.strength || c.weakness || c.why || c.next) && (
              <dl className="space-y-1 pt-1 text-sm" data-testid="criterion-detail" data-criterion={c.criterion}>
                {c.evidence && (
                  <div>
                    <dt className="text-xs font-medium text-muted-foreground uppercase">{bn ? 'আপনার কথা থেকে প্রমাণ' : 'Evidence from your answer'}</dt>
                    <dd lang="en" className="italic">“{c.evidence}”</dd>
                  </div>
                )}
                {c.strength && <div><dt className="text-xs font-medium text-muted-foreground uppercase">{bn ? 'ভালো দিক' : 'Strength'}</dt><dd>{c.strength}</dd></div>}
                {c.weakness && <div><dt className="text-xs font-medium text-muted-foreground uppercase">{bn ? 'দুর্বল দিক' : 'Weakness'}</dt><dd>{c.weakness}</dd></div>}
                {c.why && <div><dt className="text-xs font-medium text-muted-foreground uppercase">{bn ? 'কেন গুরুত্বপূর্ণ' : 'Why it matters'}</dt><dd>{c.why}</dd></div>}
                {c.next && <div><dt className="text-xs font-medium text-muted-foreground uppercase">{bn ? 'পরের ধাপ' : 'Next step'}</dt><dd className="font-medium">{c.next}</dd></div>}
              </dl>
            )}
          </div>
        ))}
      </div>
      {list(t('tests.feedback.strengths'), task.strengths.map((s, i) => <li key={i}>✓ {s}</li>))}
      {list(
        t('tests.feedback.mistakes'),
        task.mistakes.map((m, i) => (
          <li key={i} className="rounded-lg bg-muted/50 p-2.5">
            <p lang="en">
              <span className="line-through decoration-destructive/60">{m.quote}</span> → <span className="font-medium">{m.fix}</span>
            </p>
            <p className="text-muted-foreground">{m.why}</p>
            {m.code && getErrorCode(m.code) && (
              <p className="pt-0.5 text-xs" data-testid="mistake-code" data-code={m.code}>
                <StatusChip>{getErrorCode(m.code)!.bn}</StatusChip>
              </p>
            )}
          </li>
        )),
      )}
      {list(
        t('tests.feedback.better'),
        task.betterSentences.map((b, i) =>
          speaking ? (
            <SayItAgain key={i} original={b.original} improved={b.improved} bn={bn} />
          ) : (
            <li key={i} className="space-y-0.5" lang="en">
              <p className="text-muted-foreground">{b.original}</p>
              <p className="font-medium">→ {b.improved}</p>
            </li>
          ),
        ),
      )}
      {list(
        t('tests.feedback.vocabulary'),
        task.vocabulary.map((v, i) => (
          <li key={i}>
            <span className="font-medium" lang="en">
              {v.word}
            </span>
            : {v.tip}
          </li>
        )),
      )}
      {list(t('tests.feedback.actions'), task.actions.map((a, i) => <li key={i}>→ {a}</li>))}
      {answer && (
        <details className="text-sm">
          <summary className="cursor-pointer text-muted-foreground">{t('tests.feedback.yourAnswer')}</summary>
          <p className="mt-2 whitespace-pre-wrap" lang="en">
            {answer}
          </p>
        </details>
      )}
    </Panel>
  );
}

/**
 * Speaking: say (or type) your own better version of a sentence BEFORE seeing Mino's. Nothing here is marked or scored; it is a
 * rehearsal, and the comparison is the learner's to make.
 */
function SayItAgain({ original, improved, bn }: { original: string; improved: string; bn: boolean }) {
  const [mine, setMine] = useState('');
  const [shown, setShown] = useState(false);
  return (
    <li className="space-y-1.5 rounded-lg bg-muted/50 p-2.5" data-testid="say-again">
      <p lang="en" className="text-muted-foreground">{original}</p>
      {!shown ? (
        <>
          <label className="block space-y-1">
            <span className="text-xs font-medium text-muted-foreground">{bn ? 'এই কথাটা আরও ভালোভাবে কীভাবে বলতেন? বলুন বা লিখুন, তারপর মিলিয়ে দেখুন।' : 'How would you say this better? Say it aloud or type it, then compare.'}</span>
            <textarea data-testid="say-again-input" lang="en" rows={2} value={mine} onChange={(e) => setMine(e.target.value)} className="w-full rounded-lg border bg-background p-2 text-[16px]" />
          </label>
          <Button type="button" size="sm" variant="outline" data-testid="say-again-compare" onClick={() => setShown(true)}>
            {bn ? 'Mino-র রূপটা দেখান' : "Show Mino's version"}
          </Button>
        </>
      ) : (
        <div className="space-y-1" data-testid="say-again-result">
          {mine.trim() && <p lang="en"><span className="text-xs font-medium text-muted-foreground uppercase">{bn ? 'আপনার' : 'Yours'}: </span>{mine}</p>}
          <p lang="en" className="font-medium"><span className="text-xs font-medium text-muted-foreground uppercase">Mino: </span>{improved}</p>
          <p className="text-xs text-muted-foreground">{bn ? 'এটা নম্বর দেওয়া হয় না। নিজে মিলিয়ে দেখুন আর জোরে একবার বলুন।' : 'This is not scored. Compare it yourself, then say it aloud once.'}</p>
        </div>
      )}
    </li>
  );
}

/** Result screen for Writing and Speaking attempts. */
export function FeedbackView({
  test,
  session,
  state,
  onRetryAssessment,
  onRetryTest,
  answers,
}: {
  test: PracticeTest;
  session: TestSession;
  state: State;
  onRetryAssessment: () => void;
  onRetryTest: () => void;
  /** Answer text per task id, shown under each task. */
  answers?: Record<string, string>;
}) {
  const { t } = useLocale();
  const { isGuest } = useAuth();
  const { updateProfile } = useProfile();
  const f = session.feedback;
  // An assessed attempt feeds revision once (its error codes and flagged phrases). Guests and unassessed results add nothing.
  useEffect(() => {
    if (!f || isGuest || f.model === 'none' || f.overall === null) return;
    const mistakes = f.tasks.flatMap((task) => task.mistakes);
    if (!mistakes.some((m) => m.code)) return;
    updateProfile((p) => ({ ...p, revision: noteAttemptOnce(p.revision, session.id, mistakes, new Date().toISOString()) }));
  }, [f, isGuest, session.id, updateProfile]);
  return (
    <div className="mx-auto w-full max-w-2xl space-y-8 px-4 py-6 md:py-10">
      <div className="flex items-center justify-between gap-2">
        <Button asChild variant="ghost" size="sm">
          <Link href="/ielts/tests">{t('tests.library')}</Link>
        </Button>
        <Button variant="outline" size="sm" onClick={onRetryTest}>
          <RotateCcw /> {t('tests.tryAgain')}
        </Button>
      </div>

      <header className="space-y-2">
        <p className="text-sm text-muted-foreground">
          {test.title} · {t(`skills.${session.skill}`)} · {t('tests.practiceLabel')}
        </p>
        <h1 className="text-3xl font-semibold">
          {f ? (f.overall !== null ? t('tests.feedback.estimate', { band: formatBand(f.overall) }) : t('tests.feedback.noEstimate')) : t('tests.feedback.title')}
        </h1>
        <p className="text-sm text-muted-foreground">{t('tests.feedback.notOfficial')}</p>
      </header>

      {!f && state.status === 'loading' && (
        <Panel className="flex items-center gap-3">
          <Sparkles className="size-5 animate-pulse text-brand" /> {t('tests.feedback.loading')}
        </Panel>
      )}
      {!f && state.status === 'guest' && (
        <Callout tone="warning">
          {t('tests.feedback.signIn')}
        </Callout>
      )}
      {!f && state.status === 'failed' && (
        <Callout tone="warning" title={t('tests.feedback.failed')}>
          <Button size="sm" variant="outline" className="mt-2" onClick={onRetryAssessment}>
            {t('tests.feedback.retry')}
          </Button>
        </Callout>
      )}

      {f && <ResultSheet testTitle={test.title} date={session.submittedAt} scores={[{ skill: session.skill, taken: true, band: f.overall ?? undefined }]} />}

      {f && (
        <>
          {(f.notes.includes('incomplete') || f.notes.includes('transcript-only') || f.skill === 'writing') && (
            <ul className="space-y-1 text-sm text-muted-foreground">
              {f.skill === 'writing' && <li>• {t('tests.feedback.writingWeight')}</li>}
              {f.notes.includes('transcript-only') && <li>• {t('tests.feedback.transcriptOnly')}</li>}
              {f.notes.includes('incomplete') && <li>• {t('tests.feedback.incomplete')}</li>}
            </ul>
          )}
          <Section title={t('tests.feedback.title')}>
            <div className="space-y-4">
              {f.tasks.map((task) => (
                <TaskBlock
                  key={task.taskId}
                  task={task}
                  answer={answers?.[task.taskId]}
                  speaking={session.skill === 'speaking'}
                  minWords={test.sections.writing?.tasks.find((w) => w.id === task.taskId)?.minWords}
                />
              ))}
            </div>
          </Section>
          <Button asChild variant="brand" className="w-full sm:w-auto">
            <Link href={`/mino?${new URLSearchParams({ ask: 'feedback', skill: session.skill, date: (session.submittedAt ?? '').slice(0, 10) })}`}>
              <Sparkles /> {t('tests.feedback.askMino')} <ArrowRight />
            </Link>
          </Button>
        </>
      )}

      {(f || state.status === 'failed' || state.status === 'guest') && <FullMockNext test={test} skill={session.skill} />}
    </div>
  );
}
