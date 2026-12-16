'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Check, Save, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Callout, Panel, StatusChip } from '@/components/ds';
import { useAuth } from '@/components/providers/AuthProvider';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useProfile } from '@/components/providers/ProfileProvider';
import { useTestSessions } from '@/components/test/useTestSessions';
import { IELTS_SKILLS } from '@/lib/constants';
import { formatBand } from '@/lib/engine';
import { buildHistory, reportId, type BandReport, type HistoryEntry } from '@/lib/engine/band-history';
import { isValidBand, overallOf, type Scores } from '@/lib/engine/band-planner';
import type { TestSession } from '@/lib/ielts';
import { BandStepper } from './BandStepper';
import { HistoryPanel } from './HistoryPanel';
import { TargetPanel, UnderstandPanel, WhatIfPanel } from './PlanPanels';
import { RawScorePanel } from './RawScorePanel';
import { ReportPanel } from './ReportPanel';
import { useBandReports } from './useBandReports';

const fromProfile = (bands: Partial<Scores> | undefined): Scores => {
  const pick = (k: keyof Scores) => (isValidBand(bands?.[k]) ? (bands?.[k] as number) : 6);
  return { listening: pick('listening'), reading: pick('reading'), writing: pick('writing'), speaking: pick('speaking') };
};

type SaveState = 'idle' | 'saved' | 'exists' | 'error';

export function BandPlanner() {
  const { t } = useLocale();
  const { isGuest } = useAuth();
  const { profile, updateProfile } = useProfile();
  const { repository: sessionRepo, userId } = useTestSessions();
  const { repository: reportRepo } = useBandReports();

  const [scores, setScores] = useState<Scores>(() => fromProfile(profile?.ielts.currentBands));
  const [target, setTarget] = useState<number>(() => (isValidBand(profile?.ielts.targetBand) ? (profile?.ielts.targetBand as number) : 7));
  const [fromRaw, setFromRaw] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);
  const [saveState, setSaveState] = useState<SaveState>('idle');

  const [sessions, setSessions] = useState<TestSession[]>([]);
  const [reports, setReports] = useState<BandReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(false);
    try {
      const [s, r] = await Promise.all([sessionRepo.list(userId), reportRepo.list(userId)]);
      setSessions(s);
      setReports(r);
    } catch (error) {
      console.error('[band-planner] History failed to load', error);
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }, [sessionRepo, reportRepo, userId]);

  useEffect(() => {
    void load();
  }, [load]);

  const entries: HistoryEntry[] = useMemo(
    () => buildHistory({ sessions, diagnostic: profile?.ielts.diagnostic, reports }),
    [sessions, reports, profile?.ielts.diagnostic],
  );

  const overall = overallOf(scores);
  const gap = Math.max(0, target - overall);
  const setBand = (skill: keyof Scores, band: number) => {
    setScores((s) => ({ ...s, [skill]: band }));
    setProfileSaved(false);
    setSaveState('idle');
  };

  const useInProfile = () => {
    updateProfile((p) => ({ ...p, ielts: { ...p.ielts, currentBands: { ...scores } } }));
    setProfileSaved(true);
  };

  const saveResult = async () => {
    const createdAt = new Date().toISOString();
    const source = fromRaw ? 'raw-estimate' : 'calculator';
    const report: BandReport = { id: reportId(source, scores, target, createdAt), createdAt, source, bands: { ...scores }, overall, target };
    try {
      const stored = await reportRepo.save(userId, report);
      setSaveState(stored ? 'saved' : 'exists');
      if (stored) setReports((list) => [report, ...list]);
    } catch (error) {
      console.error('[band-planner] Save failed', error);
      setSaveState('error');
    }
  };

  const remove = async (entry: HistoryEntry) => {
    const id = entry.id.replace(/^report-/, '');
    try {
      await reportRepo.remove(userId, id);
      setReports((list) => list.filter((r) => r.id !== id));
    } catch (error) {
      console.error('[band-planner] Delete failed', error);
      setLoadError(true);
    }
  };

  const askHref = `/mino?ask=band&l=${scores.listening}&r=${scores.reading}&w=${scores.writing}&s=${scores.speaking}&t=${target}`;
  const lowestBand = Math.min(...IELTS_SKILLS.map((k) => scores[k]));
  const highestBand = Math.max(...IELTS_SKILLS.map((k) => scores[k]));

  return (
    <div className="max-w-3xl space-y-5">
      <Panel variant="brand" className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">{t('calculator.overall')}</p>
            <p className="text-6xl leading-none font-semibold text-brand tabular-nums" aria-live="polite" data-testid="overall-band">
              {formatBand(overall)}
            </p>
          </div>
          <div className="space-y-1.5 text-right">
            <StatusChip tone="neutral">{t('calculator.estimate')}</StatusChip>
            <p className="text-sm text-muted-foreground">
              {gap === 0 ? t('calculator.reached') : t('calculator.gapTo', { gap: formatBand(gap), band: formatBand(target) })}
            </p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{t('calculator.tagline')} · {t('calculator.rule')}</p>
      </Panel>

      <Tabs defaultValue="quick" className="gap-4">
        <TabsList className="h-auto w-full flex-wrap justify-start">
          {(['quick', 'raw', 'target', 'whatif', 'understand', 'history', 'report'] as const).map((tab) => (
            <TabsTrigger key={tab} value={tab} className="flex-none px-3 py-1.5">
              {t(`calculator.tabs.${tab}`)}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="quick" className="space-y-4">
          <Panel className="grid grid-cols-2 gap-3">
            {IELTS_SKILLS.map((k) => (
              <BandStepper
                key={k}
                label={t(`skills.${k}`)}
                value={scores[k]}
                onChange={(b) => setBand(k, b)}
                highlight={highestBand !== lowestBand && scores[k] === lowestBand}
              />
            ))}
          </Panel>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button size="lg" onClick={useInProfile} disabled={profileSaved}>
              {profileSaved ? (
                <>
                  <Check /> {t('calculator.saved')}
                </>
              ) : (
                t('calculator.use')
              )}
            </Button>
            <Button size="lg" variant="outline" onClick={saveResult}>
              <Save /> {t('calculator.save.button')}
            </Button>
            <Button size="lg" variant="ghost" asChild>
              <Link href={askHref}>
                <Sparkles /> {t('calculator.ask')}
              </Link>
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">{t('calculator.useNote')}</p>
          {saveState !== 'idle' && (
            <Callout tone={saveState === 'error' ? 'danger' : 'success'}>
              <span role="status">
                {t(saveState === 'saved' ? 'calculator.save.done' : saveState === 'exists' ? 'calculator.save.exists' : 'calculator.save.error')}
                {saveState === 'saved' && isGuest && ` ${t('calculator.save.guestNote')}`}
              </span>
            </Callout>
          )}
        </TabsContent>

        <TabsContent value="raw">
          <RawScorePanel
            onApply={(part) => {
              setScores((s) => ({ ...s, ...(part.listening !== undefined && { listening: part.listening }), ...(part.reading !== undefined && { reading: part.reading }) }));
              setFromRaw(true);
              setProfileSaved(false);
              setSaveState('idle');
            }}
          />
        </TabsContent>
        <TabsContent value="target">
          <TargetPanel scores={scores} target={target} onTarget={setTarget} />
        </TabsContent>
        <TabsContent value="whatif">
          <WhatIfPanel scores={scores} target={target} />
        </TabsContent>
        <TabsContent value="understand">
          <UnderstandPanel scores={scores} target={target} />
        </TabsContent>
        <TabsContent value="history">
          <HistoryPanel entries={entries} loading={loading} error={loadError} onRetry={load} onDelete={remove} />
        </TabsContent>
        <TabsContent value="report">
          <ReportPanel scores={scores} target={target} entries={entries} />
        </TabsContent>
      </Tabs>

      <Callout>{t('calculator.disclaimer')}</Callout>
    </div>
  );
}
