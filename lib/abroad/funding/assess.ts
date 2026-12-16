import type { StudyAbroadProfile } from '@/lib/models';
import { timingOf } from './records';
import type { FitRow, FitStatus, FundingAssessment, FundingOutcome, FundingRecord } from './types';

const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ');

function nationalityRow(r: FundingRecord, abroad: StudyAbroadProfile): FitRow {
  const published = r.nationality.note;
  const nat = abroad.student?.nationality;
  if (!nat) return { id: 'nationality', status: 'information-missing', published, student: null, reason: 'Nationality is not in your profile. Scholarship rules depend on citizenship.' };
  if (nat !== 'bangladesh') return { id: 'nationality', status: 'needs-verification', published, student: nat, reason: 'MINO’s scholarship records were read for Bangladeshi citizens only.' };
  const v = r.nationality.verdict;
  if (v === 'verified-not-eligible') return { id: 'nationality', status: 'does-not-meet', published, student: 'Bangladesh', reason: 'The official country list does not include Bangladesh.' };
  if (v === 'not-verified') return { id: 'nationality', status: 'needs-verification', published, student: 'Bangladesh', reason: 'Whether Bangladeshi citizens are included is not confirmed in the record.' };
  if (r.eligibilityStatus !== 'verified') return { id: 'nationality', status: 'needs-verification', published, student: 'Bangladesh', reason: 'The record includes Bangladesh, but its eligibility text is not fully verified or is due for re-checking.' };
  const open = r.nationality.basis === 'open-wording' || r.nationality.basis === 'region-group';
  return { id: 'nationality', status: 'meets', published, student: 'Bangladesh', reason: open ? 'Included by the official wording; Bangladesh is not named individually.' : 'Bangladesh is named in the official text.' };
}

function levelRow(r: FundingRecord, abroad: StudyAbroadProfile): FitRow {
  const published = r.degreeLevels.join(', ');
  const lvl = abroad.degreeLevel;
  if (!lvl) return { id: 'level', status: 'information-missing', published, student: null, reason: 'Your target degree is not set.' };
  const ok = r.degreeLevels.includes(lvl);
  return { id: 'level', status: ok ? 'meets' : 'does-not-meet', published, student: lvl, reason: ok ? 'This degree level is covered.' : 'This scholarship is not for your degree level.' };
}

function subjectRow(r: FundingRecord, abroad: StudyAbroadProfile): FitRow {
  if (!r.subjects) return { id: 'subject', status: 'meets', published: 'No subject limit recorded', student: abroad.subject ?? null, reason: 'MINO’s record lists no subject limit; the official page may still restrict fields.' };
  const subject = abroad.subject;
  const published = r.subjects.join(', ');
  if (!subject) return { id: 'subject', status: 'information-missing', published, student: null, reason: 'Your subject is not set.' };
  const s = norm(subject);
  const ok = r.subjects.some((x) => norm(x).includes(s) || s.includes(norm(x)));
  return { id: 'subject', status: ok ? 'meets' : 'needs-verification', published, student: subject, reason: ok ? 'Your subject matches a listed field.' : 'Your subject is not in the listed fields; a different name may still be accepted, so check the official page.' };
}

function timingRow(r: FundingRecord, now: Date): FitRow {
  const t = timingOf(r.deadline, now);
  if (t === 'open') return { id: 'timing', status: 'meets', published: `Deadline ${r.deadline.iso}`, student: null, reason: 'The call is open on the dates the source gives.' };
  if (t === 'opening-soon') return { id: 'timing', status: 'meets', published: `Opens ${r.deadline.opensIso}`, student: null, reason: 'The call opens soon; prepare now.' };
  if (t === 'deadline-passed') return { id: 'timing', status: 'needs-verification', published: `Deadline ${r.deadline.iso}`, student: null, reason: 'This cycle’s deadline has passed. Check the official page for the next call; none is assumed.' };
  return { id: 'timing', status: 'needs-verification', published: r.deadline.text ?? 'No date published in the record', student: null, reason: 'No single exact date is recorded, so MINO does not call it open or closed.' };
}

const otherRow = (): FitRow => ({ id: 'other', status: 'needs-verification', published: 'Grades, work experience, age, nomination and documents are in the official text', student: null, reason: 'MINO does not check these free-text rules; read them on the official page.' });

/**
 * Requirement-by-requirement view of one scholarship against the student's
 * profile. The outcome is never "eligible": at best "basics met, check the
 * details", because the grade / experience / nomination rules are not checked.
 */
export function assessFunding(r: FundingRecord, abroad: StudyAbroadProfile, now = new Date()): FundingAssessment {
  const rows = [nationalityRow(r, abroad), levelRow(r, abroad), subjectRow(r, abroad), timingRow(r, now), otherRow()];
  const by = (id: FitRow['id']): FitStatus => rows.find((x) => x.id === id)!.status;
  let outcome: FundingOutcome;
  if (by('nationality') === 'does-not-meet' || by('level') === 'does-not-meet') outcome = 'not-eligible';
  else if (by('nationality') === 'meets' && by('level') === 'meets' && by('subject') === 'meets') outcome = 'basics-met-check-details';
  else outcome = 'check-needed';
  return { id: r.id, outcome, rows };
}
