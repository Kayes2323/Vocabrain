'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { BookText, BrainCircuit, CheckCircle2, Mic, PenLine, Square, TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Callout, EmptyState, PageHeader, Panel, ProgressBar, ScreenSkeleton, StatusChip, type Tone } from '@/components/ds';
import { MinoCoachMascot } from '@/components/mino/MinoCoachMascot';
import { useSpeechRecognition } from '@/components/practice/useSpeechRecognition';
import { useAuth } from '@/components/providers/AuthProvider';
import { useBrain } from '@/components/providers/BrainProvider';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useProfile } from '@/components/providers/ProfileProvider';
import { wordMission } from '@/lib/ai/client';
import type { MinoErrorCode } from '@/lib/ai/types';
import {
  MISSION_MIN_WORDS,
  MISSION_PREP_SECONDS,
  MISSION_SPEAKING_MIN_CHECK,
  MISSION_SPEAKING_MIN_WORDS,
  MISSION_SPEAK_SECONDS,
  MISSION_WRITING_MIN_WORDS,
  fallbackTask,
  markActivityDone,
  pickMissionWords,
  recommendedSkill,
  toMissionWord,
  wordsPresent,
} from '@/lib/engine';
import type { MissionFeedback, MissionSkill, MissionTask, MissionWordInput, WordVerdict } from '@/lib/mission/types';
import { cn } from '@/lib/utils';

type Phase = 'choose' | 'task' | 'do' | 'checking' | 'result';
type SpeakStep = 'ready' | 'prep' | 'speak' | 'finishing' | 'little' | 'edit';

const VERDICT_TONE: Record<WordVerdict, Tone> = { natural: 'success', slip: 'warning', wrong: 'danger', missing: 'neutral' };
const clock = (s: number) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.max(0, s) % 60).padStart(2, '0')}`;
const wordCount = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

/**
 * Word Mission: the daily step that turns remembered words into words the student can use. Mino picks five words, sets a
 * short story task (a Writing paragraph, or a Speaking Part 2 talk with real prep and speaking timers), then checks how each
 * word was used and gives IELTS-style practice feedback. Every word used correctly counts towards its mastery.
 */
export function WordMission() {
  const params = useSearchParams();
  const { t, locale, n } = useLocale();
  const brain = useBrain();
  const { user, isGuest } = useAuth();
  const { updateProfile } = useProfile();
  const speech = useSpeechRecognition('en-US', { keepAlive: true });

  const [phase, setPhase] = useState<Phase>('choose');
  const [skill, setSkill] = useState<MissionSkill>('writing');
  const [words, setWords] = useState<MissionWordInput[]>([]);
  const [task, setTask] = useState<MissionTask | null>(null);
  const [text, setText] = useState('');
  const [error, setError] = useState<MinoErrorCode | null>(null);
  const [result, setResult] = useState<MissionFeedback | null>(null);
  const [savedCount, setSavedCount] = useState(0);
  const [slow, setSlow] = useState(false);
  // Speaking
  const [step, setStep] = useState<SpeakStep>('ready');
  const [seconds, setSeconds] = useState(0);
  const spokenSeconds = useRef(0);
  // Which words were already counted in this mission: checking again after a fix never counts a word twice.
  const countedLemmas = useRef(new Set<string>());
  const triedLemmas = useRef(new Set<string>());
  const transcriptRef = useRef('');

  const focusId = params.get('word');
  const wanted = params.get('skill');
  const recommended = useMemo(() => recommendedSkill(brain.words), [brain.words]);
  const preview = useMemo(() => pickMissionWords(brain.words, recommended, focusId).map(toMissionWord), [brain.words, recommended, focusId]);

  // Opened from a word's page with ?skill=: go straight to that mission once.
  const autoStarted = useRef(false);
  useEffect(() => {
    if (autoStarted.current || brain.loading || (wanted !== 'writing' && wanted !== 'speaking')) return;
    if (brain.words.length < MISSION_MIN_WORDS || isGuest || !user) return;
    autoStarted.current = true;
    void start(wanted);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [brain.loading, brain.words.length, wanted, isGuest, user]);

  // Speaking timers: preparation counts down, speaking counts up to the limit.
  useEffect(() => {
    if (phase !== 'do' || skill !== 'speaking' || (step !== 'prep' && step !== 'speak')) return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [phase, skill, step]);
  useEffect(() => {
    if (step === 'prep' && seconds >= MISSION_PREP_SECONDS) beginSpeaking();
    if (step === 'speak' && seconds >= MISSION_SPEAK_SECONDS) finishSpeaking();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seconds, step]);
  // Speech-to-text feeds the answer while the student speaks, and for a moment after they stop (the last words arrive late).
  useEffect(() => {
    transcriptRef.current = speech.transcript;
    if (skill === 'speaking' && (step === 'speak' || step === 'finishing')) setText(speech.transcript);
  }, [speech.transcript, skill, step]);
  // After "finish", give the speech service a moment to deliver the last words, then check automatically.
  useEffect(() => {
    if (phase !== 'do' || skill !== 'speaking' || step !== 'finishing') return;
    const id = window.setTimeout(() => {
      const heard = (transcriptRef.current || text).trim();
      setText(heard);
      if (wordCount(heard) >= MISSION_SPEAKING_MIN_CHECK) void submit(heard);
      else setStep('little');
    }, 1500);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, skill, step]);
  // "Checking" can take a while: say so after a few seconds.
  useEffect(() => {
    if (phase !== 'checking') return setSlow(false);
    const id = window.setTimeout(() => setSlow(true), 6000);
    return () => window.clearTimeout(id);
  }, [phase]);

  if (brain.loading) return <ScreenSkeleton />;

  const header = <PageHeader title={t('mission.title')} subtitle={t('mission.subtitle')} backHref="/ielts/vocabulary/notebook" backLabel={t('brain.title')} />;

  if (brain.words.length < MISSION_MIN_WORDS) {
    return (
      <div className="max-w-2xl space-y-6">
        {header}
        <EmptyState
          icon={BrainCircuit}
          title={t('mission.notEnough.title')}
          description={t('mission.notEnough.body')}
          action={
            <Button asChild>
              <Link href="/ielts/reading">
                <BookText /> {t('mission.notEnough.cta')}
              </Link>
            </Button>
          }
        />
      </div>
    );
  }

  if (isGuest || !user) {
    return (
      <div className="max-w-2xl space-y-6">
        {header}
        <EmptyState
          icon={BrainCircuit}
          title={t('mission.signIn.title')}
          description={t('mission.signIn.body')}
          action={
            <Button asChild variant="outline">
              <Link href="/practice/speaking">{t('mission.signIn.practice')}</Link>
            </Button>
          }
        />
      </div>
    );
  }

  const reset = () => {
    speech.stop();
    speech.setTranscript('');
    setPhase('choose');
    setTask(null);
    setText('');
    setError(null);
    setResult(null);
    setStep('ready');
    setSeconds(0);
    countedLemmas.current = new Set();
    triedLemmas.current = new Set();
  };

  async function start(chosen: MissionSkill) {
    const picked = pickMissionWords(brain.words, chosen, focusId).map(toMissionWord);
    setSkill(chosen);
    setWords(picked);
    setText('');
    setError(null);
    setResult(null);
    setStep('ready');
    setSeconds(0);
    countedLemmas.current = new Set();
    triedLemmas.current = new Set();
    setPhase('task');
    // Mino writes the task in one small, fast call. If it cannot, a fixed exam-style task is used, so the student is never stuck.
    const res = await wordMission<'task'>({ kind: 'task', skill: chosen, words: picked, language: locale }, 9000);
    setTask(res.ok && res.kind === 'task' ? res.task : fallbackTask(chosen, picked));
    setPhase('do');
  }

  function beginSpeaking() {
    setSeconds(0);
    setStep('speak');
    speech.start();
  }
  function finishSpeaking() {
    speech.stop();
    spokenSeconds.current = Math.min(MISSION_SPEAK_SECONDS, seconds);
    // Mino checks automatically once the last words have arrived (see the effect above).
    setStep('finishing');
  }
  function recordAgain() {
    speech.stop();
    speech.setTranscript('');
    setText('');
    setError(null);
    setResult(null);
    setSeconds(0);
    setStep('prep');
    setPhase('do');
  }
  function fixAndCheckAgain() {
    setError(null);
    setStep('edit');
    setPhase('do');
  }

  const minWords = skill === 'writing' ? MISSION_WRITING_MIN_WORDS : MISSION_SPEAKING_MIN_WORDS;
  const enough = wordCount(text) >= minWords;

  async function submit(answer: string = text) {
    if (!task) return;
    setError(null);
    setPhase('checking');
    const res = await wordMission<'assess'>(
      { kind: 'assess', skill, words, task, text: answer, seconds: skill === 'speaking' ? Math.max(spokenSeconds.current, 1) : undefined, language: locale },
      50_000,
    );
    if (!res.ok || res.kind !== 'assess') {
      setError(res.ok ? 'unavailable' : res.error);
      // Speaking: back to the answer (never to "finishing", which would check again by itself), with a retry button.
      if (skill === 'speaking') setStep('edit');
      setPhase('do');
      return;
    }
    setResult(res.feedback);
    setPhase('result');
    // Each word used is recorded in the Brain: only a natural use counts towards mastery, and a word counts once per mission.
    const counted = countedLemmas.current;
    const tried = triedLemmas.current;
    for (const w of res.feedback.words) {
      const id = brain.words.find((b) => b.lemma === w.lemma)?.id;
      if (!id || w.verdict === 'missing') continue;
      const natural = w.verdict === 'natural';
      if (natural ? counted.has(w.lemma) : tried.has(w.lemma) || counted.has(w.lemma)) continue;
      tried.add(w.lemma);
      if (natural) counted.add(w.lemma);
      await brain.recordUsage(id, { mode: skill, text: (w.quote ?? answer).slice(0, 600), correct: natural, feedback: [] });
    }
    setSavedCount(counted.size);
    updateProfile((p) => markActivityDone(p, skill));
  }

  const used = wordsPresent(text, words);
  const wordChips = (
    <div className="space-y-2" data-testid="mission-words">
      <p className="text-sm font-medium text-muted-foreground">{t('mission.useWords')}</p>
      <ul className="flex flex-wrap gap-2">
        {words.map((w) => (
          <li
            key={w.lemma}
            title={w.meaning}
            data-used={used[w.lemma] ? '1' : '0'}
            className={cn('inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium', used[w.lemma] ? 'border-transparent bg-success-soft text-success' : 'bg-card')}
          >
            {used[w.lemma] && <CheckCircle2 className="size-3.5" aria-hidden />}
            <span lang="en">{w.word}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  // ------------------------------------------------------------ choose
  if (phase === 'choose') {
    const skills: MissionSkill[] = [recommended, recommended === 'writing' ? 'speaking' : 'writing'];
    return (
      <div className="max-w-2xl space-y-6" data-testid="mission-choose">
        {header}
        <Panel variant="brand" className="space-y-4">
          <div className="flex items-center gap-3">
            <MinoCoachMascot size="sm" pose="idle" className="shrink-0" />
            <p className="text-[15px] text-foreground/85">{t('mission.startHint')}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{t('mission.todayWords')}</p>
            <ul className="flex flex-wrap gap-2">
              {preview.map((w) => (
                <li key={w.lemma} className="rounded-full border bg-card px-3 py-1.5 text-sm font-medium" lang="en">
                  {w.word}
                </li>
              ))}
            </ul>
          </div>
        </Panel>
        <div className="grid gap-3">
          {skills.map((s, i) => {
            const Icon = s === 'writing' ? PenLine : Mic;
            const pool = pickMissionWords(brain.words, s, focusId);
            const missing = pool.filter((w) => (s === 'writing' ? w.writingUsageCount : w.speakingUsageCount) === 0).length;
            return (
              <button
                key={s}
                type="button"
                onClick={() => void start(s)}
                data-testid={`mission-start-${s}`}
                className={cn('flex items-start gap-3 rounded-2xl border bg-card p-4 text-left transition-colors hover:bg-muted/50 active:scale-[0.99]', i === 0 && 'border-brand/30')}
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1 space-y-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-[16px] font-semibold">{t(`mission.skills.${s}.title`)}</span>
                    {i === 0 && <StatusChip tone="brand">{t('mission.skills.recommended')}</StatusChip>}
                  </span>
                  <span className="block text-sm text-muted-foreground">{t(`mission.skills.${s}.body`)}</span>
                  {missing > 0 && <span className="block text-xs text-muted-foreground">{t('mission.skills.missing', { n: n(missing), skill: t(`mission.skills.skillNames.${s}`) })}</span>}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------ task is being written
  if (phase === 'task') {
    return (
      <div className="flex min-h-[60vh] max-w-2xl flex-col items-center justify-center gap-4 text-center" role="status" data-testid="mission-task-loading">
        <MinoCoachMascot size="md" pose="thinking" />
        <p className="text-[15px] text-muted-foreground">{t('mission.preparing')}</p>
      </div>
    );
  }

  // ------------------------------------------------------------ checking
  if (phase === 'checking') {
    return (
      <div className="flex min-h-[60vh] max-w-2xl flex-col items-center justify-center gap-4 text-center" role="status" data-testid="mission-checking">
        <MinoCoachMascot size="md" pose={skill === 'writing' ? 'writing' : 'thinking'} />
        <p className="text-[15px] font-medium">{t('mission.checking')}</p>
        {slow && <p className="text-sm text-muted-foreground">{t('mission.checkingSlow')}</p>}
      </div>
    );
  }

  // ------------------------------------------------------------ result
  if (phase === 'result' && result) {
    const other: MissionSkill = skill === 'writing' ? 'speaking' : 'writing';
    return (
      <div className="max-w-2xl space-y-6" data-testid="mission-result">
        <PageHeader title={t('mission.result.title')} subtitle={t('mission.result.estimate')} backHref="/ielts/vocabulary/notebook" backLabel={t('brain.title')} />

        <Panel variant="brand" className="flex items-center gap-4">
          <MinoCoachMascot size="sm" pose={(result.overall ?? 0) >= 6 ? 'success' : 'encouraging'} className="shrink-0" />
          <div>
            <p className="text-sm text-muted-foreground">{t('mission.result.overall')}</p>
            <p className="text-4xl font-semibold tracking-tight tabular-nums" data-testid="mission-band">
              {result.overall === null ? '–' : result.overall.toFixed(1)}
            </p>
          </div>
        </Panel>

        {skill === 'speaking' && (
          <Panel className="space-y-3" data-testid="mission-heard">
            <h2 className="text-base font-semibold">{t('mission.result.heard.title')}</h2>
            <p className="text-[15px] text-muted-foreground" lang="en" data-testid="mission-heard-text">
              “{text}”
            </p>
            <p className="text-sm text-muted-foreground">{t('mission.result.heard.body')}</p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button variant="outline" onClick={fixAndCheckAgain} data-testid="mission-fix-check">
                {t('mission.result.heard.edit')}
              </Button>
              <Button variant="outline" onClick={recordAgain}>
                <Mic /> {t('mission.speak.again')}
              </Button>
            </div>
          </Panel>
        )}

        <section className="space-y-3" data-testid="mission-word-results">
          <h2 className="text-lg font-semibold">{t('mission.result.words')}</h2>
          <ul className="space-y-2">
            {result.words.map((w) => (
              <li key={w.lemma} className="space-y-1.5 rounded-2xl border bg-card px-4 py-3" data-verdict={w.verdict} data-word={w.lemma}>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[17px] font-semibold" lang="en">
                    {w.word}
                  </span>
                  <StatusChip tone={VERDICT_TONE[w.verdict]}>{t(`mission.result.verdict.${w.verdict}`)}</StatusChip>
                </div>
                {w.quote && (
                  <p className="text-sm text-muted-foreground" lang="en">
                    “{w.quote}”
                  </p>
                )}
                {w.note && <p className="text-[15px]">{w.note}</p>}
              </li>
            ))}
          </ul>
          <p className="flex items-start gap-2 rounded-xl bg-muted/60 px-3 py-2.5 text-sm" data-testid="mission-saved">
            <BrainCircuit className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
            {savedCount > 0 ? t('mission.result.saved', { n: n(savedCount) }) : t('mission.result.savedNone')}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold">{t('mission.result.criteria')}</h2>
          <ul className="space-y-3">
            {result.criteria.map((c) => (
              <li key={c.criterion} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-medium">{c.criterion}</span>
                  <span className="font-semibold tabular-nums">{c.band === null ? '–' : c.band.toFixed(1)}</span>
                </div>
                <ProgressBar value={((c.band ?? 0) / 9) * 100} label={c.criterion} />
                {c.comment && <p className="text-sm text-muted-foreground">{c.comment}</p>}
              </li>
            ))}
          </ul>
          {result.skill === 'speaking' && result.metrics.seconds !== undefined && (
            <Panel className="space-y-1" data-testid="mission-pace">
              <p className="text-sm font-medium text-muted-foreground">{t('mission.result.pace')}</p>
              <p className="text-[15px] tabular-nums">
                {result.metrics.wpm !== undefined && <>{t('mission.result.wpm', { n: n(result.metrics.wpm) })} · </>}
                {t('mission.result.time', { n: n(result.metrics.seconds ?? 0) })} · {t('mission.wordCount', { n: n(result.metrics.words) })}
              </p>
              {result.metrics.wpm === undefined && <p className="text-sm text-muted-foreground">{t('mission.result.paceShort')}</p>}
              {(result.metrics.fillers ?? 0) > 0 && <p className="text-sm text-muted-foreground">{t('mission.result.fillers', { n: n(result.metrics.fillers ?? 0) })}</p>}
            </Panel>
          )}
        </section>

        {result.strengths.length > 0 && (
          <section className="space-y-2">
            <h2 className="text-lg font-semibold">{t('mission.result.strengths')}</h2>
            <ul className="space-y-1.5">
              {result.strengths.map((s) => (
                <li key={s} className="flex items-start gap-2 text-[15px]">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden /> {s}
                </li>
              ))}
            </ul>
          </section>
        )}

        {result.mistakes.length > 0 && (
          <section className="space-y-2">
            <h2 className="text-lg font-semibold">{t('mission.result.mistakes')}</h2>
            <ul className="space-y-2">
              {result.mistakes.map((m) => (
                <li key={m.quote} className="space-y-1 rounded-2xl border bg-card px-4 py-3 text-[15px]">
                  <p className="text-muted-foreground line-through" lang="en">
                    {m.quote}
                  </p>
                  <p className="font-medium" lang="en">
                    {m.fix}
                  </p>
                  <p className="text-sm text-muted-foreground">{m.why}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {result.better && (
          <section className="space-y-2">
            <h2 className="text-lg font-semibold">{t('mission.result.better')}</h2>
            <Panel className="space-y-2 text-[15px]">
              <p className="text-sm text-muted-foreground">{t(skill === 'speaking' ? 'mission.result.yoursSpoken' : 'mission.result.yours')}</p>
              <p lang="en">{result.better.original}</p>
              <p className="text-sm text-muted-foreground">{t('mission.result.improved')}</p>
              <p className="font-medium" lang="en">
                {result.better.improved}
              </p>
            </Panel>
          </section>
        )}

        {result.next && (
          <Panel variant="brand" className="space-y-1">
            <p className="text-sm font-medium text-brand">{t('mission.result.next')}</p>
            <p className="text-[15px]">{result.next}</p>
          </Panel>
        )}

        <ul className="space-y-1 text-xs text-muted-foreground" data-testid="mission-limits">
          {result.notes.map((k) => (
            <li key={k}>{t(`mission.result.limits.${k}`)}</li>
          ))}
        </ul>

        <div className="flex flex-col gap-2 sm:flex-row">
          <Button size="lg" onClick={() => void start(other)} data-testid="mission-other">
            {t(`mission.result.other.${skill}`)}
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/ielts/vocabulary/notebook">{t('mission.result.back')}</Link>
          </Button>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------ do the task
  return (
    <div className="max-w-2xl space-y-6" data-testid="mission-do" data-skill={skill}>
      {header}

      <Panel className="space-y-3" data-testid="mission-task">
        <p className="text-sm font-medium text-brand">{t('mission.yourTask')}</p>
        <p className="text-lg leading-snug font-medium text-balance" lang="en">
          {task?.instruction}
        </p>
        {skill === 'speaking' && task && task.points.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-sm text-muted-foreground">{t('mission.youShouldSay')}</p>
            <ul className="list-disc space-y-1 pl-5 text-[15px]" lang="en">
              {task.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        )}
      </Panel>

      {wordChips}

      {error && (
        <Callout tone="warning" icon={TriangleAlert}>
          <span role="alert" data-testid="mission-error">
            {t(`mission.error.${error === 'not_configured' || error === 'provider_busy' || error === 'unauthenticated' ? 'unavailable' : error}`)}
          </span>
        </Callout>
      )}

      {skill === 'writing' && (
        <div className="space-y-3">
          <Textarea rows={9} lang="en" value={text} onChange={(e) => setText(e.target.value)} placeholder={t('mission.write.placeholder')} aria-label={t('mission.yourTask')} className="rounded-xl bg-card text-base" data-testid="mission-text" />
          <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
            <span className="tabular-nums" data-testid="mission-count">
              {t('mission.wordCount', { n: n(wordCount(text)) })}
            </span>
            {!enough && wordCount(text) > 0 && <span>{t('mission.write.minHint', { n: n(minWords) })}</span>}
          </div>
          <Button size="lg" className="w-full" disabled={!enough} onClick={() => void submit()} data-testid="mission-submit">
            {error ? t('mission.error.retry') : t('mission.write.submit')}
          </Button>
        </div>
      )}

      {skill === 'speaking' && (
        <div className="space-y-4">
          {step === 'ready' && (
            <Button size="lg" className="w-full" onClick={() => { setSeconds(0); setStep('prep'); }} data-testid="mission-prep-start">
              {t('mission.speak.startPrep')}
            </Button>
          )}

          {step === 'prep' && (
            <div className="space-y-3 text-center" data-testid="mission-prep">
              <p className="text-sm text-muted-foreground">{t('mission.speak.prepBody')}</p>
              <p className="text-4xl font-semibold tabular-nums" role="timer" aria-label={t('mission.speak.prepTitle')}>
                {clock(MISSION_PREP_SECONDS - seconds)}
              </p>
              <Button size="lg" className="w-full" onClick={beginSpeaking} data-testid="mission-speak-now">
                {t('mission.speak.startNow')}
              </Button>
            </div>
          )}

          {step === 'speak' && (
            <div className="flex flex-col items-center gap-3 py-2" data-testid="mission-speaking">
              <p className="text-3xl font-semibold tabular-nums" role="timer" aria-label={t('mission.speak.speaking')}>
                {clock(seconds)} <span className="text-base font-normal text-muted-foreground">/ {clock(MISSION_SPEAK_SECONDS)}</span>
              </p>
              {speech.supported ? (
                <button
                  type="button"
                  onClick={finishSpeaking}
                  aria-label={t('mission.speak.stop')}
                  className="flex size-20 animate-pulse items-center justify-center rounded-full bg-destructive text-white shadow-md active:scale-95"
                  data-testid="mission-stop"
                >
                  <Square className="size-7" />
                </button>
              ) : (
                <Button variant="outline" onClick={finishSpeaking} data-testid="mission-stop">
                  {t('mission.speak.stop')}
                </Button>
              )}
              <p className="text-sm text-muted-foreground">{speech.supported ? t('mission.speak.tap') : t('mission.speak.noMic')}</p>
              {!speech.supported && (
                <Textarea rows={6} lang="en" value={text} onChange={(e) => setText(e.target.value)} aria-label={t('mission.speak.transcript')} className="rounded-xl bg-card text-base" data-testid="mission-text" />
              )}
              {speech.error && <Callout tone="warning">{t(speech.error === 'permission' ? 'practice.micPermission' : 'practice.micFailed')}</Callout>}
            </div>
          )}

          {step === 'finishing' && (
            <div className="flex flex-col items-center gap-3 py-6 text-center" role="status" data-testid="mission-finishing">
              <MinoCoachMascot size="md" pose="thinking" />
              <p className="text-[15px] text-muted-foreground">{t('mission.speak.finishing')}</p>
            </div>
          )}

          {step === 'little' && (
            <div className="space-y-4" data-testid="mission-little">
              <Callout tone="warning" icon={TriangleAlert}>
                <span className="space-y-1">
                  <span className="block font-medium">{t('mission.speak.little.title', { n: n(wordCount(text)) })}</span>
                  <span className="block">{t('mission.speak.little.body')}</span>
                </span>
              </Callout>
              {text.trim() && (
                <p className="rounded-xl border bg-card px-4 py-3 text-[15px] text-muted-foreground" lang="en">
                  “{text}”
                </p>
              )}
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button size="lg" className="flex-1" onClick={recordAgain} data-testid="mission-record-again">
                  <Mic /> {t('mission.speak.again')}
                </Button>
                <Button size="lg" variant="outline" className="flex-1" onClick={() => setStep('edit')} data-testid="mission-fix">
                  {t('mission.speak.little.edit')}
                </Button>
              </div>
            </div>
          )}

          {step === 'edit' && (
            <div className="space-y-3" data-testid="mission-edit">
              <p className="text-sm text-muted-foreground">{t('mission.speak.editHint')}</p>
              <Textarea rows={7} lang="en" value={text} onChange={(e) => setText(e.target.value)} aria-label={t('mission.speak.editHint')} className="rounded-xl bg-card text-base" data-testid="mission-text" />
              <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
                <span className="tabular-nums">{t('mission.wordCount', { n: n(wordCount(text)) })}</span>
                {wordCount(text) < MISSION_SPEAKING_MIN_CHECK && <span>{t('mission.speak.minHint', { n: n(MISSION_SPEAKING_MIN_CHECK) })}</span>}
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button size="lg" className="flex-1" disabled={wordCount(text) < MISSION_SPEAKING_MIN_CHECK} onClick={() => void submit(text)} data-testid="mission-submit">
                  {error ? t('mission.error.retry') : t('mission.speak.submit')}
                </Button>
                <Button size="lg" variant="outline" onClick={recordAgain}>
                  <Mic /> {t('mission.speak.again')}
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="pt-2">
        <Button variant="ghost" className="text-muted-foreground" onClick={reset}>
          {t('common.back')}
        </Button>
      </div>
    </div>
  );
}
