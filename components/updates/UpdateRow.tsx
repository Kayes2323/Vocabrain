'use client';

import Link from 'next/link';
import { ChevronRight, Pin } from 'lucide-react';
import { StatusChip } from '@/components/ds';
import { useLocale } from '@/components/providers/LocaleProvider';
import { localized } from '@/lib/home/select';
import type { HomeUpdate, UpdateCategory } from '@/lib/home/types';
import { cn } from '@/lib/utils';

export const CATEGORY_LABEL: Record<UpdateCategory, { en: string; bn: string }> = {
  announcement: { en: 'Announcement', bn: 'ঘোষণা' },
  feature: { en: 'Feature update', bn: 'ফিচার আপডেট' },
  system: { en: 'System notice', bn: 'সিস্টেম নোটিশ' },
  event: { en: 'Event', bn: 'ইভেন্ট' },
  offer: { en: 'Offer', bn: 'অফার' },
};

export function formatDate(iso: string, locale: 'en' | 'bn'): string {
  try {
    return new Intl.DateTimeFormat(locale === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(iso));
  } catch {
    return '';
  }
}

/** One update in a list: category, date, title and summary. A small dot marks an unread one; "Ended" marks a finished one. */
export function UpdateRow({ update, unread, ended, onOpen }: { update: HomeUpdate; unread?: boolean; ended?: boolean; onOpen?: () => void }) {
  const { locale } = useLocale();
  const lang = locale === 'bn' ? 'bn' : 'en';
  const title = localized(update.title, lang);
  const summary = localized(update.summary, lang);
  return (
    <Link
      href={`/updates/${update.id}`}
      onClick={onOpen}
      data-testid="update-row"
      data-id={update.id}
      data-unread={unread ? 'true' : 'false'}
      className={cn('flex items-start gap-3 px-4 py-3.5 transition-colors hover:bg-muted/50', ended && 'opacity-75')}
    >
      <span className="min-w-0 flex-1 space-y-1">
        <span className="flex flex-wrap items-center gap-2">
          <StatusChip tone="brand">{CATEGORY_LABEL[update.category][lang]}</StatusChip>
          {update.pinned && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground" data-testid="update-pinned">
              <Pin className="size-3" aria-hidden /> {lang === 'bn' ? 'পিন করা' : 'Pinned'}
            </span>
          )}
          {ended && <StatusChip>{lang === 'bn' ? 'শেষ হয়েছে' : 'Ended'}</StatusChip>}
          <span className="text-xs text-muted-foreground tabular-nums">{formatDate(update.publishedAt, lang)}</span>
        </span>
        <span className="flex items-start gap-2">
          {unread && <span className="mt-2 size-2 shrink-0 rounded-full bg-brand" aria-hidden />}
          <span className="block text-[15px] leading-snug font-semibold" lang={title.fellBack ? 'en' : lang}>
            {unread && <span className="sr-only">{lang === 'bn' ? 'অপঠিত: ' : 'Unread: '}</span>}
            {title.text}
          </span>
        </span>
        <span className="line-clamp-2 block text-sm text-muted-foreground" lang={summary.fellBack ? 'en' : lang}>{summary.text}</span>
      </span>
      <ChevronRight className="mt-1 size-4 shrink-0 text-muted-foreground" aria-hidden />
    </Link>
  );
}
