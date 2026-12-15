'use client';

import { ArrowRight, CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getErrorCode } from '@/lib/learning/error-codes';
import { Callout, Panel, Section, StatusChip } from '@/components/ds';
import { cn } from '@/lib/utils';
import { RETRYABLE_REASONS, type UnifiedFeedback } from '@/lib/writing-studio/feedback';

const CATEGORY_TONE: Record<string, 'brand' | 'warning' | 'danger' | 'neutral'> = {
  'Task response': 'brand',
  'Task Achievement': 'brand',
  'Task Response': 'brand',
  'Coherence & cohesion': 'warning',
  'Coherence & Cohesion': 'warning',
  Grammar: 'danger',
  'Grammatical Range & Accuracy': 'danger',
  Vocabulary: 'warning',
  'Lexical Resource': 'warning',
  Mechanics: 'neutral',
};

/** Labels for the structured parts of the feedback. The learner's own English stays English; our wording follows the app language. */
const LABELS = {
  en: { evidence: 'From your answer', strength: 'Done well', weakness: 'To improve', why: 'Why it matters', next: 'Next step', errorType: 'Type of mistake' },
  bn: { evidence: 'আপনার লেখা থেকে', strength: 'যা ভালো হয়েছে', weakness: 'যা ঠিক করবেন', why: 'কেন গুরুত্বপূর্ণ', next: 'পরের ধাপ', errorType: 'ভুলের ধরন' },
} as const;

const FALLBACK_COPY: Record<NonNullable<UnifiedFeedback['fallbackReason']>, string> = {
  unauthenticated: "Mino's band needs you to be signed in. Your answer is kept. Below are local checks (word count, linking words, common slips). They are not a band.",
  not_configured: "Mino's AI feedback is not set up on this deployment yet. Below are local checks. They are not a band.",
  rate_limited: "You have used up Mino's feedback requests for now. Your answer is kept, so you can ask again later. Below are local checks, not a band.",
  timeout: 'Mino took too long to respond. Your answer is kept, so you can ask again. Below are local checks, not a band.',
  provider_busy: "Mino's AI model is busy right now. Your answer is kept, so you can ask again in a moment. Below are local checks, not a band.",
  unavailable: "Mino's feedback was not available right now. Your answer is kept, so you can ask again. Below are local checks, not a band.",
  invalid_request: "Mino could not assess this answer. Below are local checks, not a band.",
};

/**
 * Zone D — the Feedback Zone. Shows what the student did right, exactly
 * what to fix and why, then lets them retry rather than handing back a
 * fully rewritten answer (spec §5D, §11). Renders either Mino's real AI
 * assessment or, when that isn't available, this prototype's local checks —
 * both clearly labelled, neither presented as a real IELTS score.
 */
export function FeedbackPanel({
  feedback,
  onRetry,
  onContinue,
  onRetryAssessment,
}: {
  feedback: UnifiedFeedback;
  onRetry: () => void;
  onContinue?: () => void;
  /** Ask Mino to assess the same, unchanged answer again (only offered when the failure may pass). */
  onRetryAssessment?: () => void;
}) {
  const { locale } = useLocale();
  const L = LABELS[locale === 'bn' ? 'bn' : 'en'];
  const canRetryAssessment =
    !!onRetryAssessment && feedback.source === 'local' && !!feedback.fallbackReason && (RETRYABLE_REASONS as readonly string[]).includes(feedback.fallbackReason);
  const isSkillCheck = !!feedback.skillFocus;
  const skillVerdict = isSkillCheck
    ? feedback.mistakes.length === 0
      ? 'Meets the target'
      : feedback.mistakes.length <= 2
        ? 'Close — a few fixes needed'
        : 'Needs more work on this skill'
    : null;

  return (
    <div className="space-y-5">
      {isSkillCheck ? (
        <Callout tone="neutral" icon={Sparkles} title={`Skill check: ${feedback.skillFocus}`}>
          This exercise targets one specific skill, not a complete Task 1 or Task 2 response — so there is no IELTS band
          here, only feedback on {feedback.skillFocus?.toLowerCase()}.{' '}
          {feedback.source === 'ai'
            ? "This is Mino's AI looking specifically at this skill — a targeted estimate, with the same limitations as any AI judgement, not a certified result."
            : "This is this prototype's local automated checker (word count and simple text patterns) — it cannot reliably judge meaning (such as paraphrasing accuracy, which features matter, or whether a comparison is correct). That needs Mino's AI, so treat this as a partial, not a complete, assessment of the skill."}
        </Callout>
      ) : feedback.source === 'ai' ? (
        <Callout tone="neutral" icon={Sparkles} title="Mino's assessment — an estimate, not a real IELTS score">
          Mino judged this answer against the public IELTS criteria. The band below is a practice estimate from an AI
          model, never an official examiner's result.
        </Callout>
      ) : (
        <div data-testid="feedback-unavailable" data-reason={feedback.fallbackReason ?? 'local'}>
        <Callout tone="warning" icon={Sparkles} title="Not assessed by Mino: no band">
          {feedback.fallbackReason ? FALLBACK_COPY[feedback.fallbackReason] : 'These checks run locally in your browser: word count, linking words, a clear position, and a few common grammar slips. They are not a band.'}
        </Callout>
        </div>
      )}

      {canRetryAssessment && (
        <Button onClick={onRetryAssessment} data-testid="retry-assessment" className="w-full sm:w-auto">
          <RotateCcw /> Ask Mino to assess this answer again
        </Button>
      )}

      <Panel className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">{isSkillCheck ? 'Skill check result' : feedback.source === 'ai' ? "Mino's estimated band" : 'Band'}</p>
          <p className={cn('font-semibold', isSkillCheck ? 'text-lg' : 'text-2xl')} data-testid="feedback-band">{isSkillCheck ? skillVerdict : feedback.band !== null ? feedback.band.toFixed(1) : 'Not assessed'}</p>
        </div>
        {/* A skillFocus drill's word count is a guideline, not a hard minimum (the AI/local
            checks below never penalise it) — so the chip must never warn purely for being
            short, and shows the actual count without implying a pass/fail threshold. */}
        <StatusChip tone={isSkillCheck ? 'neutral' : feedback.meetsLength ? 'success' : 'warning'}>
          {isSkillCheck ? `${feedback.wordCount} words` : `${feedback.wordCount}/${feedback.minWords} words`}
        </StatusChip>
      </Panel>

      {!isSkillCheck && feedback.criteria && feedback.criteria.length > 0 && (
        <Section title="By criterion" variant="label">
          <div className="grid gap-2 sm:grid-cols-2">
            {feedback.criteria.map((c) => (
              <Panel key={c.criterion} className="space-y-1 p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium">{c.criterion}</p>
                  <span className="text-sm font-semibold tabular-nums">{c.band !== null ? c.band.toFixed(1) : '—'}</span>
                </div>
                {c.comment && <p className="text-xs text-muted-foreground">{c.comment}</p>}
                {c.evidence && (
                  <p className="text-xs" data-testid="criterion-evidence">
                    <span className="font-medium">{L.evidence}: </span>
                    <span lang="en" className="rounded bg-muted px-1 py-0.5">“{c.evidence}”</span>
                  </p>
                )}
                {(['strength', 'weakness', 'why', 'next'] as const).map((k) =>
                  c[k] ? (
                    <p key={k} className="text-xs" data-testid={`criterion-${k}`}>
                      <span className="font-medium">{L[k]}: </span>
                      <span className="text-muted-foreground">{c[k]}</span>
                    </p>
                  ) : null,
                )}
              </Panel>
            ))}
          </div>
        </Section>
      )}

      {feedback.strengths.length > 0 && (
        <Section title="What you did well" variant="label">
          <ul className="space-y-2">
            {feedback.strengths.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {feedback.mistakes.length > 0 && (
        <Section title="Fix these" variant="label">
          <div className="space-y-2.5">
            {feedback.mistakes.map((m, i) => (
              <Panel key={i} className="space-y-1.5 p-3.5">
                {m.category && (
                  <div className="flex items-center justify-between gap-2">
                    <StatusChip tone={CATEGORY_TONE[m.category] ?? 'neutral'}>{m.category}</StatusChip>
                  </div>
                )}
                <p className="text-sm" lang="en">
                  <span className="rounded bg-destructive-soft px-1 py-0.5 line-through decoration-destructive/60">{m.quote}</span>{' '}
                  <ArrowRight className="inline size-3.5 text-muted-foreground" /> <span className="font-medium">{m.fix}</span>
                </p>
                <p className="text-sm text-muted-foreground">{m.why}</p>
                {m.code && getErrorCode(m.code) && (
                  <p className="text-xs" data-testid="mistake-code" data-code={m.code}>
                    <span className="font-medium">{L.errorType}: </span>
                    {getErrorCode(m.code)!.bn}
                    <span className="block text-muted-foreground">{getErrorCode(m.code)!.explainBn}</span>
                  </p>
                )}
              </Panel>
            ))}
          </div>
        </Section>
      )}

      {feedback.betterSentences && feedback.betterSentences.length > 0 && (
        <Section title="Better ways to say it" variant="label">
          <div className="space-y-2.5">
            {feedback.betterSentences.map((b, i) => (
              <Panel key={i} className="space-y-1 p-3.5 text-sm" lang="en">
                <p className="text-muted-foreground line-through decoration-muted-foreground/50">{b.original}</p>
                <p className="font-medium">{b.improved}</p>
              </Panel>
            ))}
          </div>
        </Section>
      )}

      {feedback.vocabulary && feedback.vocabulary.length > 0 && (
        <Section title="Vocabulary to try" variant="label">
          <div className="space-y-2">
            {feedback.vocabulary.map((v, i) => (
              <p key={i} className="text-sm">
                <span className="font-medium" lang="en">{v.word}</span> — <span className="text-muted-foreground">{v.tip}</span>
              </p>
            ))}
          </div>
        </Section>
      )}

      {feedback.suggestions.length > 0 && (
        <Section title="Worth trying" variant="label">
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            {feedback.suggestions.map((s, i) => (
              <li key={i}>→ {s}</li>
            ))}
          </ul>
        </Section>
      )}

      <div className={cn('flex flex-col gap-2 sm:flex-row', onContinue && 'sm:justify-between')}>
        <Button variant="outline" onClick={onRetry}>
          <RotateCcw /> Rewrite and try again
        </Button>
        {onContinue && (
          <Button onClick={onContinue}>
            Continue <ArrowRight />
          </Button>
        )}
      </div>
    </div>
  );
}
