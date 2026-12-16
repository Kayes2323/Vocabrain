'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Panel, StatusChip } from '@/components/ds';
import { useLocale } from '@/components/providers/LocaleProvider';
import { HOME_ROUTES } from '@/lib/home/routes';
import { localized } from '@/lib/home/select';
import type { HomeUpdate, UpdateCategory } from '@/lib/home/types';

const LABEL: Record<UpdateCategory, { en: string; bn: string }> = {
  announcement: { en: 'Announcement', bn: 'ঘোষণা' },
  feature: { en: 'Feature', bn: 'ফিচার' },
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

/** Two or three update previews. Not a feed: the full list lives on its own page. Hidden when there is nothing to say. */
export function WhatsNew({ updates }: { updates: HomeUpdate[] }) {
  const { t, locale } = useLocale();
  const lang = locale === 'bn' ? 'bn' : 'en';
  if (updates.length === 0) return null;
  return (
    <section aria-labelledby="whats-new-title" className="space-y-3" data-testid="whats-new">
      <div className="flex items-baseline justify-between gap-3 px-1">
        <h2 id="whats-new-title" className="text-[17px] font-semibold">{t('home.whatsNew.title')}</h2>
        {HOME_ROUTES.updates && (
          <Link href="/updates" className="text-sm font-medium text-brand underline-offset-4 hover:underline" data-testid="whats-new-all">{t('home.whatsNew.all')}</Link>
        )}
      </div>
      <Panel className="divide-y p-0">
        <ul className="divide-y">
          {updates.map((u) => {
            const title = localized(u.title, lang);
            const summary = localized(u.summary, lang);
            return (
              <li key={u.id}>
                <Link href={u.ctaHref} data-testid="whats-new-item" data-id={u.id} className="flex items-start gap-3 px-4 py-3.5 transition-colors hover:bg-muted/50">
                  <span className="min-w-0 flex-1 space-y-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <StatusChip tone="brand">{LABEL[u.category][lang]}</StatusChip>
                      <span className="text-xs text-muted-foreground tabular-nums">{formatDate(u.publishedAt, lang)}</span>
                    </span>
                    <span className="block text-[15px] leading-snug font-semibold" lang={title.fellBack ? 'en' : lang}>{title.text}</span>
                    <span className="line-clamp-2 block text-sm text-muted-foreground" lang={summary.fellBack ? 'en' : lang}>{summary.text}</span>
                  </span>
                  <ChevronRight className="mt-1 size-4 shrink-0 text-muted-foreground" aria-hidden />
                </Link>
              </li>
            );
          })}
        </ul>
      </Panel>
    </section>
  );
}
