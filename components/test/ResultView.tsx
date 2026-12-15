'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Check, ChevronDown, RotateCcw, Sparkles, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Callout, Panel, ProgressBar, Section, StatusChip } from '@/components/ds';
import { useLocale } from '@/components/providers/LocaleProvider';
import { formatBand } from '@/lib/engine';
import { isPractice, type ObjectiveSection, type PracticeTest, type Question, type QuestionResult, type TestSession } from '@/lib/ielts';
import { cn } from '@/lib/utils';
import { formatClock, QUESTION_TYPE_LABELS } from './labels';
import { FullMockNext } from './FullMockNext';
import { EvidencePassage, type EvidenceFocus, type EvidenceItem } from './EvidencePassage';
import { EvidenceTranscript, type TranscriptItem } from './EvidenceTranscript';
import { errorCodeForResult, locateInPassage, locateInScript } from '@/lib/ielts/evidence';
import { getErrorCode } from '@/lib/learning/error-codes';
import { ResultSheet } from './ResultSheet';

/** Every accepted answer, readable: "(rubber) tyres" → "rubber tyres"; all letters for choose-TWO groups. */
const displayAnswer = (r: QuestionResult) =>
  r.type === 'multiple-choice-multi' ? r.expected.join(', ') : r.expected.map((a) => a.replace(/[()]/g, '')).join(' / ');

const pct = (correct: number, total: number) => (total ? Math.round((correct / total) * 100) : 0);

export function ResultView({ test, section, session, onRetry }: { test: PracticeTest; section: ObjectiveSection; session: TestSession; onRetry: () => void }) {
  const { t, locale } = useLocale();
  const result = session.result!;
  const partKey = section.skill === 'reading' ? 'tests.passageN' : 'tests.partN';
  // Weakest area: lowest-scoring question type with at least two questions (deterministic, not AI).
  const weakest = [...result.byType].filter((x) => x.total >= 2 && x.correct < x.total).sort((a, b) => a.correct / a.total - b.correct / b.total)[0];
  const questionsById = new Map(section.parts.flatMap((p) => p.groups.flatMap((g) => g.questions.map((q) => [q.id, q] as const))));
  const [focus, setFocus] = useState<EvidenceFocus | null>(null);
  // Where each answer's evidence sits, per part: computed from the quotes already in the content (no model).
  const { transcriptItems, passageItems } = useMemo(() => {
    const tItems = new Map<string, TranscriptItem[]>();
    const pItems = new Map<string, EvidenceItem[]>();
    for (const r of result.questions) {
      const q = questionsById.get(r.questionId);
      const part = section.parts.find((p) => p.id === r.partId);
      const ev = q?.explanation?.evidence;
      if (!q || !part || !ev) continue;
      const base = { questionId: q.id, number: q.number, prompt: q.prompt, given: r.given, unanswered: r.unanswered, correct: r.correct, expected: displayAnswer(r) };
      if (section.skill === 'listening' && part.audio?.script?.length) {
        tItems.set(part.id, [...(tItems.get(part.id) ?? []), { ...base, location: locateInScript(part.audio.script, ev.quote) }]);
      }
      if (section.skill === 'reading' && part.passage) {
        pItems.set(part.id, [...(pItems.get(part.id) ?? []), { ...base, location: locateInPassage(part.passage.paragraphs, ev.quote, ev.paragraphId) }]);
      }
    }
    return { transcriptItems: tItems, passageItems: pItems };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result, section]);
  const showEvidence = (f: EvidenceFocus) => {
    setFocus(f);
    window.setTimeout(() => document.getElementById('evidence-review')?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 30);
  };

  return (
    <div className="mx-auto w-full max-w-2xl space-y-8 px-4 py-6 md:py-10">
      <div className="flex items-center justify-between gap-2">
        <Button asChild variant="ghost" size="sm">
          <Link href="/ielts/tests">{t('tests.library')}</Link>
        </Button>
        <Button variant="outline" size="sm" onClick={onRetry}>
          <RotateCcw /> {t('tests.tryAgain')}
        </Button>
      </div>

      <header className="space-y-2">
        <p className="text-sm text-muted-foreground">
          {test.title} · {t(`skills.${section.skill}`)} · {t('tests.practiceLabel')}
        </p>
        <h1 className="text-3xl font-semibold tabular-nums">{t('tests.score', { correct: result.correct, total: result.total })}</h1>
        <p className="text-sm text-muted-foreground">
          {result.estimatedBand !== undefined
            ? t('tests.bandEstimate', { band: formatBand(result.estimatedBand) })
            : t('tests.noBandPartial')}
          {' · '}
          {t('tests.timeUsed', { time: formatClock(session.elapsedSeconds) })}
        </p>
        {session.timedOut && <StatusChip tone="warning">{t('tests.timedOut')}</StatusChip>}
      </header>

      {isPractice(session) && <Callout>{t('tests.practice.note')}</Callout>}

      <ResultSheet testTitle={test.title} date={session.submittedAt} scores={[{ skill: section.skill, taken: true, band: result.estimatedBand }]} />

      {weakest && (
        <Callout tone="brand" title={t('tests.focusTitle')}>
          {t('tests.focusBody', { type: QUESTION_TYPE_LABELS[weakest.type], correct: weakest.correct, total: weakest.total })}
        </Callout>
      )}

      <Button asChild variant="brand" className="w-full sm:w-auto">
        <Link
          href={`/mino?${new URLSearchParams({ ask: 'result', test: test.title, skill: section.skill, date: (session.submittedAt ?? '').slice(0, 10) })}`}
        >
          <Sparkles /> {t('tests.askMino')}
        </Link>
      </Button>

      <FullMockNext test={test} skill={section.skill} />

      <Section title={t(section.skill === 'reading' ? 'tests.byPassage' : 'tests.byPart')}>
        <Panel className="space-y-4">
          {result.byPart.map((p) => (
            <div key={p.partId} className="space-y-1.5">
              <div className="flex justify-between text-sm">
                <span>{t(partKey, { n: p.number })}</span>
                <span className="font-semibold tabular-nums">{p.correct}/{p.total}</span>
              </div>
              <ProgressBar value={pct(p.correct, p.total)} label={t(partKey, { n: p.number })} tone={pct(p.correct, p.total) < 60 ? 'warning' : 'brand'} size="sm" />
            </div>
          ))}
        </Panel>
      </Section>

      <Section title={t('tests.byType')}>
        <Panel className="divide-y p-0">
          {[...result.byType]
            .sort((a, b) => a.correct / a.total - b.correct / b.total)
            .map((x) => (
              <div key={x.type} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                <span>{QUESTION_TYPE_LABELS[x.type]}</span>
                <StatusChip tone={x.correct === x.total ? 'success' : pct(x.correct, x.total) < 60 ? 'warning' : 'neutral'}>
                  {x.correct}/{x.total}
                </StatusChip>
              </div>
            ))}
        </Panel>
      </Section>

      {section.skill === 'listening' && section.parts.some((p) => p.audio?.script?.length) && (
        <div id="evidence-review">
          <Section title={t('tests.listening.transcript')}>
            <EvidenceTranscript parts={section.parts} itemsByPart={transcriptItems} focus={focus} onFocus={setFocus} />
          </Section>
        </div>
      )}

      {section.skill === 'reading' && section.parts.some((p) => p.passage) && (
        <div id="evidence-review">
          <Section title={locale === 'bn' ? 'প্রমাণসহ প্যাসেজ' : 'Passage with evidence'}>
            <div className="space-y-2">
              {section.parts.map((p) =>
                p.passage ? (
                  <details key={p.id} className="rounded-xl border px-4 py-3" open={focus?.partId === p.id || undefined} data-part={p.id}>
                    <summary className="cursor-pointer text-sm font-medium">
                      {t('tests.passageN', { n: p.number })}
                      <span className="font-normal text-muted-foreground"> · {p.passage.title}</span>
                    </summary>
                    <div className="mt-3">
                      <EvidencePassage part={p} testId={test.id} licenseStatus={test.licenseStatus} items={passageItems.get(p.id) ?? []} focus={focus} onFocus={setFocus} />
                    </div>
                  </details>
                ) : null,
              )}
            </div>
          </Section>
        </div>
      )}

      <Section title={t('tests.answers')}>
        <ol className="divide-y rounded-xl border">
          {result.questions.map((q) => (
            <AnswerRow key={q.questionId} result={q} question={questionsById.get(q.questionId)} skill={section.skill} onShowEvidence={showEvidence} canShow={(section.skill === 'listening' ? transcriptItems : passageItems).get(q.partId)?.some((i) => i.questionId === q.questionId && i.location.kind !== 'unlocated') ?? false} />
          ))}
        </ol>
      </Section>
    </div>
  );
}

function AnswerRow({ result, question, skill, onShowEvidence, canShow }: { result: QuestionResult; question?: Question; skill: 'listening' | 'reading'; onShowEvidence: (f: EvidenceFocus) => void; canShow: boolean }) {
  const { t, locale } = useLocale();
  const code = errorCodeForResult(result, skill, question);
  const codeDef = code ? getErrorCode(code) : undefined;
  const [open, setOpen] = useState(false);
  const explanation = question?.explanation;
  const distractor = result.given && explanation?.distractors?.[result.given];

  return (
    <li>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm hover:bg-muted/50"
      >
        <span
          className={cn(
            'flex size-6 shrink-0 items-center justify-center rounded-full',
            result.correct ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400' : 'bg-destructive/10 text-destructive',
          )}
          aria-label={result.correct ? t('tests.correct') : t('tests.incorrect')}
        >
          {result.correct ? <Check className="size-3.5" /> : <X className="size-3.5" />}
        </span>
        <span className="w-6 font-semibold tabular-nums">{result.number}</span>
        <span className="min-w-0 flex-1 truncate">
          {result.unanswered ? <span className="text-muted-foreground">{t('tests.noAnswer')}</span> : result.given}
          {!result.correct && <span className="text-muted-foreground"> → {displayAnswer(result)}</span>}
        </span>
        {result.nearMiss && <StatusChip tone="warning">{t('tests.spelling')}</StatusChip>}
        {result.overLimit && <StatusChip tone="warning">{t('tests.overLimit')}</StatusChip>}
        <ChevronDown className={cn('size-4 shrink-0 text-muted-foreground transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="space-y-2 px-4 pb-4 pl-[4.25rem] text-sm">
          <p className="text-xs text-muted-foreground">{QUESTION_TYPE_LABELS[result.type]}</p>
          {question?.prompt && <p className="font-medium">{question.prompt}</p>}
          {explanation ? (
            <>
              <p>{explanation.text}</p>
              {explanation.evidence && (
                <blockquote className="border-l-2 border-primary/50 pl-3 text-muted-foreground italic">
                  {explanation.evidence.paragraphId && <span className="not-italic font-semibold">{t('tests.paragraph', { id: explanation.evidence.paragraphId })} · </span>}
                  “{explanation.evidence.quote}”
                </blockquote>
              )}
              {canShow && (
                <Button type="button" variant="outline" size="sm" data-testid="show-evidence" onClick={() => onShowEvidence({ partId: result.partId, questionId: result.questionId })}>
                  {skill === 'listening' ? (locale === 'bn' ? 'ট্রান্সক্রিপ্টে দেখুন' : 'Show in transcript') : locale === 'bn' ? 'প্যাসেজে দেখুন' : 'Show in passage'}
                </Button>
              )}
              {codeDef && locale === 'bn' && (
                <p data-testid="answer-error-bn" data-code={code}>
                  <span className="font-medium">{codeDef.bn}:</span> {codeDef.explainBn}
                </p>
              )}
              {codeDef && locale !== 'bn' && (
                <p data-testid="answer-error-bn" data-code={code} lang="bn">
                  <span className="font-medium">{codeDef.bn}:</span> {codeDef.explainBn}
                </p>
              )}
              {distractor && (
                <p>
                  <span className="font-medium">{t('tests.whyNot', { answer: result.given })}</span> {distractor}
                </p>
              )}
            </>
          ) : (
            <p className="text-muted-foreground">{t('tests.noExplanation')}</p>
          )}
        </div>
      )}
    </li>
  );
}
