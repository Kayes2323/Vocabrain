'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mic, Square, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Callout, Panel, ProgressBar, ScreenSkeleton } from '@/components/ds';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useSpeechRecognition } from '@/components/practice/useSpeechRecognition';
import { examinerLines, examinerScript, goTo, setResponse, submit, type PracticeTest, type ProductiveFeedback, type SpeakingSection, type TestSession } from '@/lib/ielts';
import { cn } from '@/lib/utils';
import { ExaminerSpeaking } from './ExaminerSpeaking';
import { ExaminerVoicePicker, useExaminerVoices } from './ExaminerVoicePicker';
import { examinerSupported } from './examinerVoice';
import { FeedbackView, useAssessment } from './FeedbackView';
import { formatClock } from './labels';
import { TestIntro } from './TestIntro';
import { useFullMock } from './useFullMock';
import { useTestSession } from './useTestSession';

interface Step {
  key: string;
  part: 1 | 2 | 3;
  topic: string;
  question: string;
  cueCard?: { task: string; points: string[]; closing?: string };
  prepSeconds: number;
  limitSeconds: number;
}

/** Longest answer allowed per part before recording stops by itself. */
const LIMITS = { 1: 60, 2: 120, 3: 90 } as const;

function stepsFor(section: SpeakingSection): Step[] {
  return section.parts.flatMap((p): Step[] =>
    p.cueCard
      ? [{ key: `${p.id}-0`, part: p.part, topic: p.topic, question: p.cueCard.task, cueCard: p.cueCard, prepSeconds: p.prepSeconds ?? 60, limitSeconds: p.speakSeconds ?? LIMITS[2] }]
      : p.questions.map((q, i) => ({ key: `${p.id}-${i}`, part: p.part, topic: p.topic, question: q, prepSeconds: 0, limitSeconds: LIMITS[p.part] })),
  );
}

type Mode = 'examiner' | 'practice';
const MODE_KEY = 'vocabbrain:speakingMode';

/**
 * Examiner mode runs like the real test (voice, no buttons between questions);
 * practice mode is the tap-through version. Examiner is the default wherever the
 * browser can speak, listen and hear, and practice is the fallback everywhere else.
 */
function useSpeakingMode() {
  const [supported, setSupported] = useState<boolean | undefined>(undefined);
  const [choice, setChoice] = useState<Mode | undefined>(undefined);
  useEffect(() => {
    setSupported(examinerSupported());
    try {
      const saved = window.localStorage.getItem(MODE_KEY);
      if (saved === 'examiner' || saved === 'practice') setChoice(saved);
    } catch {
      // Storage blocked: the default applies.
    }
  }, []);
  const mode: Mode = supported && choice !== 'practice' ? 'examiner' : 'practice';
  const choose = (m: Mode) => {
    setChoice(m);
    try {
      window.localStorage.setItem(MODE_KEY, m);
    } catch {
      // Not saved; the choice still applies for this visit.
    }
  };
  return { supported, mode, choose };
}

function ModePicker({ supported, mode, onChoose }: { supported: boolean | undefined; mode: Mode; onChoose: (m: Mode) => void }) {
  const { t } = useLocale();
  if (supported === undefined) return null;
  if (!supported) return <Callout tone="warning">{t('tests.speaking.examiner.unsupported')}</Callout>;
  return (
    <div className="space-y-2" data-testid="speaking-mode">
      <div role="radiogroup" aria-label={t('tests.speaking.examiner.modeLabel')} className="grid grid-cols-2 gap-1 rounded-xl bg-muted p-1">
        {(['examiner', 'practice'] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={mode === m}
            data-mode={m}
            onClick={() => onChoose(m)}
            className={cn('h-10 rounded-lg px-2 text-[13px] font-medium transition-colors', mode === m ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground')}
          >
            {t(`tests.speaking.examiner.mode.${m}`)}
          </button>
        ))}
      </div>
      <p className="px-1 text-xs text-muted-foreground">{t(`tests.speaking.examiner.modeHint.${mode}`)}</p>
    </div>
  );
}

export function SpeakingRunner({ test }: { test: PracticeTest }) {
  const section = test.sections.speaking as SpeakingSection;
  const steps = useMemo(() => stepsFor(section), [section]);
  const { t } = useLocale();
  const { session, setSession, resumable, start, retry, save, saveFinal } = useTestSession(test, 'speaking');
  const onFeedback = useCallback((feedback: ProductiveFeedback) => setSession((s) => (s ? { ...s, feedback } : s)), [setSession]);
  const { state, retry: retryAssessment } = useAssessment(session, onFeedback);
  const { supported, mode, choose } = useSpeakingMode();
  // The student gave up on the voice examiner part-way (or at the check): carry on by tapping and typing.
  const [typing, setTyping] = useState(false);
  const script = useMemo(() => examinerScript(section), [section]);
  const lines = useMemo(() => examinerLines(script), [script]);
  const voices = useExaminerVoices(lines);

  if (!session) {
    if (resumable === undefined) return <ScreenSkeleton />;
    return (
      <TestIntro
        test={test}
        skill="speaking"
        stats={[
          [t('tests.speaking.parts'), String(section.parts.length)],
          [t('tests.speaking.questions'), String(steps.length)],
          [t('tests.speaking.length'), t('common.minutes', { n: 11 })],
        ]}
        bullets={[t(mode === 'examiner' ? 'tests.speaking.examiner.introFlow' : 'tests.speaking.introFlow'), t('tests.speaking.introPrivacy')]}
        extra={
          <div className="space-y-4">
            <ModePicker supported={supported} mode={mode} onChoose={choose} />
            {supported && mode === 'examiner' && <ExaminerVoicePicker voices={voices.available} voice={voices.voice} sample={script.opening[0]} onChoose={voices.choose} />}
          </div>
        }
        resumable={resumable}
        onStart={(existing) => {
          setTyping(false);
          start(existing);
        }}
      />
    );
  }

  if (session.status === 'submitted') {
    return <FeedbackView test={test} session={session} state={state} onRetryAssessment={retryAssessment} onRetryTest={retry} />;
  }

  // Wait until we know what this browser can do, so the right runner starts the first time.
  if (supported === undefined) return <ScreenSkeleton />;
  if (mode === 'examiner' && !typing) return <ExaminerSpeaking test={test} session={session} setSession={setSession} save={save} saveFinal={saveFinal} clipFor={voices.clipFor} onUseTyping={() => setTyping(true)} />;
  return <ActiveSpeaking test={test} steps={steps} session={session} setSession={setSession} save={save} saveFinal={saveFinal} />;
}

type Phase = 'ready' | 'prep' | 'recording' | 'review';

function ActiveSpeaking({
  test,
  steps,
  session,
  setSession,
  save,
  saveFinal,
}: {
  test: PracticeTest;
  steps: Step[];
  session: TestSession;
  setSession: React.Dispatch<React.SetStateAction<TestSession | null>>;
  save: (s: TestSession) => Promise<void>;
  saveFinal: (s: TestSession) => Promise<void>;
}) {
  const { t } = useLocale();
  const router = useRouter();
  const fm = useFullMock(test, 'speaking');
  const index = Math.min(Math.max(session.currentNumber - 1, 0), steps.length - 1);
  const step = steps[index];
  const saved = session.responses?.[step.key];
  const [phase, setPhaseState] = useState<Phase>(saved !== undefined ? 'review' : 'ready');
  const [seconds, setSeconds] = useState(0);
  // Reset the clock together with the phase so a new phase never sees the old time.
  const setPhase = useCallback((p: Phase) => {
    setSeconds(0);
    setPhaseState(p);
  }, []);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [micError, setMicError] = useState(false);
  // The student chose to type this answer instead of speaking it.
  const [typedMode, setTypedMode] = useState(false);
  const [notes, setNotes] = useState('');
  const speech = useSpeechRecognition('en-US', { keepAlive: true });
  const recorder = useRef<MediaRecorder | null>(null);
  const startedAt = useRef(0);
  const latest = useRef(session);
  latest.current = session;

  useEffect(() => {
    void save(session);
  }, [session.responses, session.currentNumber]); // eslint-disable-line react-hooks/exhaustive-deps

  // Timers: preparation counts down; recording counts up to the part's limit.
  useEffect(() => {
    if (phase !== 'prep' && phase !== 'recording') return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  const beginRecording = useCallback(async () => {
    setPhase('recording');
    startedAt.current = Date.now();
    if (speech.supported) speech.start();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        setAudioUrl(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })));
      };
      rec.start();
      recorder.current = rec;
    } catch {
      // No microphone: do not leave a recording clock running for an answer that cannot be heard. Go to the typing box.
      speech.stop();
      setMicError(true);
      setPhase('review');
    }
  }, [speech, setPhase]);

  const stopRecording = useCallback(() => {
    speech.stop();
    if (recorder.current?.state === 'recording') recorder.current.stop();
    recorder.current = null;
    const spoken = Math.round((Date.now() - startedAt.current) / 1000);
    setSession((s) => (s ? setResponse(s, step.key, s.responses?.[step.key] ?? '', spoken) : s));
    setPhase('review');
  }, [speech, setSession, step.key, setPhase]);

  useEffect(() => {
    if (phase === 'prep' && seconds >= step.prepSeconds) void beginRecording();
    if (phase === 'recording' && seconds >= step.limitSeconds) stopRecording();
  }, [phase, seconds, step, beginRecording, stopRecording]);

  // Speech-to-text fills the transcript while recording; the student may correct it afterwards.
  useEffect(() => {
    if (phase === 'recording' && speech.transcript) setSession((s) => (s ? setResponse(s, step.key, speech.transcript) : s));
  }, [speech.transcript, phase, setSession, step.key]);

  const nextStep = async () => {
    setTypedMode(false);
    if (index < steps.length - 1) {
      setSession((s) => (s ? goTo(s, index + 2) : s));
      setPhase('ready');
      setAudioUrl(null);
      setNotes('');
      return;
    }
    const done = submit(latest.current, test);
    await saveFinal(done).catch((e) => console.error('[tests] Save failed', e));
    setSession(done);
  };

  const transcript = session.responses?.[step.key] ?? '';
  const canType = !speech.supported || micError || typedMode;

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-background">
      <header className="flex h-14 shrink-0 items-center gap-2 border-b px-2 sm:px-4">
        <Button variant="ghost" size="icon" aria-label={t('tests.exit')} onClick={() => router.push(fm.full ? fm.overviewHref : '/ielts/tests')}>
          <X />
        </Button>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">
            {t('skills.speaking')} · {t('tests.speaking.partN', { n: step.part })}
          </p>
          <p className="truncate text-xs text-muted-foreground">{t('tests.speaking.questionOf', { n: index + 1, total: steps.length })}</p>
        </div>
      </header>
      <ProgressBar value={((index + (phase === 'review' ? 1 : 0)) / steps.length) * 100} label={t('tests.speaking.questionOf', { n: index + 1, total: steps.length })} size="sm" className="rounded-none" />

      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-xl space-y-6 px-4 py-8">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            {t('tests.speaking.partN', { n: step.part })} · {step.topic}
          </p>
          {step.cueCard ? (
            <Panel className="space-y-2" lang="en">
              <p className="text-xs font-semibold text-muted-foreground uppercase">{t('tests.speaking.cueCard')}</p>
              <p className="text-lg font-semibold">{step.cueCard.task}</p>
              <p className="text-sm">You should say:</p>
              <ul className="list-disc space-y-0.5 pl-5 text-sm">
                {step.cueCard.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {step.cueCard.closing && <p className="text-sm">{step.cueCard.closing}</p>}
            </Panel>
          ) : (
            <h1 className="text-2xl font-semibold text-balance" lang="en">
              {step.question}
            </h1>
          )}

          {phase === 'ready' && (
            <div className="space-y-2">
              <Button size="lg" className="w-full" onClick={() => (step.prepSeconds ? setPhase('prep') : void beginRecording())}>
                <Mic /> {step.prepSeconds ? t('tests.speaking.prep', { time: formatClock(step.prepSeconds) }) : t('tests.speaking.startAnswer')}
              </Button>
              <Button variant="ghost" className="w-full text-muted-foreground" data-testid="speaking-type-only" onClick={() => { setTypedMode(true); setPhase('review'); }}>
                {t('tests.speaking.typeOnly')}
              </Button>
            </div>
          )}

          {phase === 'prep' && (
            <div className="space-y-3">
              <p className="text-center text-3xl font-semibold tabular-nums" role="timer">
                {formatClock(step.prepSeconds - seconds)}
              </p>
              <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={t('tests.speaking.notes')} rows={4} lang="en" />
              <Button size="lg" className="w-full" onClick={() => void beginRecording()}>
                <Mic /> {t('tests.speaking.startSpeaking')}
              </Button>
            </div>
          )}

          {phase === 'recording' && (
            <div className="space-y-4 text-center">
              <div className="flex items-center justify-center gap-2 text-sm font-medium text-destructive">
                <span className="size-2.5 animate-pulse rounded-full bg-destructive" /> {t('tests.speaking.recording')}
              </div>
              <p className="text-3xl font-semibold tabular-nums" role="timer">
                {formatClock(seconds)} <span className="text-base text-muted-foreground">/ {formatClock(step.limitSeconds)}</span>
              </p>
              {transcript && (
                <p className="rounded-xl bg-muted/50 p-3 text-left text-sm" lang="en">
                  {transcript}
                </p>
              )}
              <Button size="lg" variant="outline" className="w-full" onClick={stopRecording}>
                <Square /> {t('tests.speaking.stop')}
              </Button>
            </div>
          )}

          {phase === 'review' && (
            <div className="space-y-4">
              {audioUrl && (
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{t('tests.speaking.playback')}</p>
                  <audio controls src={audioUrl} className="w-full" />
                </div>
              )}
              {(micError || !speech.supported) && <Callout tone="warning">{micError ? t('tests.speaking.micDenied') : t('tests.speaking.noSpeech')}</Callout>}
              <label className="block space-y-1.5">
                <span className="text-sm font-medium">{canType && !transcript ? t('tests.speaking.typeInstead') : t('tests.speaking.transcript')}</span>
                <Textarea
                  value={transcript}
                  onChange={(e) => setSession((s) => (s ? setResponse(s, step.key, e.target.value) : s))}
                  rows={5}
                  lang="en"
                  spellCheck={false}
                />
              </label>
              <div className={cn('flex gap-2')}>
                <Button variant="outline" onClick={() => setPhase('ready')}>
                  <Mic /> {t('tests.tryAgain')}
                </Button>
                {/* Nothing said or typed: say so honestly instead of a normal-looking Next. */}
                <Button className="flex-1" variant={transcript.trim() ? 'default' : 'secondary'} onClick={() => void nextStep()}>
                  {!transcript.trim() ? t('tests.speaking.skip') : index < steps.length - 1 ? t('tests.speaking.next') : t('tests.speaking.finish')}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
