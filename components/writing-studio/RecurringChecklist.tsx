'use client';

import { Panel } from '@/components/ds';
import { getErrorCode } from '@/lib/learning/error-codes';
import { recurringErrorCodes } from '@/lib/writing-studio/progress';
import type { WritingStudioProgress } from '@/lib/models/profile';

/**
 * A short "watch for these" list shown before the learner writes: the mistakes that showed up in at least three of their own
 * separate answers. It appears only when that evidence exists, so a new learner never sees an invented weakness.
 */
export function RecurringChecklist({ progress }: { progress: WritingStudioProgress | undefined }) {
  if (!progress) return null;
  const items = recurringErrorCodes(progress, 3)
    .slice(0, 3)
    .map((r) => ({ ...r, def: getErrorCode(r.code) }))
    .filter((r) => r.def);
  if (items.length === 0) return null;
  return (
    <Panel className="space-y-2" data-testid="recurring-checklist">
      <p className="text-sm font-semibold">লেখার আগে এগুলো মনে রাখুন / Watch for these</p>
      <ul className="space-y-1.5 text-sm">
        {items.map((r) => (
          <li key={r.code} data-code={r.code}>
            <span className="font-medium">{r.def!.bn}</span>
            <span className="text-muted-foreground"> — {r.def!.explainBn}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
