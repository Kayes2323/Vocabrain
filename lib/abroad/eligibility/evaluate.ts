import { usableValue } from '@/lib/abroad/catalog/fact';
import { exactSubject, relatedSubjects } from '@/lib/abroad/catalog/taxonomy';
import type { CatalogIntake, CatalogProgramme, CatalogSource, DeadlineValue, Requirement, RequirementValue } from '@/lib/abroad/catalog/types';
import type { PassportFieldId } from '@/lib/abroad/profile-passport';
import type { StudyAbroadProfile } from '@/lib/models';
import type { ActionItem, Bucket, EvaluateOptions, Evaluation, PreferenceNote, Reason, RequirementResult } from './types';

/**
 * Deterministic eligibility engine. It compares what a source published (the
 * catalog) with what the student told us (the profile), requirement by
 * requirement. Rules:
 *  - Unknown, conflicted or not-verified source values never produce "meets".
 *  - A missing student answer is "information-missing", never assumed.
 *  - Prose is never interpreted: only structured fields are compared.
 *  - Nothing is converted (currency, grade scale, tuition period).
 *  - No score, percentage or probability. The bucket follows from the rows.
 */

const MONTHS_IN_CYCLE = 12;

type Student = NonNullable<StudyAbroadProfile['student']>;

const reason = (code: string, params?: Reason['params']): Reason => ({ code, ...(params ? { params } : {}) });

/** Rules of one kind: the usable ones, and whether any record of that kind is conflicted or unusable. */
function rulesOf(p: CatalogProgramme, kind: RequirementValue['kind']) {
  const all = p.requirements.filter((r) => r.kind === kind);
  const usable = all.flatMap((r) => {
    const v = usableValue(r.fact);
    return v && v.kind === kind ? [{ req: r, value: v }] : [];
  });
  return { all, usable, conflicted: all.some((r) => r.fact.conflict) };
}

const sourceOf = (r: Requirement | undefined): CatalogSource | null => r?.fact.source ?? null;

const base = (id: RequirementResult['id'], critical: boolean): Pick<RequirementResult, 'id' | 'critical' | 'published' | 'studentValue' | 'source' | 'factStatus'> => ({
  id,
  critical,
  published: null,
  studentValue: null,
  source: null,
  factStatus: null,
});

// ------------------------------------------------------------------ individual requirements

function levelRow(p: CatalogProgramme, abroad: StudyAbroadProfile): RequirementResult {
  const row = { ...base('level', true), published: p.levelAsStated ?? p.level, studentValue: abroad.degreeLevel ?? null, factStatus: p.status };
  if (!abroad.degreeLevel) return { ...row, status: 'information-missing', reason: reason('level-profile-missing'), needs: ['degreeLevel'] };
  // A level that does not fit MINO's list (e.g. a single-cycle medicine degree) is never matched by guessing.
  if (p.level === 'other') return { ...row, status: 'needs-verification', reason: reason('level-other', { level: p.levelAsStated ?? 'other' }) };
  if (p.level !== abroad.degreeLevel) return { ...row, status: 'does-not-meet', reason: reason('level-mismatch', { programme: p.level, student: abroad.degreeLevel }) };
  // The title and level identify the programme; a record nobody has checked cannot confirm it.
  if (p.status === 'not-verified' || p.status === 'needs-review') return { ...row, status: 'needs-verification', reason: reason('level-record-unverified') };
  return { ...row, status: 'meets', reason: reason('level-match') };
}

function qualificationRow(p: CatalogProgramme, s: Student): RequirementResult {
  const { all, usable, conflicted } = rulesOf(p, 'academic');
  const education = s.education?.level;
  const row = { ...base('qualification', true), studentValue: education ?? null };
  if (conflicted) return { ...row, status: 'needs-verification', reason: reason('qualification-conflict') };
  if (!usable.length) return { ...row, status: 'needs-verification', reason: reason('qualification-not-published'), factStatus: all[0]?.fact.status ?? null, source: sourceOf(all[0]) };
  const published = usable.map((u) => (u.value.kind === 'academic' ? u.value.text : '')).join(' ');
  const first = usable[0].req;
  const structured = usable.flatMap((u) => (u.value.kind === 'academic' && u.value.acceptsQualifications ? [u.value.acceptsQualifications] : []));
  const full = { ...row, published, source: sourceOf(first), factStatus: first.fact.status };
  if (!structured.length) {
    if (!education) return { ...full, status: 'information-missing', reason: reason('qualification-text-profile-missing'), needs: ['educationLevel'] };
    return { ...full, status: 'needs-verification', reason: reason('qualification-text') };
  }
  if (!education) return { ...full, status: 'information-missing', reason: reason('qualification-profile-missing'), needs: ['educationLevel'] };
  const accepted = new Set(structured.flat());
  return accepted.has(education)
    ? { ...full, status: 'meets', reason: reason('qualification-accepted', { qualification: education }) }
    : { ...full, status: 'does-not-meet', reason: reason('qualification-not-accepted', { qualification: education }) };
}

function nationalityRow(p: CatalogProgramme, s: Student): RequirementResult {
  const { all, usable, conflicted } = rulesOf(p, 'nationality');
  const row = { ...base('nationality', true), studentValue: s.nationality ?? null };
  if (conflicted) return { ...row, status: 'needs-verification', reason: reason('nationality-conflict') };
  if (!usable.length) return { ...row, status: 'needs-verification', reason: reason('nationality-not-published'), factStatus: all[0]?.fact.status ?? null, source: sourceOf(all[0]) };
  const first = usable[0].req;
  const published = usable.map((u) => (u.value.kind === 'nationality' ? u.value.text : '')).join(' ');
  const full = { ...row, published, source: sourceOf(first), factStatus: first.fact.status };
  const structured = usable.flatMap((u) => (u.value.kind === 'nationality' && u.value.acceptsNationalities !== undefined ? [u.value.acceptsNationalities] : []));
  if (!structured.length) {
    if (!s.nationality) return { ...full, status: 'information-missing', reason: reason('nationality-text-profile-missing'), needs: ['nationality'] };
    return { ...full, status: 'needs-verification', reason: reason('nationality-text') };
  }
  if (structured.some((a) => a === 'all')) return { ...full, status: 'meets', reason: reason('nationality-open') };
  if (!s.nationality) return { ...full, status: 'information-missing', reason: reason('nationality-profile-missing'), needs: ['nationality'] };
  const accepted = new Set(structured.flatMap((a) => (a === 'all' ? [] : a)));
  return accepted.has(s.nationality)
    ? { ...full, status: 'meets', reason: reason('nationality-accepted') }
    : { ...full, status: 'does-not-meet', reason: reason('nationality-not-accepted') };
}

function gradeRow(p: CatalogProgramme, s: Student): RequirementResult {
  const { all, usable, conflicted } = rulesOf(p, 'min-grade');
  const result = s.result;
  const row = { ...base('grade', true), studentValue: result ? `${result.value} (${result.scale})` : null };
  if (conflicted) return { ...row, status: 'needs-verification', reason: reason('grade-conflict') };
  const rules = usable.flatMap((u) => (u.value.kind === 'min-grade' ? [{ req: u.req, value: u.value }] : []));
  if (!rules.length) return { ...row, status: 'needs-verification', reason: reason('grade-rule-not-published'), factStatus: all[0]?.fact.status ?? null, source: sourceOf(all[0]) };
  const first = rules[0];
  const full = { ...row, published: `${first.value.value} (${first.value.scale})`, source: sourceOf(first.req), factStatus: first.req.fact.status };
  if (!result) return { ...full, status: 'information-missing', reason: reason('grade-profile-missing'), needs: ['result'] };
  if (rules.length > 1 && !rules.every((r) => r.value.value === first.value.value && r.value.scale === first.value.scale)) {
    return { ...full, status: 'needs-verification', reason: reason('grade-rule-ambiguous') };
  }
  if (result.scale !== first.value.scale.toLowerCase()) return { ...full, status: 'needs-verification', reason: reason('grade-scale-differs', { rule: first.value.scale, student: result.scale }) };
  return result.value >= first.value.value
    ? { ...full, status: 'meets', reason: reason('grade-meets', { required: first.value.value, student: result.value }) }
    : { ...full, status: 'does-not-meet', reason: reason('grade-below', { required: first.value.value, student: result.value }) };
}

/** An IELTS result older than two years is not assumed valid; the student confirms with the programme. */
function testIsOld(testDate: string | undefined, now: Date): boolean {
  const m = /^(\d{4})-(\d{2})$/.exec(testDate ?? '');
  if (!m) return false;
  const months = (now.getFullYear() - Number(m[1])) * 12 + (now.getMonth() + 1 - Number(m[2]));
  return months > 24;
}

const SKILLS = ['listening', 'reading', 'writing', 'speaking'] as const;
const SKILL_FIELD: Record<(typeof SKILLS)[number], PassportFieldId> = { listening: 'ieltsListening', reading: 'ieltsReading', writing: 'ieltsWriting', speaking: 'ieltsSpeaking' };

type IeltsRule = { req: Requirement; overall: number; subscores: NonNullable<Extract<RequirementValue, { kind: 'language-test' }>['subscores']> | null };

function ieltsRules(p: CatalogProgramme): { rules: IeltsRule[]; conflicted: boolean; textOnly: { req: Requirement; text: string }[]; all: Requirement[] } {
  const { all, usable, conflicted } = rulesOf(p, 'language-test');
  const rules: IeltsRule[] = [];
  const textOnly: { req: Requirement; text: string }[] = [];
  for (const u of usable) {
    if (u.value.kind !== 'language-test') continue;
    if (u.value.test === 'IELTS' && u.value.overall !== null) rules.push({ req: u.req, overall: u.value.overall, subscores: u.value.subscores });
    else textOnly.push({ req: u.req, text: u.value.text ?? `${u.value.test}${u.value.overall !== null ? ` ${u.value.overall}` : ''}` });
  }
  return { rules, conflicted, textOnly, all };
}

function takenIelts(s: Student) {
  const status = s.english?.testStatus ?? (s.english?.ielts !== undefined ? 'taken' : undefined);
  return { status, score: status === 'taken' ? s.english?.ielts : undefined };
}

function englishRows(p: CatalogProgramme, s: Student, now: Date): RequirementResult[] {
  const { rules, conflicted, textOnly, all } = ieltsRules(p);
  const { status, score } = takenIelts(s);
  const studentValue = score !== undefined ? `IELTS ${score}` : status === 'planned' && s.english?.plannedIelts !== undefined ? `planned ${s.english.plannedIelts}` : null;
  const row = { ...base('english', true), studentValue };

  if (conflicted) return [{ ...row, status: 'needs-verification', reason: reason('english-rule-conflict'), factStatus: all[0]?.fact.status ?? null, source: sourceOf(all[0]) }];
  const distinct = [...new Set(rules.map((r) => r.overall))];
  if (distinct.length > 1) return [{ ...row, status: 'needs-verification', reason: reason('english-rule-ambiguous'), source: sourceOf(rules[0].req), factStatus: rules[0].req.fact.status }];
  if (!rules.length) {
    if (textOnly.length) {
      const t = textOnly[0];
      return [{ ...row, status: 'needs-verification', published: textOnly.map((x) => x.text).join(' '), reason: reason('english-rule-text-only'), source: sourceOf(t.req), factStatus: t.req.fact.status }];
    }
    return [{ ...row, status: 'needs-verification', reason: reason('english-rule-not-published'), factStatus: all[0]?.fact.status ?? null, source: sourceOf(all[0]) }];
  }

  const rule = rules[0];
  const published = `IELTS ${rule.overall}`;
  const full = { ...row, published, source: sourceOf(rule.req), factStatus: rule.req.fact.status };
  const noScore = (): Pick<RequirementResult, 'status' | 'reason' | 'needs'> =>
    status === 'planned'
      ? { status: 'information-missing', reason: reason('english-planned-only'), needs: ['englishTestStatus', 'ielts'] }
      : { status: 'information-missing', reason: reason('english-no-score'), needs: ['englishTestStatus', 'ielts'] };

  const out: RequirementResult[] = [];
  if (score === undefined) out.push({ ...full, ...noScore() });
  else if (score < rule.overall) out.push({ ...full, status: 'does-not-meet', reason: reason('english-below', { required: rule.overall, student: score }) });
  else if (testIsOld(s.english?.testDate, now)) out.push({ ...full, status: 'needs-verification', reason: reason('english-test-old', { required: rule.overall, student: score }) });
  else out.push({ ...full, status: 'meets', reason: reason('english-meets', { required: rule.overall, student: score }) });

  // Subscores: a published overall without subscores is not "no subscore rule".
  const subRow = { ...base('subscores', true), source: sourceOf(rule.req), factStatus: rule.req.fact.status };
  const subs = rule.subscores;
  const required = subs ? SKILLS.filter((k) => subs[k] !== null) : [];
  if (!subs || !required.length) {
    out.push({ ...subRow, status: 'needs-verification', reason: reason('subscores-not-published'), studentValue: studentSubs(s) });
    return out;
  }
  const publishedSubs = required.map((k) => `${k} ${subs[k]}`).join(', ');
  const withRule = { ...subRow, published: publishedSubs, studentValue: studentSubs(s) };
  if (score === undefined) return [...out, { ...withRule, ...noScore() }];
  const missing = required.filter((k) => s.english?.subscores?.[k] === undefined);
  const below = required.filter((k) => s.english?.subscores?.[k] !== undefined && (s.english!.subscores![k] as number) < (subs[k] as number));
  if (below.length) return [...out, { ...withRule, status: 'does-not-meet', reason: reason('subscores-below', { skill: below.join(', ') }) }];
  if (missing.length) return [...out, { ...withRule, status: 'information-missing', reason: reason('subscores-profile-missing', { skill: missing.join(', ') }), needs: missing.map((k) => SKILL_FIELD[k]) }];
  return [...out, { ...withRule, status: 'meets', reason: reason('subscores-meet') }];
}

function studentSubs(s: Student): string | null {
  const sub = s.english?.subscores;
  if (!sub) return null;
  const parts = SKILLS.filter((k) => sub[k] !== undefined).map((k) => `${k} ${sub[k]}`);
  return parts.length ? parts.join(', ') : null;
}

// ------------------------------------------------------------------ deadline

const startOf = (t: { month: number; year: number }) => new Date(Date.UTC(t.year, t.month - 1, 1));
const monthsBetween = (from: Date, to: Date) => (to.getUTCFullYear() - from.getUTCFullYear()) * 12 + (to.getUTCMonth() - from.getUTCMonth());

function deadlineRow(p: CatalogProgramme, abroad: StudyAbroadProfile, now: Date): RequirementResult {
  const row = { ...base('deadline', true) };
  const target = abroad.targetIntake;
  if (!p.intakes.length) return { ...row, status: 'needs-verification', reason: reason('deadline-no-intakes') };

  // Intakes that state their start months and none of them is the student's month cannot be used for this student.
  const candidates = p.intakes.filter((i) => !(target && i.months?.length && !i.months.includes(target.month)));
  if (!candidates.length) return { ...row, status: 'does-not-meet', reason: reason('intake-mismatch', { month: target!.month }) };

  const withDates: { intake: CatalogIntake; value: DeadlineValue; closes: Date }[] = [];
  const textOnly: { intake: CatalogIntake; value: DeadlineValue }[] = [];
  let conflicted = false;
  for (const intake of candidates) {
    if (intake.applicationDeadline.conflict) conflicted = true;
    const v = usableValue(intake.applicationDeadline);
    if (!v) continue;
    if (v.closes && /^\d{4}-\d{2}-\d{2}/.test(v.closes)) withDates.push({ intake, value: v, closes: new Date(v.closes) });
    else textOnly.push({ intake, value: v });
  }
  const firstFact = candidates[0].applicationDeadline;
  if (conflicted && !withDates.length) return { ...row, status: 'needs-verification', reason: reason('deadline-conflict'), source: firstFact.source, factStatus: firstFact.status };
  if (!withDates.length) {
    if (textOnly.length) {
      const t = textOnly[0];
      return { ...row, status: 'needs-verification', published: textOnly.map((x) => x.value.text).join(' · '), reason: reason('deadline-text-only'), source: t.intake.applicationDeadline.source, factStatus: t.intake.applicationDeadline.status };
    }
    return { ...row, status: 'needs-verification', reason: reason('deadline-not-published'), source: firstFact.source, factStatus: firstFact.status };
  }

  const dates = withDates.map((d) => d.value.closes!.slice(0, 10));
  const published = withDates.map((d) => `${d.intake.label ?? 'Intake'}: ${d.value.text}`).join(' · ');
  const first = withDates[0].intake.applicationDeadline;
  const full = { ...row, published, source: first.source, factStatus: first.status };
  if (!target) return { ...full, status: 'information-missing', reason: reason('deadline-profile-missing', { dates: dates.join(', ') }), needs: ['targetIntake'] };

  // A date belongs to the student's cycle only when it falls before the start and within a year of it.
  const start = startOf(target);
  const sameCycle = withDates.filter((d) => {
    const gap = monthsBetween(d.closes, start);
    return d.closes.getTime() <= start.getTime() && gap >= 0 && gap <= MONTHS_IN_CYCLE;
  });
  const studentValue = `${target.year}-${String(target.month).padStart(2, '0')}`;
  if (!sameCycle.length) return { ...full, studentValue, status: 'needs-verification', reason: reason('deadline-other-cycle', { dates: dates.join(', '), intake: studentValue }) };
  if (sameCycle.some((d) => d.closes.getTime() >= now.getTime())) {
    const open = sameCycle.find((d) => d.closes.getTime() >= now.getTime())!;
    return { ...full, studentValue, status: 'meets', reason: reason('deadline-open', { date: open.value.closes!.slice(0, 10) }) };
  }
  return { ...full, studentValue, status: 'does-not-meet', reason: reason('deadline-passed', { date: sameCycle.map((d) => d.value.closes!.slice(0, 10)).sort().at(-1)! }) };
}

// ------------------------------------------------------------------ budget

function budgetRow(p: CatalogProgramme, s: Student, strict: boolean): RequirementResult {
  const row = { ...base('budget', strict) };
  const fee = usableValue(p.tuition);
  const budget = s.budget?.tuition;
  const studentValue = budget ? `${budget.currency} ${budget.amount}/year` : null;
  if (!fee) return { ...row, studentValue, status: 'needs-verification', reason: reason('budget-fee-not-published'), source: p.tuition.source, factStatus: p.tuition.status };
  const published = `${fee.currency} ${fee.amount}${fee.max ? `–${fee.max}` : ''} / ${fee.period}`;
  const full = { ...row, studentValue, published, source: p.tuition.source, factStatus: p.tuition.status };
  if (!budget) return { ...full, status: 'information-missing', reason: reason('budget-profile-missing'), needs: ['tuitionBudget'] };
  if (budget.currency !== fee.currency) return { ...full, status: 'needs-verification', reason: reason('budget-currency-differs', { fee: fee.currency, budget: budget.currency }) };
  if (fee.period !== 'year') return { ...full, status: 'needs-verification', reason: reason('budget-period-differs', { period: fee.period }) };
  return (fee.max ?? fee.amount) <= budget.amount
    ? { ...full, status: 'meets', reason: reason('budget-within') }
    : { ...full, status: 'does-not-meet', reason: reason('budget-above', { fee: fee.max ?? fee.amount, budget: budget.amount }) };
}

// ------------------------------------------------------------------ soft preferences

/** How the student's subject relates to the programme's. Taxonomy is a draft: related is never "same". */
export function subjectRelation(p: CatalogProgramme, abroad: StudyAbroadProfile): 'exact' | 'related' | 'different' | 'unmapped' | 'not-set' {
  const text = abroad.subject?.trim();
  if (!text) return 'not-set';
  const wanted = exactSubject(text);
  if (!wanted || !p.subjectId) return 'unmapped';
  if (wanted.id === p.subjectId) return 'exact';
  return relatedSubjects(wanted.id).some((r) => r.id === p.subjectId) ? 'related' : 'different';
}

function preferences(p: CatalogProgramme, abroad: StudyAbroadProfile): PreferenceNote[] {
  const s = abroad.student ?? {};
  const out: PreferenceNote[] = [];

  const rel = subjectRelation(p, abroad);
  out.push({
    id: 'subject',
    verdict: rel === 'exact' ? 'fits' : rel === 'related' || rel === 'different' ? 'differs' : rel === 'not-set' ? 'not-set' : 'unknown',
    reason: reason(`subject-${rel}`),
  });

  const pref = s.preferences?.studyLanguage;
  const langs = usableValue(p.languages);
  if (!pref || pref === 'either') out.push({ id: 'language', verdict: 'not-set', reason: reason('language-not-set') });
  else if (!langs) out.push({ id: 'language', verdict: 'unknown', reason: reason('language-not-published') });
  else if (pref === 'en') out.push({ id: 'language', verdict: langs.includes('en') ? 'fits' : 'differs', reason: reason(langs.includes('en') ? 'language-english' : 'language-not-english', { languages: langs.join(', ') }) });
  else out.push({ id: 'language', verdict: langs.some((l) => l !== 'en') ? 'fits' : 'differs', reason: reason('language-local', { languages: langs.join(', ') }) });

  const need = s.fundingNeed;
  if (need && need !== 'none') {
    const linked = p.scholarships.filter((l) => l.status === 'verified' || l.status === 'partly-verified');
    // A link is a route to read, never confirmation of what it covers.
    out.push({ id: 'funding', verdict: linked.length ? 'unknown' : 'differs', reason: reason(linked.length ? 'funding-linked-coverage-unconfirmed' : 'funding-none-linked', { need }) });
  } else out.push({ id: 'funding', verdict: 'not-set', reason: reason('funding-not-set') });
  return out;
}

// ------------------------------------------------------------------ actions

function planB(rows: RequirementResult[]): ActionItem[] {
  const out: ActionItem[] = [];
  for (const r of rows) {
    if (r.status !== 'does-not-meet') continue;
    switch (r.reason.code) {
      case 'level-mismatch':
        out.push({ code: 'planb-other-level' });
        break;
      case 'english-below':
        out.push({ code: 'planb-improve-ielts', params: r.reason.params }, { code: 'planb-lower-ielts-programmes' });
        break;
      case 'subscores-below':
        out.push({ code: 'planb-improve-subscores', params: r.reason.params });
        break;
      case 'grade-below':
        out.push({ code: 'planb-foundation-or-other', params: r.reason.params });
        break;
      case 'qualification-not-accepted':
        out.push({ code: 'planb-foundation-or-other' });
        break;
      case 'nationality-not-accepted':
        out.push({ code: 'planb-other-programmes' });
        break;
      case 'deadline-passed':
      case 'intake-mismatch':
        out.push({ code: 'planb-next-intake' });
        break;
      case 'budget-above':
        out.push({ code: 'planb-funding-or-cheaper', params: r.reason.params });
        break;
    }
  }
  return dedupe(out);
}

const dedupe = (items: ActionItem[]): ActionItem[] => {
  const seen = new Set<string>();
  return items.filter((i) => {
    const k = i.code + JSON.stringify(i.params ?? {});
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
};

function verifyActions(rows: RequirementResult[]): ActionItem[] {
  return dedupe(rows.filter((r) => r.status === 'needs-verification').map((r) => ({ code: `verify-${r.id}`, params: { why: r.reason.code } })));
}

// ------------------------------------------------------------------ entry point

/**
 * Evaluates one programme for one student. The bucket follows only from the
 * critical rows: any known mismatch is "not-yet"; "fit" needs every critical
 * row to be a confirmed match on current, verified data; everything else is
 * "possible".
 */
export function evaluateProgramme(p: CatalogProgramme, abroad: StudyAbroadProfile, opts: EvaluateOptions = {}): Evaluation {
  const now = opts.now ?? new Date();
  const s: Student = abroad.student ?? {};
  const requirements: RequirementResult[] = [
    levelRow(p, abroad),
    qualificationRow(p, s),
    nationalityRow(p, s),
    gradeRow(p, s),
    ...englishRows(p, s, now),
    deadlineRow(p, abroad, now),
    budgetRow(p, s, opts.strictBudget === true),
  ];
  const critical = requirements.filter((r) => r.critical);
  const bucket: Bucket = critical.some((r) => r.status === 'does-not-meet') ? 'not-yet' : critical.length > 0 && critical.every((r) => r.status === 'meets') ? 'fit' : 'possible';
  const needs = requirements.flatMap((r) => (r.critical && r.status === 'information-missing' ? (r.needs ?? []) : []));
  return {
    programmeId: p.id,
    bucket,
    requirements,
    preferences: preferences(p, abroad),
    planB: bucket === 'not-yet' ? planB(requirements) : [],
    verify: verifyActions(requirements),
    missingProfile: [...new Set(needs)],
  };
}

export const BUCKET_ORDER: Record<Bucket, number> = { fit: 0, possible: 1, 'not-yet': 2 };
