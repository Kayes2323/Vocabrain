'use client';

import { useMemo } from 'react';
import { buildInbox, inboxUnread } from './notifications';
import { useHomeContent } from './useHomeContent';
import { useUpdatesRead } from './useUpdatesRead';

/** The notification inbox for the current student: items, unread count and the actions on them. */
export function useInbox() {
  const { now, updates, videos } = useHomeContent();
  const read = useUpdatesRead();
  const items = useMemo(() => buildInbox(updates, videos, now, read.state), [updates, videos, now, read.state]);
  const unread = useMemo(() => inboxUnread(items, read.state), [items, read.state]);
  return { ...read, items, unread, now };
}
