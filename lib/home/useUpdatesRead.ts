'use client';

import { useCallback } from 'react';
import { useProfile } from '@/components/providers/ProfileProvider';
import { markAllRead, markRead } from './updates';

/** The student's read state for updates, stored in their profile (device-local for guests, Firestore when signed in). */
export function useUpdatesRead() {
  const { profile, updateProfile } = useProfile();
  const state = profile?.updates;
  const read = useCallback((id: string) => updateProfile((p) => (p.updates?.readIds.includes(id) ? p : { ...p, updates: markRead(p.updates, id) })), [updateProfile]);
  const readAll = useCallback(() => updateProfile((p) => ({ ...p, updates: markAllRead(p.updates, new Date().toISOString()) })), [updateProfile]);
  return { state, read, readAll, ready: Boolean(profile) };
}
