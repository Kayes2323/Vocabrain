/**
 * The notification inbox: a quiet, in-app list built from published updates and videos. Nothing is pushed to the phone; there is
 * no permission prompt. A system notice is "important" and cannot be muted; every other kind can be switched off.
 * Read state is shared with the Updates pages: an update's read key is its id, a video's is `video:<id>`.
 */
import type { UpdatesReadState } from '@/lib/models/profile';
import { currentUpdates, isUnread } from './updates';
import { liveVideos } from './videos';
import type { HomeUpdate, HomeVideo, UpdateCategory } from './types';

export type NotificationKind = UpdateCategory | 'video';
export const NOTIFICATION_KINDS: NotificationKind[] = ['system', 'announcement', 'feature', 'event', 'offer', 'video'];
/** Kinds a student may switch off. */
export const MUTABLE_KINDS: NotificationKind[] = ['announcement', 'feature', 'event', 'offer', 'video'];
const INBOX_LIMIT = 50;

export interface InboxItem {
  /** Unique in the list. */
  key: string;
  /** What read state is stored under. */
  readKey: string;
  kind: NotificationKind;
  important: boolean;
  title: { en: string; bn?: string };
  message: { en: string; bn?: string };
  at: string;
  /** The page it opens: an update, or a video. */
  href: string;
}

export const isMuted = (state: UpdatesReadState | undefined, kind: NotificationKind) => kind !== 'system' && Boolean(state?.mutedKinds?.includes(kind));

export function toggleMute(state: UpdatesReadState | undefined, kind: NotificationKind): UpdatesReadState {
  const base = state ?? { readIds: [] };
  if (kind === 'system') return base;
  const muted = new Set(base.mutedKinds ?? []);
  if (muted.has(kind)) muted.delete(kind);
  else muted.add(kind);
  return { ...base, mutedKinds: [...muted] };
}

export function buildInbox(updates: readonly HomeUpdate[], videos: readonly HomeVideo[], now: number, state: UpdatesReadState | undefined): InboxItem[] {
  const fromUpdates: InboxItem[] = currentUpdates(updates, now).map((u) => ({
    key: `update:${u.id}`,
    readKey: u.id,
    kind: u.category,
    important: u.category === 'system',
    title: u.title,
    message: u.summary,
    at: u.publishedAt,
    href: `/updates/${u.id}`,
  }));
  const fromVideos: InboxItem[] = liveVideos(videos, now).map((v) => ({
    key: `video:${v.id}`,
    readKey: `video:${v.id}`,
    kind: 'video',
    important: false,
    title: v.title,
    message: v.description ?? v.title,
    at: v.publishedAt,
    href: `/videos/${v.id}`,
  }));
  return [...fromUpdates, ...fromVideos]
    .filter((i) => !isMuted(state, i.kind))
    .sort((a, b) => {
      // An unread important notice first, then newest first.
      const ia = a.important && isUnread({ id: a.readKey, publishedAt: a.at }, state) ? 1 : 0;
      const ib = b.important && isUnread({ id: b.readKey, publishedAt: b.at }, state) ? 1 : 0;
      return ib - ia || Date.parse(b.at) - Date.parse(a.at);
    })
    .slice(0, INBOX_LIMIT);
}

export const inboxUnread = (items: readonly InboxItem[], state: UpdatesReadState | undefined) => items.filter((i) => isUnread({ id: i.readKey, publishedAt: i.at }, state)).length;
