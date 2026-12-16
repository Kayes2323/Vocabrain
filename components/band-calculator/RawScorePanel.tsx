'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Callout, Panel } from '@/components/ds';
import { useLocale } from '@/components/providers/LocaleProvider';
import { formatBand } from '@/lib/engine';
import { bandLevel, estimateFromRaw, parseRaw, type RawKind } from '@/lib/engine/band-planner';
import { cn } from '@/lib/utils';

function RawField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const { t } = useLocale();
  const invalid = value.trim() !== '' && parseRaw(value) === undefined;
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium">
        {label} <span className="font-normal text-muted-foreground">({t('calculator.raw.outOf')})</span>
        <input
          inputMode="numeric"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={invalid}
          className={cn('mt-1.5 h-11 w-full rounded-lg border bg-background px-3 text-lg font-semibold tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-ring', invalid && 'border-destructive')}
        />
      </label>
      {invalid && (
        <p role="alert" className="text-xs text-destructive">{t('calculator.raw.invalid')}</p>
      )}
    </div>
  );
}

/** Raw (correct answers out of 40) to estimated band for Listening and Reading. */
export function RawScorePanel({ onApply }: { onApply: (part: { listening?: number; reading?: number }) => void }) {
  const { t } = useLocale();
  const [listening, setListening] = useState('');
  const [reading, setReading] = useState('');
  const [module, setModule] = useState<'academic-reading' | 'general-reading'>('academic-reading');
  const [applied, setApplied] = useState(false);

  const l = parseRaw(listening);
  const r = parseRaw(reading);
  const lBand = l === undefined ? undefined : estimateFromRaw('listening', l);
  const rBand = r === undefined ? undefined : estimateFromRaw(module as RawKind, r);

  const result = (band: number | undefined) =>
    band === undefined ? null : (
      <div className="rounded-xl bg-brand-soft p-3" aria-live="polite">
        <p className="text-xs text-muted-foreground">{t('calculator.estimate')}</p>
        <p className="text-3xl font-semibold tabular-nums">{formatBand(band)}</p>
        <p className="text-sm text-muted-foreground">{t(`calculator.level.${bandLevel(band)}`)}</p>
      </div>
    );

  return (
    <div className="space-y-4">
      <Panel className="space-y-4">
        <div>
          <h2 className="font-semibold">{t('calculator.raw.title')}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{t('calculator.raw.intro')}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-3">
            <RawField label={t('calculator.raw.listening')} value={listening} onChange={(v) => { setListening(v); setApplied(false); }} />
            {result(lBand)}
          </div>
          <div className="space-y-3">
            <RawField label={t('calculator.raw.reading')} value={reading} onChange={(v) => { setReading(v); setApplied(false); }} />
            <div role="radiogroup" aria-label={t('calculator.raw.module')} className="flex gap-2">
              {(['academic-reading', 'general-reading'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  role="radio"
                  aria-checked={module === m}
                  onClick={() => { setModule(m); setApplied(false); }}
                  className={cn('h-9 flex-1 rounded-lg border px-3 text-sm font-medium', module === m ? 'border-brand bg-brand-soft text-brand' : 'bg-background hover:bg-muted')}
                >
                  {t(m === 'academic-reading' ? 'calculator.raw.academic' : 'calculator.raw.general')}
                </button>
              ))}
            </div>
            {result(rBand)}
          </div>
        </div>
        <Button
          disabled={lBand === undefined && rBand === undefined}
          onClick={() => {
            onApply({ listening: lBand, reading: rBand });
            setApplied(true);
          }}
        >
          {applied ? (
            <>
              <Check /> {t('calculator.raw.applied')}
            </>
          ) : (
            t('calculator.raw.use')
          )}
        </Button>
        <p className="text-xs text-muted-foreground">{t('calculator.raw.estimateNote')}</p>
      </Panel>
      <Callout>{t('calculator.raw.writingSpeaking')}</Callout>
    </div>
  );
}
