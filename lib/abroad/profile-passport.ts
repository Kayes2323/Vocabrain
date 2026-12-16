import type { StudyAbroadProfile } from '@/lib/models';
import { profileAnswer, type ProfileQuestionId } from './profile-questions';

/**
 * Study Profile Passport: what the student has told us, grouped, with the
 * features each answer feeds. Pure and deterministic. "Readiness" says whether a
 * feature has enough of the student's answers to give a useful result. It is
 * never an admission chance, and a missing answer is never filled in.
 */
export const PASSPORT_GROUPS = ['goal', 'academic', 'language', 'finance', 'preference'] as const;
export type PassportGroup = (typeof PASSPORT_GROUPS)[number];

export const PASSPORT_FEATURES = ['countryMatch', 'programmeSearch', 'eligibility', 'cost'] as const;
export type PassportFeature = (typeof PASSPORT_FEATURES)[number];

/** Goal fields live on the abroad profile itself (set in setup); the rest are profile questions. */
export type PassportFieldId = 'degreeLevel' | 'subject' | 'targetIntake' | 'dreamCountry' | ProfileQuestionId;

export interface PassportField {
  id: PassportFieldId;
  group: PassportGroup;
  /** The features this answer changes the result of. */
  feeds: readonly PassportFeature[];
  /** Counted toward "recommendation readiness" of every feature in `feeds`. */
  critical?: boolean;
  /** Where the answer is edited. Goal fields are edited in setup, the rest in place. */
  editIn: 'setup' | 'profile';
}

const F = (id: PassportFieldId, group: PassportGroup, feeds: readonly PassportFeature[], opts: { critical?: boolean; editIn?: 'setup' | 'profile' } = {}): PassportField => ({
  id,
  group,
  feeds,
  critical: opts.critical,
  editIn: opts.editIn ?? 'profile',
});

export const PASSPORT_FIELDS: readonly PassportField[] = [
  F('degreeLevel', 'goal', ['countryMatch', 'programmeSearch', 'eligibility'], { critical: true, editIn: 'setup' }),
  F('subject', 'goal', ['programmeSearch', 'eligibility'], { critical: true, editIn: 'setup' }),
  F('targetIntake', 'goal', ['programmeSearch'], { editIn: 'setup' }),
  F('dreamCountry', 'goal', ['countryMatch'], { editIn: 'setup' }),

  F('nationality', 'academic', ['eligibility', 'cost'], { critical: true }),
  F('educationLevel', 'academic', ['eligibility'], { critical: true }),
  F('educationField', 'academic', ['eligibility']),
  F('educationStatus', 'academic', ['eligibility']),
  F('graduationYear', 'academic', ['eligibility']),
  F('curriculum', 'academic', ['eligibility']),
  F('board', 'academic', ['eligibility']),
  F('result', 'academic', ['eligibility'], { critical: true }),
  F('gapYears', 'academic', ['eligibility']),

  F('englishLevel', 'language', ['eligibility']),
  F('englishTestStatus', 'language', ['eligibility'], { critical: true }),
  F('ielts', 'language', ['eligibility', 'programmeSearch']),
  F('ieltsListening', 'language', ['eligibility']),
  F('ieltsReading', 'language', ['eligibility']),
  F('ieltsWriting', 'language', ['eligibility']),
  F('ieltsSpeaking', 'language', ['eligibility']),
  F('ieltsTestMonth', 'language', ['eligibility']),
  F('plannedIelts', 'language', ['eligibility']),
  F('plannedTestMonth', 'language', ['eligibility']),
  F('korean', 'language', ['eligibility', 'programmeSearch']),

  F('tuitionBudget', 'finance', ['countryMatch', 'programmeSearch', 'cost'], { critical: true }),
  F('livingBudget', 'finance', ['cost'], { critical: true }),
  F('totalBudget', 'finance', ['countryMatch', 'cost']),
  F('fundingNeed', 'finance', ['countryMatch', 'cost'], { critical: true }),

  F('studyLanguage', 'preference', ['countryMatch', 'programmeSearch'], { critical: true }),
  F('universityType', 'preference', ['programmeSearch']),
  F('city', 'preference', ['programmeSearch']),
  F('preferredSubjects', 'preference', ['programmeSearch']),
  F('rankingPreference', 'preference', ['programmeSearch']),
  F('passport', 'preference', []),
  F('consent', 'preference', []),
];

/** An IELTS score saved before the test-status question existed counts as "taken". */
const testStatus = (abroad: StudyAbroadProfile) => abroad.student?.english?.testStatus ?? (abroad.student?.english?.ielts !== undefined ? 'taken' : undefined);

const has = (abroad: StudyAbroadProfile, id: PassportFieldId): boolean => {
  switch (id) {
    case 'englishTestStatus':
      return testStatus(abroad) !== undefined;
    case 'degreeLevel':
      return !!abroad.degreeLevel;
    case 'subject':
      return !!abroad.subject?.trim();
    case 'targetIntake':
      return !!abroad.targetIntake;
    case 'dreamCountry':
      return !!abroad.dreamCountryCode || !!abroad.preferredCountryCodes?.length;
    default:
      return profileAnswer(abroad, id) !== undefined;
  }
};

/**
 * An English-test field only matters once it applies: subscores and the test month
 * after a test was taken; the planned target and month when one is planned.
 * A field that does not apply is neither "missing" nor counted.
 */
const applies = (abroad: StudyAbroadProfile, id: PassportFieldId): boolean => {
  const status = testStatus(abroad);
  if (['ielts', 'ieltsListening', 'ieltsReading', 'ieltsWriting', 'ieltsSpeaking', 'ieltsTestMonth'].includes(id)) return status === 'taken';
  if (['plannedIelts', 'plannedTestMonth'].includes(id)) return status === 'planned';
  return true;
};

export interface PassportGroupStatus {
  group: PassportGroup;
  answered: number;
  total: number;
  /** Fields that apply and are still empty, in display order. */
  missing: PassportFieldId[];
}

export type Readiness = 'ready' | 'partial' | 'not-ready';

export interface FeatureReadiness {
  feature: PassportFeature;
  readiness: Readiness;
  /** Critical answers still missing for this feature. */
  missingCritical: PassportFieldId[];
  /** Answers already given that this feature uses. */
  using: PassportFieldId[];
}

export interface PassportStatus {
  answered: number;
  total: number;
  /** Whole percent of applicable fields answered; "profile completeness", not an admission chance. */
  percent: number;
  groups: PassportGroupStatus[];
  features: FeatureReadiness[];
  /** The single best next question: the first missing critical field, then the first missing field. */
  next?: PassportFieldId;
}

export function passportStatus(abroad: StudyAbroadProfile): PassportStatus {
  const live = PASSPORT_FIELDS.filter((f) => applies(abroad, f.id));
  const groups: PassportGroupStatus[] = PASSPORT_GROUPS.map((group) => {
    const fields = live.filter((f) => f.group === group);
    const missing = fields.filter((f) => !has(abroad, f.id)).map((f) => f.id);
    return { group, answered: fields.length - missing.length, total: fields.length, missing };
  });
  const answered = groups.reduce((n, g) => n + g.answered, 0);
  const total = groups.reduce((n, g) => n + g.total, 0);

  const features: FeatureReadiness[] = PASSPORT_FEATURES.map((feature) => {
    const used = live.filter((f) => f.feeds.includes(feature));
    const critical = used.filter((f) => f.critical);
    const missingCritical = critical.filter((f) => !has(abroad, f.id)).map((f) => f.id);
    const using = used.filter((f) => has(abroad, f.id)).map((f) => f.id);
    const readiness: Readiness = missingCritical.length === 0 ? 'ready' : missingCritical.length < critical.length ? 'partial' : 'not-ready';
    return { feature, readiness, missingCritical, using };
  });

  const firstCritical = features.flatMap((f) => f.missingCritical)[0];
  const firstAny = groups.flatMap((g) => g.missing)[0];
  return { answered, total, percent: total === 0 ? 0 : Math.round((answered / total) * 100), groups, features, next: firstCritical ?? firstAny };
}

/** Which features use one answer (for the "this answer is used for…" line). */
export const featuresFor = (id: PassportFieldId): readonly PassportFeature[] => PASSPORT_FIELDS.find((f) => f.id === id)?.feeds ?? [];

/**
 * The profile as a plain object the student can download or paste. Only what they
 * entered: nothing computed, nothing guessed, and no document numbers (none are collected).
 */
export function exportPassport(abroad: StudyAbroadProfile, now = new Date()) {
  return {
    exportedAt: now.toISOString(),
    goal: {
      degreeLevel: abroad.degreeLevel ?? null,
      subject: abroad.subject ?? null,
      targetIntake: abroad.targetIntake ?? null,
      preferredCountryCodes: abroad.preferredCountryCodes ?? [],
      dreamCountryCode: abroad.dreamCountryCode ?? null,
    },
    answers: abroad.student ?? {},
  };
}

/** Removes every profile-question answer; the goal, shortlist, journey and documents are left as they are. */
export const deleteAnswers = (abroad: StudyAbroadProfile): StudyAbroadProfile => {
  const { student: _student, ...rest } = abroad;
  return rest;
};

/** The fields of one group that apply to this student, in display order. */
export const fieldsOf = (abroad: StudyAbroadProfile, group: PassportGroup): PassportField[] =>
  PASSPORT_FIELDS.filter((f) => f.group === group && applies(abroad, f.id));

/** Whether a field is answered. */
export const isAnswered = has;

/** Questions to ask next, best first: critical gaps (in feature order), then any other gap. Goal fields are edited in setup, so they are left out. */
export function nextQuestions(abroad: StudyAbroadProfile, skipped: readonly PassportFieldId[] = []): ProfileQuestionId[] {
  const s = passportStatus(abroad);
  const ordered = [...s.features.flatMap((f) => f.missingCritical), ...s.groups.flatMap((g) => g.missing)];
  const out: ProfileQuestionId[] = [];
  for (const id of ordered) {
    const f = PASSPORT_FIELDS.find((x) => x.id === id);
    if (f?.editIn !== 'profile' || skipped.includes(id) || out.includes(id as ProfileQuestionId)) continue;
    out.push(id as ProfileQuestionId);
  }
  return out;
}
