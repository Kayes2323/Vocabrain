'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { BookText, BrainCircuit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState, PageHeader, ScreenSkeleton } from '@/components/ds';
import { BRAIN_TABS, BrainNav, type BrainTab } from '@/components/brain/BrainNav';
import { LIBRARY_FILTERS, LibraryTab, type LibraryFilter } from '@/components/brain/LibraryTab';
import { MissionTab } from '@/components/brain/MissionTab';
import { PracticeTab } from '@/components/brain/PracticeTab';
import { ReviewTab } from '@/components/brain/ReviewTab';
import { useBrain } from '@/components/providers/BrainProvider';
import { useLocale } from '@/components/providers/LocaleProvider';
import { dueWords, type JourneyStage } from '@/lib/engine';

/**
 * My Brain, organised by a navigation bar:
 *   Review   — today's recall (highlighted), what is next, and the whole journey in one bar
 *   Mission  — Mino sets a Writing or Speaking task from the student's own words and checks how each was used
 *   Practice — one word at a time (recall, write, speak)
 *   Words    — the word library, filtered by the same four stages as the progress bar
 * The section is kept in the address (?tab=), so it can be linked, and the back button works.
 */
function BrainHome() {
  const { t } = useLocale();
  const brain = useBrain();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const rawTab = params.get('tab');
  const tab: BrainTab = (BRAIN_TABS as string[]).includes(rawTab ?? '') ? (rawTab as BrainTab) : 'review';
  const rawFilter = params.get('filter');
  const filter: LibraryFilter = (LIBRARY_FILTERS as string[]).includes(rawFilter ?? '') ? (rawFilter as LibraryFilter) : 'all';

  const go = (next: BrainTab, nextFilter?: LibraryFilter) => {
    const q = new URLSearchParams();
    if (next !== 'review') q.set('tab', next);
    if (next === 'words' && nextFilter && nextFilter !== 'all') q.set('filter', nextFilter);
    router.replace(`${pathname}${q.size ? `?${q}` : ''}`, { scroll: false });
  };

  if (brain.loading) return <ScreenSkeleton />;

  return (
    <div className="max-w-2xl space-y-4" data-testid="my-brain">
      <PageHeader title={t('brain.title')} subtitle={t('brain.page.subtitle')} backHref="/ielts/vocabulary" backLabel={t('skills.vocabulary')} />

      {brain.words.length === 0 ? (
        <EmptyState
          icon={BrainCircuit}
          title={t('brain.page.emptyTitle')}
          description={t('brain.page.emptyBody')}
          action={
            <Button asChild>
              <Link href="/ielts/reading">
                <BookText /> {t('brain.page.emptyCta')}
              </Link>
            </Button>
          }
        />
      ) : (
        <>
          <BrainNav tab={tab} onChange={(next) => go(next)} dueCount={dueWords(brain.words).length} />
          <div role="tabpanel" id={`brain-panel-${tab}`} aria-labelledby={`brain-tab-${tab}`} className="space-y-5 pt-1" data-tab-panel={tab}>
            {tab === 'review' && <ReviewTab words={brain.words} onTab={(next) => go(next)} onOpenStage={(s: JourneyStage) => go('words', s)} />}
            {tab === 'mission' && <MissionTab words={brain.words} />}
            {tab === 'practice' && <PracticeTab words={brain.words} />}
            {tab === 'words' && <LibraryTab words={brain.words} filter={filter} onFilter={(f) => go('words', f)} />}
          </div>
        </>
      )}
    </div>
  );
}

export default function NotebookPage() {
  return (
    <Suspense>
      <BrainHome />
    </Suspense>
  );
}
