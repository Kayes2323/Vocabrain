'use client';

import { useEffect, useState } from 'react';
import { auth } from '@/lib/firebase';
import { useAuth } from '@/components/providers/AuthProvider';

export type DevScenarioInfo = { id: string; group: string; title: string; what: string; ai: boolean };
export type DevState = { status: 'loading' | 'denied' | 'unverified' | 'error' } | { status: 'allowed'; ai: boolean; scenarios: DevScenarioInfo[] };

/** Asks the server (never the browser) whether this signed-in account may open the Developer check. */
export function useDevAccess(): DevState {
  const { user, isGuest } = useAuth();
  const [state, setState] = useState<DevState>({ status: 'loading' });
  useEffect(() => {
    let cancelled = false;
    if (!user || isGuest || !auth?.currentUser) {
      setState({ status: 'denied' });
      return;
    }
    (async () => {
      try {
        const token = await auth!.currentUser!.getIdToken();
        const res = await fetch('/api/dev/check', { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' });
        const body = (await res.json().catch(() => null)) as { allowed?: boolean; reason?: string; ai?: boolean; scenarios?: DevScenarioInfo[] } | null;
        if (cancelled) return;
        if (body?.allowed && body.scenarios) setState({ status: 'allowed', ai: Boolean(body.ai), scenarios: body.scenarios });
        else setState({ status: body?.reason === 'not_verified' ? 'unverified' : 'denied' });
      } catch {
        if (!cancelled) setState({ status: 'error' });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [user, isGuest]);
  return state;
}
