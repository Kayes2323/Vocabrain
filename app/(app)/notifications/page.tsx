'use client';

import Link from 'next/link';
import { AlertTriangle, Bell, CalendarDays, Check, CheckCheck, Gift, Megaphone, Play, Sparkles, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState, PageHeader, Panel, StatusChip } from '@/components/ds';
import { formatDate } from '@/components/updates/UpdateRow';
import { useLocale } from '@/components/providers/LocaleProvider';
import { MUTABLE_KINDS, isMuted, type InboxItem, type NotificationKind } from '@/lib/home/notifications';
import { localized } from '@/lib/home/select';
import { isUnread } from '@/lib/home/updates';
import { useInbox } from '@/lib/home/useInbox';
import { cn } from '@/lib/utils';

const ICON: Record<NotificationKind, LucideIcon> = { system: AlertTriangle, announcement: Megaphone, feature: Sparkles, event: CalendarDays, offer: Gift, video: Play };
const KIND_LABEL: Record<NotificationKind, { en: string; bn: string }> = {
  system: { en: 'System notice', bn: 'সিস্টেম নোটিশ' },
  announcement: { en: 'Announcements', bn: 'ঘোষণা' },
  feature: { en: 'Feature updates', bn: 'ফিচার আপডেট' },
  event: { en: 'Events', bn: 'ইভেন্ট' },
  offer: { en: 'Offers', bn: 'অফার' },
  video: { en: 'New videos', bn: 'নতুন ভিডিও' },
};

const TEXT = {
  en: {
    title: 'Notifications',
    subtitle: 'News from MINO, inside the app. Nothing is sent to your phone.',
    back: 'Home',
    markAll: 'Mark all as read',
    markOne: 'Mark as read',
    allRead: 'You are all caught up',
    unread: (n: number) => `${n} unread`,
    important: 'Important',
    emptyTitle: 'No notifications',
    emptyBody: 'When MINO has news, a new video or an important notice, it appears here.',
    seeUpdates: 'All updates',
    seeVideos: 'Video library',
    settings: 'What appears here',
    settingsNote: 'Switch off the kinds you do not want. System notices about the service always stay on. Push notifications to your phone are not available yet, and MINO never asks for notification permission on its own.',
    on: 'On',
    off: 'Off',
    always: 'Always on',
  },
  bn: {
    title: 'নোটিফিকেশন',
    subtitle: 'অ্যাপের ভেতরেই MINO-র খবর। আপনার ফোনে কিছু পাঠানো হয় না।',
    back: 'হোম',
    markAll: 'সব পড়া হয়েছে চিহ্নিত করুন',
    markOne: 'পড়া হয়েছে',
    allRead: 'সব পড়া শেষ',
    unread: (n: number) => `${n}টা অপঠিত`,
    important: 'গুরুত্বপূর্ণ',
    emptyTitle: 'কোনো নোটিফিকেশন নেই',
    emptyBody: 'MINO-র কোনো খবর, নতুন ভিডিও বা জরুরি নোটিশ থাকলে এখানে আসবে।',
    seeUpdates: 'সব আপডেট',
    seeVideos: 'ভিডিও লাইব্রেরি',
    settings: 'এখানে কী কী আসবে',
    settingsNote: 'যে ধরনের খবর চান না, সেগুলো বন্ধ করুন। সার্ভিস নিয়ে সিস্টেম নোটিশ সবসময় চালু থাকে। ফোনে পুশ নোটিফিকেশন এখনও নেই, আর MINO নিজে থেকে কখনও নোটিফিকেশনের অনুমতি চায় না।',
    on: 'চালু',
    off: 'বন্ধ',
    always: 'সবসময় চালু',
  },
} as const;

/** The notification inbox: a calm list of what MINO published, with unread marks, read actions and a few switches. In-app only. */
export default function NotificationsPage() {
  const { locale, n } = useLocale();
  const lang = locale === 'bn' ? 'bn' : 'en';
  const T = TEXT[lang];
  const { items, unread, state, read, readAll, mute } = useInbox();

  return (
    <div className="mx-auto max-w-2xl space-y-5" data-testid="notifications-page">
      <PageHeader title={T.title} subtitle={T.subtitle} backHref="/" backLabel={T.back} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground" aria-live="polite" data-testid="inbox-unread">{unread > 0 ? T.unread(unread) : T.allRead}</p>
        <Button type="button" variant="outline" size="sm" onClick={readAll} disabled={unread === 0} data-testid="inbox-mark-all">
          <CheckCheck /> {T.markAll}
        </Button>
      </div>

      {items.length === 0 ? (
        <EmptyState icon={Bell} title={T.emptyTitle} description={T.emptyBody} />
      ) : (
        <Panel className="p-0">
          <ul className="divide-y" data-testid="inbox-list">
            {items.map((item) => (
              <Row key={item.key} item={item} unread={isUnread({ id: item.readKey, publishedAt: item.at }, state)} lang={lang} T={T} onOpen={() => read(item.readKey)} onMark={() => read(item.readKey)} />
            ))}
          </ul>
        </Panel>
      )}

      <div className="flex flex-wrap gap-2 text-sm">
        <Link href="/updates" className="font-medium text-brand underline-offset-4 hover:underline">{T.seeUpdates}</Link>
        <span aria-hidden className="text-muted-foreground">·</span>
        <Link href="/videos" className="font-medium text-brand underline-offset-4 hover:underline">{T.seeVideos}</Link>
      </div>

      <details className="rounded-2xl border bg-card" data-testid="inbox-settings">
        <summary className="cursor-pointer px-4 py-3 text-sm font-medium">{T.settings}</summary>
        <div className="space-y-3 border-t px-4 py-3">
          <p className="text-xs text-muted-foreground">{T.settingsNote}</p>
          <ul className="space-y-2">
            <li className="flex items-center justify-between gap-3 text-sm">
              <span>{KIND_LABEL.system[lang]}</span>
              <StatusChip>{T.always}</StatusChip>
            </li>
            {MUTABLE_KINDS.map((k) => {
              const off = isMuted(state, k);
              return (
                <li key={k} className="flex items-center justify-between gap-3 text-sm">
                  <span>{KIND_LABEL[k][lang]}</span>
                  <button type="button" role="switch" aria-checked={!off} aria-label={KIND_LABEL[k][lang]} data-kind={k} onClick={() => mute(k)} className={cn('h-8 min-w-16 rounded-full border px-3 text-xs font-semibold transition-colors', off ? 'bg-card text-muted-foreground' : 'border-brand bg-brand text-brand-foreground')}>
                    {off ? T.off : T.on}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </details>
      <p className="sr-only">{n(items.length)}</p>
    </div>
  );
}

function Row({ item, unread, lang, T, onOpen, onMark }: { item: InboxItem; unread: boolean; lang: 'en' | 'bn'; T: (typeof TEXT)['en'] | (typeof TEXT)['bn']; onOpen: () => void; onMark: () => void }) {
  const Icon = ICON[item.kind];
  const title = localized(item.title, lang);
  const message = localized(item.message, lang);
  return (
    <li className="flex items-start gap-3 px-4 py-3.5" data-testid="inbox-item" data-key={item.key} data-kind={item.kind} data-unread={unread ? 'true' : 'false'} data-important={item.important ? 'true' : 'false'}>
      <span className={cn('mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full', item.important ? 'bg-tint-yellow text-tint-yellow-fg' : 'bg-brand-soft text-brand')} aria-hidden>
        <Icon className="size-[18px]" />
      </span>
      <Link href={item.href} onClick={onOpen} className="min-w-0 flex-1 space-y-0.5" data-testid="inbox-link">
        <span className="flex flex-wrap items-center gap-2">
          {item.important && <StatusChip tone="warning">{T.important}</StatusChip>}
          <span className="text-xs text-muted-foreground tabular-nums">{formatDate(item.at, lang)}</span>
        </span>
        <span className="flex items-start gap-2">
          {unread && <span className="mt-2 size-2 shrink-0 rounded-full bg-brand" aria-hidden />}
          <span className="block text-[15px] leading-snug font-semibold" lang={title.fellBack ? 'en' : lang}>
            {unread && <span className="sr-only">{lang === 'bn' ? 'অপঠিত: ' : 'Unread: '}</span>}
            {title.text}
          </span>
        </span>
        <span className="line-clamp-2 block text-sm text-muted-foreground" lang={message.fellBack ? 'en' : lang}>{message.text}</span>
      </Link>
      {unread && (
        <button type="button" onClick={onMark} aria-label={T.markOne} title={T.markOne} data-testid="inbox-mark-one" className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring">
          <Check className="size-4" aria-hidden />
        </button>
      )}
    </li>
  );
}
