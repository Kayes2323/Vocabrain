import { collection, deleteDoc, doc, getDoc, getDocs, setDoc, type Firestore } from 'firebase/firestore';
import { isValidReport, type BandReport } from '@/lib/engine/band-history';
import { readJSON, writeJSON } from './local-store';

/**
 * Persistence for results saved from the Band Planner. Guests use localStorage;
 * signed-in students use users/{uid}/bandReports/{id}. Ids are deterministic
 * (see reportId), so saving the same result twice is a no-op, never a duplicate.
 * The user id always comes from the signed-in session; Firestore rules enforce ownership.
 */
export interface BandReportRepository {
  list(userId: string): Promise<BandReport[]>;
  /** Resolves true if stored, false if an identical report already existed. */
  save(userId: string, report: BandReport): Promise<boolean>;
  remove(userId: string, id: string): Promise<void>;
}

const newestFirst = (a: BandReport, b: BandReport) => b.createdAt.localeCompare(a.createdAt);
const localKey = (userId: string) => `vocabbrain:bandReports:${userId}`;
const readLocal = (userId: string) => readJSON<Record<string, BandReport>>(localKey(userId)) ?? {};

export const localBandReportRepository: BandReportRepository = {
  async list(userId) {
    return Object.values(readLocal(userId)).filter(isValidReport).sort(newestFirst);
  },
  async save(userId, report) {
    const all = readLocal(userId);
    if (all[report.id]) return false;
    writeJSON(localKey(userId), { ...all, [report.id]: report });
    return true;
  },
  async remove(userId, id) {
    const { [id]: _removed, ...rest } = readLocal(userId);
    writeJSON(localKey(userId), rest);
  },
};

export function createFirestoreBandReportRepository(db: Firestore): BandReportRepository {
  const col = (userId: string) => collection(db, 'users', userId, 'bandReports');
  return {
    async list(userId) {
      const snap = await getDocs(col(userId));
      return snap.docs.map((d) => d.data()).filter(isValidReport).sort(newestFirst);
    },
    async save(userId, report) {
      const ref = doc(col(userId), report.id);
      if ((await getDoc(ref)).exists()) return false;
      await setDoc(ref, JSON.parse(JSON.stringify(report)));
      return true;
    },
    async remove(userId, id) {
      await deleteDoc(doc(col(userId), id));
    },
  };
}
