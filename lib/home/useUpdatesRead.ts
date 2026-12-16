'use client';

import { useCallback } from 'react';
import { useProfile } from '@/components/providers/ProfileProvider';
import { toggleMute, type NotificationKind } from './notifications';
import { markAllRead, markRead } from './updates';

/** The student's read state and inbox choices, stored in their profile (device-local for guests, Firestore when signed in). */
export function useUpdatesRead() {
  const { profile, updateProfile } = useProfile();
  const state = profile?.updates;
  const read = useCallback((id: string) => updateProfile((p) => (p.updates?.readIds.includes(id) ? p : { ...p, updates: markRead(p.updates, id) })), [updateProfile]);
  const readAll = useCallback(() => updateProfile((p) => ({ ...p, updates: markAllRead(p.updates, new Date().toISOString()) })), [updateProfile]);
  const mute = useCallback((kind: NotificationKind) => updateProfile((p) => ({ ...p, updates: toggleMute(p.updates, kind) })), [updateProfile]);
  return { state, read, readAll, mute, ready: Boolean(profile) };
}
