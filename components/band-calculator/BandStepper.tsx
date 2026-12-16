'use client';

import { useId, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatBand } from '@/lib/engine';
import { MAX_BAND, MIN_BAND, parseBand } from '@/lib/engine/band-planner';
import { useLocale } from '@/components/providers/LocaleProvider';

/**
 * One band input: type a value or step in halves. Typing is validated; an invalid
 * entry is flagged and never reaches the calculation (the last valid band is kept).
 */
export function BandStepper({
  label,
  value,
  onChange,
  highlight = false,
  compact = false,
}: {
  label: string;
  value: number;
  onChange: (band: number) => void;
  highlight?: boolean;
  compact?: boolean;
}) {
  const { t } = useLocale();
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const invalid = draft !== null && parseBand(draft) === undefined;

  const step = (delta: number) => {
    setDraft(null);
    onChange(Math.min(MAX_BAND, Math.max(MIN_BAND, value + delta)));
  };

  return (
    <div className={cn('rounded-xl border p-3 transition-colors', highlight && 'border-brand/50 bg-brand-soft')}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <div className="mt-2 flex items-center gap-2">
        <button
          type="button"
          onClick={() => step(-0.5)}
          disabled={value <= MIN_BAND}
          aria-label={t('calculator.decrease', { skill: label })}
          className="flex size-10 shrink-0 items-center justify-center rounded-lg border bg-background hover:bg-muted disabled:opacity-40"
        >
          <Minus className="size-4" aria-hidden />
        </button>
        <input
          id={id}
          inputMode="decimal"
          autoComplete="off"
          value={draft ?? formatBand(value)}
          aria-invalid={invalid}
          aria-describedby={invalid ? `${id}-err` : undefined}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => {
            setDraft(e.target.value);
            const parsed = parseBand(e.target.value);
            if (parsed !== undefined) onChange(parsed);
          }}
          onBlur={() => setDraft(null)}
          className={cn(
            'h-10 w-full min-w-0 rounded-lg border bg-background text-center font-semibold tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-ring',
            compact ? 'text-base' : 'text-xl',
            invalid && 'border-destructive',
          )}
        />
        <button
          type="button"
          onClick={() => step(0.5)}
          disabled={value >= MAX_BAND}
          aria-label={t('calculator.increase', { skill: label })}
          className="flex size-10 shrink-0 items-center justify-center rounded-lg border bg-background hover:bg-muted disabled:opacity-40"
        >
          <Plus className="size-4" aria-hidden />
        </button>
      </div>
      {invalid && (
        <p id={`${id}-err`} role="alert" className="mt-1.5 text-xs text-destructive">
          {t('calculator.bandRange')}
        </p>
      )}
    </div>
  );
}
