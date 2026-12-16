import assert from 'node:assert/strict';
import { buildCatalog } from '../lib/abroad/catalog/catalog';
import { known, unknown } from '../lib/abroad/catalog/fact';
import type { CatalogProgramme, CatalogSource, Requirement, RequirementValue } from '../lib/abroad/catalog/types';
import { evaluateProgramme } from '../lib/abroad/eligibility';
import type { Evaluation, RequirementId, RequirementResult } from '../lib/abroad/eligibility';
import type { StudyAbroadProfile } from '../lib/models';

/** Eligibility engine: deterministic, requirement by requirement. Unknown, conflicted or unverified data never becomes "fits". */
let passed = 0;
function test(name: string, fn: () => void) {
  fn();
  passed++;
  console.log(`PASS ${name}`);
}

const NOW = new Date('2026-12-16T00:00:00Z');
const catalog = buildCatalog();
const real = (id: string): CatalogProgramme => {
  const p = catalog.programmes.find((x) => x.id === id);
  assert.ok(p, `programme ${id} exists`);
  return p;
};
const row = (e: Evaluation, id: RequirementId): RequirementResult => {
  const r = e.requirements.find((x) => x.id === id);
  assert.ok(r, `row ${id} present`);
  return r;
};

const src = (status: CatalogSource['status'] = 'verified'): CatalogSource => ({
  url: 'https://example.edu/programme',
  organization: 'Example University',
  sourceType: 'official-university',
  checkedAt: '2026-12-10',
  academicYearOrIntake: '2027',
  scope: null,
  status,
  });

/** A programme with structured, verified rules for every critical row, so "fit" is reachable. */
function synthetic(opts: { status?: CatalogSource['status']; closes?: string; subscores?: boolean; level?: CatalogProgramme['level'] } = {}): CatalogProgramme {
  const status = opts.status ?? 'verified';
  const s = src(status);
  const req = (id: string, kind: Requirement['kind'], value: RequirementValue): Requirement => ({ id, kind, label: id, fact: known(value, s, status) });
  return {
    id: 'syn-1',
    countryCode: 'DE',
    institutionId: null,
    institutionName: 'Example University',
    title: 'Business Informatics (B.Sc.)',
    level: opts.level ?? 'bachelors',
    levelAsStated: null,
    subjectId: 'business-informatics',
    subjectNote: null,
    statedAliases: [],
    campus: known('Berlin', s, status),
    languages: known(['en'], s, status),
    duration: unknown('n/a'),
    tuition: known({ amount: 2000, currency: 'EUR', period: 'year' as const, academicYear: '2027', appliesTo: null }, s, status),
    applicationFee: unknown('n/a'),
    otherFees: unknown('n/a'),
    intakes: [
      {
        id: 'w27',
        label: 'Winter 2027',
        months: [10],
        applicationDeadline: known({ text: '15 July 2027', closes: opts.closes ?? '2027-07-15' }, s, status),
        scholarshipDeadline: unknown('n/a'),
        documentsDeadline: unknown('n/a'),
      },
    ],
    requirements: [
      req('ielts', 'language-test', { kind: 'language-test', test: 'IELTS', overall: 6.5, subscores: opts.subscores === false ? null : { listening: 6, reading: 6, writing: 6, speaking: 6 } }),
      req('grade', 'min-grade', { kind: 'min-grade', value: 3.5, scale: 'cgpa-5' }),
      req('academic', 'academic', { kind: 'academic', text: 'HSC or equivalent.', acceptsQualifications: ['hsc', 'diploma'] }),
      req('nat', 'nationality', { kind: 'nationality', text: 'Open to all nationalities.', acceptsNationalities: ['bangladesh'] }),
    ],
    applicationRoute: unknown('n/a'),
    scholarships: [],
    officialUrl: 'https://example.edu',
    officialSource: s,
    sources: [s],
    status,
    checkedAt: '2026-12-10',
    notes: null,
    provenance: { origin: 'research-draft', legacyId: 'syn-1' },
  };
}

const profile = (over: Partial<NonNullable<StudyAbroadProfile['student']>> = {}, top: Partial<StudyAbroadProfile> = {}): StudyAbroadProfile => ({
  degreeLevel: 'bachelors',
  subject: 'Business Informatics',
  targetIntake: { month: 10, year: 2027 },
  student: {
    nationality: 'bangladesh',
    education: { level: 'hsc' },
    result: { value: 4.5, scale: 'cgpa-5' },
    english: { testStatus: 'taken', ielts: 6.5, subscores: { listening: 6.5, reading: 6.5, writing: 6, speaking: 6 }, testDate: '2026-06' },
    ...over,
  },
  ...top,
});

// --------------------------------------------------------------- the engine can say "fit", but only on confirmed data

test('every critical requirement confirmed on verified data, student matches → "fit"', () => {
  const e = evaluateProgramme(synthetic(), profile(), { now: NOW });
  assert.equal(e.bucket, 'fit');
  for (const r of e.requirements.filter((x) => x.critical)) assert.equal(r.status, 'meets', r.id);
  assert.deepEqual(e.missingProfile, []);
});

test('partly-verified rules may confirm a match; not-verified and needs-review rules never do', () => {
  assert.equal(evaluateProgramme(synthetic({ status: 'partly-verified' }), profile(), { now: NOW }).bucket, 'fit');
  for (const status of ['not-verified', 'needs-review'] as const) {
    const e = evaluateProgramme(synthetic({ status }), profile(), { now: NOW });
    assert.equal(e.bucket, 'possible', status);
    assert.ok(!e.requirements.some((r) => r.critical && r.status === 'does-not-meet'), `${status}: unverified data does not create a mismatch either`);
    assert.ok(e.requirements.filter((r) => r.critical).every((r) => r.status === 'needs-verification'), status);
  }
});

test('a known mismatch on confirmed data → "not-yet" with the exact reason and a Plan B', () => {
  const low = evaluateProgramme(synthetic(), profile({ english: { testStatus: 'taken', ielts: 5.5, subscores: { listening: 5.5, reading: 5.5, writing: 5.5, speaking: 5.5 }, testDate: '2026-06' } }), { now: NOW });
  assert.equal(low.bucket, 'not-yet');
  assert.equal(row(low, 'english').status, 'does-not-meet');
  assert.deepEqual(row(low, 'english').reason, { code: 'english-below', params: { required: 6.5, student: 5.5 } });
  assert.ok(low.planB.some((a) => a.code === 'planb-improve-ielts'));

  const sub = evaluateProgramme(synthetic(), profile({ english: { testStatus: 'taken', ielts: 7, subscores: { listening: 7, reading: 7, writing: 5.5, speaking: 7 }, testDate: '2026-06' } }), { now: NOW });
  assert.equal(sub.bucket, 'not-yet');
  assert.equal(row(sub, 'subscores').reason.params?.skill, 'writing');

  const grade = evaluateProgramme(synthetic(), profile({ result: { value: 3, scale: 'cgpa-5' } }), { now: NOW });
  assert.equal(grade.bucket, 'not-yet');
  assert.equal(row(grade, 'grade').reason.code, 'grade-below');

  const level = evaluateProgramme(synthetic({ level: 'masters' }), profile(), { now: NOW });
  assert.equal(level.bucket, 'not-yet');
  assert.ok(level.planB.some((a) => a.code === 'planb-other-level'));

  const qual = evaluateProgramme(synthetic(), profile({ education: { level: 'ssc' } }), { now: NOW });
  assert.equal(row(qual, 'qualification').status, 'does-not-meet');
  assert.equal(qual.bucket, 'not-yet');
});

test('a missing student answer is "information-missing", names the profile field, and is never assumed', () => {
  const noScore = evaluateProgramme(synthetic(), profile({ english: { testStatus: 'not-planned' } }), { now: NOW });
  assert.equal(noScore.bucket, 'possible');
  assert.equal(row(noScore, 'english').status, 'information-missing');
  assert.equal(row(noScore, 'english').reason.code, 'english-no-score');
  assert.ok(noScore.missingProfile.includes('ielts'));

  const planned = evaluateProgramme(synthetic(), profile({ english: { testStatus: 'planned', plannedIelts: 7.5 } }), { now: NOW });
  assert.equal(row(planned, 'english').status, 'information-missing', 'a planned score is not an achieved score');
  assert.equal(row(planned, 'english').reason.code, 'english-planned-only');
  assert.equal(planned.bucket, 'possible');

  const noSubs = evaluateProgramme(synthetic(), profile({ english: { testStatus: 'taken', ielts: 7, testDate: '2026-06' } }), { now: NOW });
  assert.equal(row(noSubs, 'subscores').status, 'information-missing');
  assert.ok(noSubs.missingProfile.includes('ieltsListening') && noSubs.missingProfile.includes('ieltsSpeaking'));
  assert.equal(noSubs.bucket, 'possible');

  const empty = evaluateProgramme(synthetic(), { }, { now: NOW });
  assert.equal(empty.bucket, 'possible');
  for (const id of ['level', 'qualification', 'nationality', 'grade', 'english', 'deadline'] as const) assert.equal(row(empty, id).status, 'information-missing', id);
});

test('a published overall without subscores is not "no subscore rule"; an old test result is not assumed valid', () => {
  const e = evaluateProgramme(synthetic({ subscores: false }), profile(), { now: NOW });
  assert.equal(row(e, 'subscores').status, 'needs-verification');
  assert.equal(row(e, 'subscores').reason.code, 'subscores-not-published');
  assert.equal(e.bucket, 'possible');

  const old = evaluateProgramme(synthetic(), profile({ english: { testStatus: 'taken', ielts: 7, subscores: { listening: 7, reading: 7, writing: 7, speaking: 7 }, testDate: '2024-01' } }), { now: NOW });
  assert.equal(row(old, 'english').status, 'needs-verification');
  assert.equal(row(old, 'english').reason.code, 'english-test-old');
  assert.equal(old.bucket, 'possible');
});

test('nothing is converted: a different grade scale, currency or fee period is "needs-verification"', () => {
  const scale = evaluateProgramme(synthetic(), profile({ result: { value: 85, scale: 'percentage' } }), { now: NOW });
  assert.equal(row(scale, 'grade').status, 'needs-verification');
  assert.equal(row(scale, 'grade').reason.code, 'grade-scale-differs');
  assert.equal(scale.bucket, 'possible');

  const eur = (budget: { amount: number; currency: string }) => evaluateProgramme(synthetic(), profile({ budget: { tuition: budget } }), { now: NOW, strictBudget: true });
  assert.equal(row(eur({ amount: 500000, currency: 'BDT' }), 'budget').status, 'needs-verification');
  assert.equal(row(eur({ amount: 500000, currency: 'BDT' }), 'budget').reason.code, 'budget-currency-differs');
  assert.equal(row(eur({ amount: 3000, currency: 'EUR' }), 'budget').status, 'meets');
  assert.equal(row(eur({ amount: 1000, currency: 'EUR' }), 'budget').status, 'does-not-meet');

  const perSemester = synthetic();
  perSemester.tuition = known({ amount: 1000, currency: 'EUR', period: 'semester' as const, academicYear: '2027', appliesTo: null }, src(), 'verified');
  assert.equal(row(evaluateProgramme(perSemester, profile({ budget: { tuition: { amount: 5000, currency: 'EUR' } } }), { now: NOW }), 'budget').reason.code, 'budget-period-differs');
});

test('budget only decides the bucket when the student set it as a hard limit', () => {
  const p = profile({ budget: { tuition: { amount: 1000, currency: 'EUR' } } });
  const soft = evaluateProgramme(synthetic(), p, { now: NOW });
  assert.equal(row(soft, 'budget').status, 'does-not-meet');
  assert.equal(row(soft, 'budget').critical, false);
  assert.equal(soft.bucket, 'fit', 'a soft budget never changes the bucket');
  const strict = evaluateProgramme(synthetic(), p, { now: NOW, strictBudget: true });
  assert.equal(strict.bucket, 'not-yet');
  assert.ok(strict.planB.some((a) => a.code === 'planb-funding-or-cheaper'));
});

test('deadline: a passed date only counts against the student when it belongs to their cycle', () => {
  const passed = evaluateProgramme(synthetic({ closes: '2026-07-15' }), profile({}, { targetIntake: { month: 10, year: 2026 } }), { now: NOW });
  assert.equal(row(passed, 'deadline').status, 'does-not-meet');
  assert.equal(row(passed, 'deadline').reason.code, 'deadline-passed');
  assert.ok(passed.planB.some((a) => a.code === 'planb-next-intake'));

  const nextCycle = evaluateProgramme(synthetic({ closes: '2026-07-15' }), profile({}, { targetIntake: { month: 10, year: 2027 } }), { now: NOW });
  assert.equal(row(nextCycle, 'deadline').status, 'needs-verification', 'last cycle’s date says nothing about the next one');
  assert.equal(row(nextCycle, 'deadline').reason.code, 'deadline-other-cycle');
  assert.equal(nextCycle.bucket, 'possible');

  const noIntake = evaluateProgramme(synthetic(), profile({}, { targetIntake: undefined }), { now: NOW });
  assert.equal(row(noIntake, 'deadline').status, 'information-missing');
  assert.ok(noIntake.missingProfile.includes('targetIntake'));

  const wrongMonth = evaluateProgramme(synthetic(), profile({}, { targetIntake: { month: 3, year: 2027 } }), { now: NOW });
  assert.equal(row(wrongMonth, 'deadline').reason.code, 'intake-mismatch');
  assert.equal(wrongMonth.bucket, 'not-yet');
});

test('a programme whose level is not one of MINO’s levels is never matched by guessing', () => {
  const e = evaluateProgramme(real('hu-semmelweis-general-medicine'), profile({}, { degreeLevel: 'masters' }), { now: NOW });
  assert.equal(row(e, 'level').status, 'needs-verification');
  assert.equal(row(e, 'level').reason.code, 'level-other');
});

// --------------------------------------------------------------- the brief's scenarios on the real catalog

const hsc45 = profile({ education: { level: 'hsc', field: 'Business' }, result: { value: 4.5, scale: 'cgpa-5' }, english: { testStatus: 'taken', ielts: 6.5, subscores: { listening: 6.5, reading: 6.5, writing: 6, speaking: 6 }, testDate: '2026-09' } });

test('scenario: Hungary Business Informatics, HSC 4.5, IELTS 6.5 → never "fit" from unverified research', () => {
  for (const id of ['hu-bge-business-informatics-bsc', 'hu-sze-business-informatics-bsc']) {
    const e = evaluateProgramme(real(id), hsc45, { now: NOW });
    assert.equal(e.bucket, 'possible', id);
    assert.equal(row(e, 'level').status, 'needs-verification', `${id}: the record itself is not verified`);
    assert.ok(e.requirements.every((r) => r.status !== 'meets' || r.id === 'budget'), `${id}: nothing is confirmed`);
  }
  const debrecen = evaluateProgramme(real('hu-debrecen-business-administration-bsc'), hsc45, { now: NOW });
  assert.equal(row(debrecen, 'english').status, 'meets', 'a partly-verified IELTS 5.5 rule is met by 6.5');
  assert.equal(debrecen.bucket, 'possible', 'but HSC acceptance, grade rule, nationality and deadline are not confirmed');
  assert.notEqual(row(debrecen, 'qualification').status, 'meets');
  assert.ok(debrecen.verify.some((a) => a.code === 'verify-qualification'));
});

test('scenario: Germany Mechatronics — German-taught programme is flagged for an English-taught preference, never hidden or "fit"', () => {
  const p = profile({ preferences: { studyLanguage: 'en' } }, { subject: 'Mechatronics' });
  const bsc = evaluateProgramme(real('de-stuttgart-mechatronics-bsc'), p, { now: NOW });
  assert.equal(bsc.bucket, 'possible');
  const lang = bsc.preferences.find((n) => n.id === 'language')!;
  assert.equal(lang.verdict, 'differs');
  assert.equal(lang.reason.code, 'language-not-english');
  assert.equal(bsc.preferences.find((n) => n.id === 'subject')!.verdict, 'fits');
  assert.equal(row(bsc, 'english').status, 'needs-verification', 'no IELTS rule is published: the student’s score cannot confirm anything');
});

test('scenario: master’s without IELTS → "information-missing", never a fit and never a mismatch', () => {
  const noTest = profile({ english: { testStatus: 'not-planned' }, education: { level: 'bachelors' } }, { degreeLevel: 'masters', subject: 'Computer Science' });
  const e = evaluateProgramme(real('de-tuberlin-cs-msc'), noTest, { now: NOW });
  assert.equal(row(e, 'english').status, 'information-missing');
  assert.equal(e.bucket, 'possible');
  assert.ok(e.missingProfile.includes('ielts'));

  const low = profile({ english: { testStatus: 'taken', ielts: 5.5, testDate: '2026-09' }, education: { level: 'bachelors' } }, { degreeLevel: 'masters', subject: 'Computer Science' });
  const lowE = evaluateProgramme(real('de-tuberlin-cs-msc'), low, { now: NOW });
  assert.equal(row(lowE, 'english').status, 'does-not-meet', 'a partly-verified published IELTS 6.5 against a taken 5.5 is a real mismatch');
  assert.equal(lowE.bucket, 'not-yet');
  assert.ok(lowE.planB.length > 0);
});

test('scenario: scholarship-first — a funding need is never answered with "fully funded"', () => {
  const p = profile({ fundingNeed: 'fully-funded' });
  for (const prog of catalog.programmes) {
    const f = evaluateProgramme(prog, p, { now: NOW }).preferences.find((n) => n.id === 'funding')!;
    assert.notEqual(f.verdict, 'fits', prog.id);
    assert.match(f.reason.code, /^funding-(none-linked|linked-coverage-unconfirmed)$/);
  }
});

test('conflicting research stays unusable even for a perfect student', () => {
  const perfect = profile({ english: { testStatus: 'taken', ielts: 9, subscores: { listening: 9, reading: 9, writing: 9, speaking: 9 }, testDate: '2026-11' } });
  const rwth = evaluateProgramme(real('de-rwth-simulation-sciences-msc'), { ...perfect, degreeLevel: 'masters' }, { now: NOW });
  assert.equal(row(rwth, 'english').status, 'needs-verification');
  assert.equal(row(rwth, 'english').reason.code, 'english-rule-conflict');
  assert.equal(rwth.bucket, 'possible');
});

// --------------------------------------------------------------- invariants over the whole catalog

test('over every catalog programme and a range of students: unknown never becomes "meets", and "meets" always has a usable source', () => {
  const students: StudyAbroadProfile[] = [
    {},
    hsc45,
    profile({ english: { testStatus: 'taken', ielts: 9, subscores: { listening: 9, reading: 9, writing: 9, speaking: 9 }, testDate: '2026-11' } }, { degreeLevel: 'masters' }),
    profile({ english: { testStatus: 'taken', ielts: 4, testDate: '2026-11' } }, { degreeLevel: 'bachelors' }),
    profile({ budget: { tuition: { amount: 100000, currency: 'EUR' } } }, { degreeLevel: 'masters' }),
  ];
  let fits = 0;
  let total = 0;
  for (const prog of catalog.programmes) {
    for (const s of students) {
      total++;
      const e = evaluateProgramme(prog, s, { now: NOW, strictBudget: true });
      for (const r of e.requirements) {
        if (r.status === 'meets' && r.id !== 'level') {
          assert.ok(r.source && (r.factStatus === 'verified' || r.factStatus === 'partly-verified'), `${prog.id} ${r.id}: "meets" needs a usable, sourced rule`);
        }
        if (r.status === 'does-not-meet' && r.id !== 'level') assert.ok(r.published, `${prog.id} ${r.id}: a mismatch must quote the published rule`);
      }
      if (e.bucket === 'fit') {
        fits++;
        assert.ok(e.requirements.filter((r) => r.critical).every((r) => r.status === 'meets'), `${prog.id}: fit needs every critical row confirmed`);
      }
      if (e.bucket === 'not-yet') assert.ok(e.requirements.some((r) => r.critical && r.status === 'does-not-meet') && e.planB.length > 0, `${prog.id}: not-yet needs a reason and a Plan B`);
    }
  }
  console.log(`  ${total} evaluations; ${fits} "fit" (today's catalog has no structured qualification/nationality/grade rules, so none can be confirmed)`);
  assert.equal(fits, 0, 'with the current catalog no programme can honestly be confirmed as fitting');
});

test('no score, percentage or probability anywhere in a result', () => {
  const e = evaluateProgramme(synthetic(), profile(), { now: NOW });
  const walk = (v: unknown, path: string) => {
    if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) { assert.doesNotMatch(k, /percent|probab|chance|score|rank/i, `${path}.${k}`); walk(x, `${path}.${k}`); }
  };
  walk(e, 'evaluation');
});

console.log(`\n${passed} passed, 0 failed`);
