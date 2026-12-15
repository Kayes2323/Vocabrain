'use client';

import { useState } from 'react';
import { FileText } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Callout, EmptyState, PageHeader, Panel, Section, StatusChip } from '@/components/ds';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useProfile } from '@/components/providers/ProfileProvider';
import { getErrorCode } from '@/lib/learning/error-codes';
import type { WritingStudioProgress, WritingStudioSubmissionRecord } from '@/lib/models';
import { recurringErrorCodes, submissionsNewestFirst } from '@/lib/writing-studio/progress';
import { dueItems } from '@/lib/learning/revision';

const EMPTY: WritingStudioProgress = { lessons: {}, practice: [], mistakes: [], exams: [], submissions: [] };

const TEXT = {
  en: {
    title: 'My submissions',
    subtitle: 'Every answer you handed in, with what Mino found. Open one to compare your first version with your corrected one.',
    back: 'Writing Studio',
    emptyTitle: 'Nothing handed in yet',
    emptyBody: 'When you submit a lesson or exam answer it appears here, even if Mino could not assess it.',
    recurring: 'Mistakes that keep coming back',
    recurringNote: 'These appeared in at least 3 separate answers. Read each one before your next writing task.',
    graded: 'Assessed by Mino',
    ungraded: 'Not assessed',
    words: 'words',
    band: 'Band (estimate)',
    original: 'Your first version',
    improved: 'Improved version (your ideas)',
    corrections: 'Your own corrections',
    rewrite: 'Your own rewrite of an improved sentence',
    open: 'Open',
    close: 'Close',
    noBand: 'No band',
  },
  bn: {
    title: 'আমার জমা দেওয়া লেখা',
    subtitle: 'আপনার জমা দেওয়া প্রতিটি লেখা, Mino কী পেয়েছে সহ। একটা খুলে আপনার প্রথম লেখা আর সংশোধিত লেখা মিলিয়ে দেখুন।',
    back: 'Writing Studio',
    emptyTitle: 'এখনো কিছু জমা দেননি',
    emptyBody: 'lesson বা exam-এর উত্তর জমা দিলে এখানে আসবে, Mino assess করতে না পারলেও।',
    recurring: 'যে ভুলগুলো বারবার আসছে',
    recurringNote: 'এগুলো কমপক্ষে ৩টি আলাদা লেখায় এসেছে। পরের লেখার আগে প্রতিটি পড়ে নিন।',
    graded: 'Mino assess করেছে',
    ungraded: 'assess হয়নি',
    words: 'শব্দ',
    band: 'Band (অনুমান)',
    original: 'আপনার প্রথম লেখা',
    improved: 'উন্নত লেখা (আপনার নিজের ধারণা)',
    corrections: 'আপনার নিজের সংশোধন',
    rewrite: 'একটা উন্নত বাক্য আপনার নিজের ভাষায় আবার লেখা',
    open: 'খুলুন',
    close: 'বন্ধ করুন',
    noBand: 'band নেই',
  },
} as const;

function SubmissionCard({ s, T, locale }: { s: WritingStudioSubmissionRecord; T: (typeof TEXT)['en'] | (typeof TEXT)['bn']; locale: 'en' | 'bn' }) {
  const [open, setOpen] = useState(false);
  const date = new Date(s.at).toLocaleDateString(locale === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  return (
    <Panel className="space-y-3" data-testid="submission-card" data-id={s.id}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-medium">{s.title}</p>
          <p className="text-xs text-muted-foreground">
            {date} · {s.wordCount} {T.words}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <StatusChip tone={s.graded ? 'success' : 'neutral'}>{s.graded ? T.graded : T.ungraded}</StatusChip>
          <StatusChip tone="brand">{s.band !== null ? `${T.band}: ${s.band.toFixed(1)}` : T.noBand}</StatusChip>
        </div>
      </div>
      {s.errorCodes.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {[...new Set(s.errorCodes)].map((c) => (
            <StatusChip key={c}>{getErrorCode(c)?.bn ?? c}</StatusChip>
          ))}
        </div>
      )}
      <Button size="sm" variant="outline" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {open ? T.close : T.open}
      </Button>
      {open && (
        <div className="space-y-3 text-sm" data-testid="submission-detail">
          <div>
            <p className="mb-1 text-xs font-semibold text-muted-foreground uppercase">{T.original}</p>
            <p className="whitespace-pre-line rounded-lg bg-muted/50 p-3" lang="en">{s.originalText}</p>
          </div>
          {s.corrections && s.corrections.length > 0 && (
            <div>
              <p className="mb-1 text-xs font-semibold text-muted-foreground uppercase">{T.corrections}</p>
              <ul className="space-y-1.5">
                {s.corrections.map((c, i) => (
                  <li key={i} lang="en">
                    <span className="rounded bg-destructive-soft px-1 line-through">{c.original}</span> → <span className="rounded bg-success-soft px-1">{c.fixed}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {s.improvedText && (
            <div>
              <p className="mb-1 text-xs font-semibold text-muted-foreground uppercase">{T.improved}</p>
              <p className="whitespace-pre-line rounded-lg bg-brand-soft p-3" lang="en">{s.improvedText}</p>
            </div>
          )}
          {s.ownRewrite && (
            <div>
              <p className="mb-1 text-xs font-semibold text-muted-foreground uppercase">{T.rewrite}</p>
              <p lang="en">{s.ownRewrite.mine}</p>
            </div>
          )}
        </div>
      )}
    </Panel>
  );
}

/** Submission history: reopen any handed-in answer, compare first version and corrected version, see recurring mistakes. */
export default function SubmissionHistoryPage() {
  const { locale } = useLocale();
  const { profile } = useProfile();
  const T = TEXT[locale === 'bn' ? 'bn' : 'en'];
  const progress = profile?.writingStudio ?? EMPTY;
  const list = submissionsNewestFirst(progress);
  const recurring = recurringErrorCodes(progress);
  const dueCount = dueItems(profile?.revision, new Date().toISOString(), 2).length;

  return (
    <div className="mx-auto max-w-2xl space-y-6" data-testid="ws-history">
      <PageHeader title={T.title} subtitle={T.subtitle} backHref="/ielts/writing-studio" backLabel={T.back} />
      {dueCount > 0 && (
        <Button asChild variant="brand" className="w-full" data-testid="revise-today-link">
          <Link href="/ielts/revision">{locale === 'bn' ? `আজকের রিভিশন (${dueCount})` : `Revise today (${dueCount})`}</Link>
        </Button>
      )}
      {recurring.length > 0 && (
        <Section title={T.recurring} variant="label">
          <Callout tone="warning">{T.recurringNote}</Callout>
          <div className="mt-3 space-y-2" data-testid="recurring-errors">
            {recurring.map(({ code, answers }) => {
              const def = getErrorCode(code);
              return (
                <Panel key={code} className="space-y-1 p-3.5" data-code={code}>
                  <p className="text-sm font-medium">{def?.bn ?? code}</p>
                  {def && <p className="text-sm text-muted-foreground">{def.explainBn}</p>}
                  <p className="text-xs text-muted-foreground">{answers} / {list.length}</p>
                </Panel>
              );
            })}
          </div>
        </Section>
      )}
      {list.length === 0 ? (
        <EmptyState icon={FileText} title={T.emptyTitle} description={T.emptyBody} />
      ) : (
        <div className="space-y-3">
          {list.map((s) => (
            <SubmissionCard key={s.id} s={s} T={T} locale={locale === 'bn' ? 'bn' : 'en'} />
          ))}
        </div>
      )}
      <Button asChild variant="outline" className="w-full">
        <Link href="/ielts/writing-studio">{T.back}</Link>
      </Button>
    </div>
  );
}
