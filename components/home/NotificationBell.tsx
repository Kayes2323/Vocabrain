'use client';

import Link from 'next/link';
import { Bell } from 'lucide-react';
import { useLocale } from '@/components/providers/LocaleProvider';
import { HOME_ROUTES } from '@/lib/home/routes';
import { unreadCount } from '@/lib/home/updates';
import { useUpdatesRead } from '@/lib/home/useUpdatesRead';
import type { HomeUpdate } from '@/lib/home/types';

/**
 * A quiet bell in Home's header. It opens the updates page (the notification inbox replaces that destination in a later phase) and
 * carries a small count only when something is unread. No popup, no sound, no permission request.
 */
export function NotificationBell({ updates }: { updates: HomeUpdate[] }) {
  const { locale, n } = useLocale();
  const { state } = useUpdatesRead();
  if (!HOME_ROUTES.updates) return null;
  const count = unreadCount(updates, state);
  const label = locale === 'bn' ? (count > 0 ? `আপডেট, ${n(count)}টা অপঠিত` : 'আপডেট') : count > 0 ? `Updates, ${count} unread` : 'Updates';
  return (
    <Link href="/updates" aria-label={label} data-testid="notification-bell" data-count={count} className="relative flex size-11 shrink-0 items-center justify-center rounded-full border bg-card text-foreground/80 transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring">
      <Bell className="size-5" aria-hidden />
      {count > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex min-w-[18px] items-center justify-center rounded-full bg-brand px-1 text-[11px] leading-[18px] font-semibold text-brand-foreground tabular-nums" data-testid="bell-badge" aria-hidden>
          {count > 9 ? '9+' : n(count)}
        </span>
      )}
    </Link>
  );
}
