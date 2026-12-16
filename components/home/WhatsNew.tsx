'use client';

import Link from 'next/link';
import { Panel } from '@/components/ds';
import { UpdateRow } from '@/components/updates/UpdateRow';
import { useLocale } from '@/components/providers/LocaleProvider';
import { HOME_ROUTES } from '@/lib/home/routes';
import { isUnread } from '@/lib/home/updates';
import { useUpdatesRead } from '@/lib/home/useUpdatesRead';
import type { HomeUpdate } from '@/lib/home/types';

/** Two or three update previews. Not a feed: the full list lives on /updates. Hidden when there is nothing to say. */
export function WhatsNew({ updates }: { updates: HomeUpdate[] }) {
  const { t } = useLocale();
  const { state, read } = useUpdatesRead();
  if (updates.length === 0) return null;
  return (
    <section aria-labelledby="whats-new-title" className="space-y-3" data-testid="whats-new">
      <div className="flex items-baseline justify-between gap-3 px-1">
        <h2 id="whats-new-title" className="text-[17px] font-semibold">{t('home.whatsNew.title')}</h2>
        {HOME_ROUTES.updates && (
          <Link href="/updates" className="text-sm font-medium text-brand underline-offset-4 hover:underline" data-testid="whats-new-all">{t('home.whatsNew.all')}</Link>
        )}
      </div>
      <Panel className="p-0">
        <ul className="divide-y">
          {updates.map((u) => (
            <li key={u.id} data-testid="whats-new-item" data-id={u.id}>
              <UpdateRow update={u} unread={isUnread(u, state)} onOpen={() => read(u.id)} />
            </li>
          ))}
        </ul>
      </Panel>
    </section>
  );
}
