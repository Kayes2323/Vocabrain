/**
 * Updates Center rules: filtering by category, the ended (archive) split, and read state. All pure.
 * Read state is per student and tiny (`UpdatesReadState`): "mark all as read" moves one timestamp, so it scales with no per-update,
 * per-student write at publish time.
 */
import type { UpdatesReadState } from '@/lib/models/profile';
import { isLive } from './select';
import type { HomeUpdate, UpdateCategory } from './types';

export const UPDATE_CATEGORIES: UpdateCategory[] = ['announcement', 'feature', 'system', 'event', 'offer'];
export type UpdateFilter = 'all' | UpdateCategory;
export const PAGE_SIZE = 10;
const READ_IDS_CAP = 200;

const byNewest = (a: HomeUpdate, b: HomeUpdate) => Number(!!b.pinned) - Number(!!a.pinned) || Date.parse(b.publishedAt) - Date.parse(a.publishedAt);

/** Published and still current. Drafts, scheduled, archived and expired items are not here. */
export function currentUpdates(updates: readonly HomeUpdate[], now: number, filter: UpdateFilter = 'all'): HomeUpdate[] {
  return updates
    .filter((u) => isLive({ status: u.status, endsAt: u.endsAt }, now) && Date.parse(u.publishedAt) <= now && (filter === 'all' || u.category === filter))
    .sort(byNewest);
}

/** Published but past their end date (a finished offer or event). Shown apart, clearly marked as ended, never as active. */
export function endedUpdates(updates: readonly HomeUpdate[], now: number, filter: UpdateFilter = 'all'): HomeUpdate[] {
  return updates
    .filter((u) => u.status === 'published' && u.endsAt !== undefined && Date.parse(u.endsAt) <= now && (filter === 'all' || u.category === filter))
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

export function isUnread(update: Pick<HomeUpdate, 'id' | 'publishedAt'>, state: UpdatesReadState | undefined): boolean {
  if (state?.readIds.includes(update.id)) return false;
  if (state?.allReadAt && Date.parse(update.publishedAt) <= Date.parse(state.allReadAt)) return false;
  return true;
}

export const unreadCount = (updates: readonly HomeUpdate[], state: UpdatesReadState | undefined) => updates.filter((u) => isUnread(u, state)).length;

export function markRead(state: UpdatesReadState | undefined, id: string): UpdatesReadState {
  const base = state ?? { readIds: [] };
  if (base.readIds.includes(id)) return base;
  return { ...base, readIds: [...base.readIds, id].slice(-READ_IDS_CAP) };
}

/** Everything published so far counts as read. Later updates are unread again. The id list is no longer needed. */
export function markAllRead(state: UpdatesReadState | undefined, now: string): UpdatesReadState {
  return { ...state, readIds: [], allReadAt: now };
}

export const categoryCounts = (updates: readonly HomeUpdate[], now: number): Record<UpdateFilter, number> => {
  const out = { all: 0 } as Record<UpdateFilter, number>;
  for (const c of UPDATE_CATEGORIES) out[c] = 0;
  for (const u of currentUpdates(updates, now)) {
    out.all++;
    out[u.category]++;
  }
  return out;
};

export const findUpdate = (updates: readonly HomeUpdate[], id: string, now: number): HomeUpdate | undefined =>
  updates.find((u) => u.id === id && u.status === 'published' && Date.parse(u.publishedAt) <= now);
