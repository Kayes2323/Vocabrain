'use client';

import Link from 'next/link';
import { Bell } from 'lucide-react';
import { useLocale } from '@/components/providers/LocaleProvider';
import { HOME_ROUTES } from '@/lib/home/routes';
import { useInbox } from '@/lib/home/useInbox';

/**
 * A quiet bell in Home's header. It opens the notification inbox and carries a small count only when something is unread.
 * No popup, no sound, no push and no permission request.
 */
export function NotificationBell() {
  const { locale, n } = useLocale();
  const { unread: count } = useInbox();
  if (!HOME_ROUTES.notifications) return null;
  const label = locale === 'bn' ? (count > 0 ? `নোটিফিকেশন, ${n(count)}টা অপঠিত` : 'নোটিফিকেশন') : count > 0 ? `Notifications, ${count} unread` : 'Notifications';
  return (
    <Link href="/notifications" aria-label={label} data-testid="notification-bell" data-count={count} className="relative flex size-11 shrink-0 items-center justify-center rounded-full border bg-card text-foreground/80 transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring">
      <Bell className="size-5" aria-hidden />
      {count > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex min-w-[18px] items-center justify-center rounded-full bg-brand px-1 text-[11px] leading-[18px] font-semibold text-brand-foreground tabular-nums" data-testid="bell-badge" aria-hidden>
          {count > 9 ? '9+' : n(count)}
        </span>
      )}
    </Link>
  );
}
