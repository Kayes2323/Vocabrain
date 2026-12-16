'use client';

import { useMemo } from 'react';
import { useAuth } from '@/components/providers/AuthProvider';
import { db } from '@/lib/firebase';
import { createFirestoreBandReportRepository, localBandReportRepository } from '@/lib/services/band-report-repository';

/** Saved Band Planner results: Firestore for signed-in students, this device for guests. */
export function useBandReports() {
  const { user, isGuest } = useAuth();
  const repository = useMemo(() => (!isGuest && db ? createFirestoreBandReportRepository(db) : localBandReportRepository), [isGuest]);
  return { repository, userId: user?.uid ?? 'guest' };
}
