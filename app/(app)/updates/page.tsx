'use client';

import { useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState, PageHeader, Panel } from '@/components/ds';
import { UpdateRow, CATEGORY_LABEL } from '@/components/updates/UpdateRow';
import { useLocale } from '@/components/providers/LocaleProvider';
import { PAGE_SIZE, UPDATE_CATEGORIES, categoryCounts, currentUpdates, endedUpdates, isUnread, unreadCount, type UpdateFilter } from '@/lib/home/updates';
import { useHomeContent } from '@/lib/home/useHomeContent';
import { useUpdatesRead } from '@/lib/home/useUpdatesRead';
import { cn } from '@/lib/utils';

const TEXT = {
  en: {
    title: 'Mino Updates',
    subtitle: 'New features, announcements, notices and events from MINO. Learning videos are in the video library, not here.',
    back: 'Home',
    all: 'All',
    markAll: 'Mark all as read',
    allRead: 'You are all caught up',
    unread: (n: number) => `${n} unread`,
    more: 'Show more',
    emptyTitle: 'Nothing here yet',
    emptyAll: 'When MINO has news, it appears here.',
    emptyCategory: 'No updates in this category right now.',
    ended: 'Ended',
    endedNote: 'These finished. They are kept for reference and are not active.',
    filters: 'Filter updates by type',
  },
  bn: {
    title: 'Mino আপডেট',
    subtitle: 'MINO-র নতুন ফিচার, ঘোষণা, নোটিশ আর ইভেন্ট। শেখার ভিডিও আলাদা ভিডিও লাইব্রেরিতে থাকে, এখানে নয়।',
    back: 'হোম',
    all: 'সব',
    markAll: 'সব পড়া হয়েছে চিহ্নিত করুন',
    allRead: 'সব পড়া শেষ',
    unread: (n: number) => `${n}টা অপঠিত`,
    more: 'আরও দেখুন',
    emptyTitle: 'এখানে এখনও কিছু নেই',
    emptyAll: 'MINO-র নতুন কিছু জানানোর থাকলে এখানে আসবে।',
    emptyCategory: 'এই ধরনের কোনো আপডেট এখন নেই।',
    ended: 'শেষ হয়েছে',
    endedNote: 'এগুলো শেষ হয়ে গেছে। রেফারেন্সের জন্য রাখা আছে, চালু নয়।',
    filters: 'ধরন অনুযায়ী আপডেট দেখুন',
  },
} as const;

/** The Updates Center: only updates (announcements, features, notices, events, offers), newest first, pinned on top. Never videos. */
export default function UpdatesPage() {
  const { locale, n } = useLocale();
  const T = TEXT[locale === 'bn' ? 'bn' : 'en'];
  const lang = locale === 'bn' ? 'bn' : 'en';
  const { now, updates } = useHomeContent();
  const { state, read, readAll } = useUpdatesRead();
  const [filter, setFilter] = useState<UpdateFilter>('all');
  const [shown, setShown] = useState(PAGE_SIZE);

  const counts = categoryCounts(updates, now);
  const list = currentUpdates(updates, now, filter);
  const ended = endedUpdates(updates, now, filter);
  const unread = unreadCount(currentUpdates(updates, now), state);
  const chips: UpdateFilter[] = ['all', ...UPDATE_CATEGORIES];

  return (
    <div className="mx-auto max-w-2xl space-y-5" data-testid="updates-page">
      <PageHeader title={T.title} subtitle={T.subtitle} backHref="/" backLabel={T.back} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground" aria-live="polite" data-testid="updates-unread">{unread > 0 ? T.unread(unread) : T.allRead}</p>
        <Button type="button" variant="outline" size="sm" onClick={readAll} disabled={unread === 0} data-testid="mark-all-read">
          <CheckCheck /> {T.markAll}
        </Button>
      </div>

      {/* The chips scroll sideways inside their own row; the page itself never does. */}
      <div role="group" aria-label={T.filters} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0" data-testid="updates-filters">
        {chips.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            data-filter={c}
            onClick={() => {
              setFilter(c);
              setShown(PAGE_SIZE);
            }}
            className={cn('h-9 shrink-0 rounded-full border px-3.5 text-sm font-medium whitespace-nowrap transition-colors', filter === c ? 'border-brand bg-brand text-brand-foreground' : 'bg-card text-foreground/80 hover:bg-muted')}
          >
            {c === 'all' ? T.all : CATEGORY_LABEL[c][lang]} <span className="tabular-nums opacity-70">{n(counts[c])}</span>
          </button>
        ))}
      </div>

      {list.length === 0 && ended.length === 0 ? (
        <EmptyState icon={Bell} title={T.emptyTitle} description={filter === 'all' ? T.emptyAll : T.emptyCategory} />
      ) : (
        <>
          {list.length > 0 && (
            <Panel className="p-0">
              <ul className="divide-y" data-testid="updates-list">
                {list.slice(0, shown).map((u) => (
                  <li key={u.id}>
                    <UpdateRow update={u} unread={isUnread(u, state)} onOpen={() => read(u.id)} />
                  </li>
                ))}
              </ul>
            </Panel>
          )}
          {list.length > shown && (
            <Button type="button" variant="outline" className="w-full" onClick={() => setShown((s) => s + PAGE_SIZE)} data-testid="updates-more">
              {T.more}
            </Button>
          )}
          {ended.length > 0 && (
            <details className="rounded-2xl border bg-card" data-testid="updates-ended">
              <summary className="cursor-pointer px-4 py-3 text-sm font-medium">{T.ended} ({n(ended.length)})</summary>
              <p className="px-4 pb-2 text-xs text-muted-foreground">{T.endedNote}</p>
              <ul className="divide-y border-t">
                {ended.map((u) => (
                  <li key={u.id}>
                    <UpdateRow update={u} ended />
                  </li>
                ))}
              </ul>
            </details>
          )}
        </>
      )}
    </div>
  );
}
