import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PROGRAMS, UNIVERSITIES } from '../lib/content/universities';
import { UNI_LAYERS } from '../lib/content/university-layers';
import { buildCatalog, coverageByCountry, programmesIn } from '../lib/abroad/catalog/catalog';
import { conflicting, known, unknown, usableValue, weakest } from '../lib/abroad/catalog/fact';
import { parseDuration } from '../lib/abroad/catalog/adapters';
import { SUBJECTS, TAXONOMY_REVIEW_STATUS, exactSubject, relatedSubjects } from '../lib/abroad/catalog/taxonomy';
import { validateCatalog, validateTaxonomy } from '../lib/abroad/catalog/validate';
import type { CatalogProgramme, CatalogSource, Fact } from '../lib/abroad/catalog/types';

/** Canonical catalog: adapters keep every legacy record, never upgrade a status, and never turn unknown into a positive. */
let passed = 0;
function test(name: string, fn: () => void) {
  fn();
  passed++;
  console.log(`PASS ${name}`);
}

const catalog = buildCatalog();
const NOW = new Date('2026-12-16T00:00:00Z');
const prog = (id: string): CatalogProgramme => {
  const p = catalog.programmes.find((x) => x.id === id);
  assert.ok(p, `programme ${id} exists in the catalog`);
  return p;
};
const rawDe = JSON.parse(readFileSync('lib/content/catalog/programmes-de.json', 'utf8'));
const rawHu = JSON.parse(readFileSync('lib/content/catalog/programmes-hu.json', 'utf8'));
const raw = [...rawDe.programmes, ...rawHu.programmes] as { id: string; status: string; universityId: string | null }[];
const src: CatalogSource = { url: 'https://example.org', organization: 'example.org', sourceType: 'official-university', checkedAt: '2026-12-16', academicYearOrIntake: null, scope: null, status: 'verified' };

test('catalog counts come from the legacy data, record for record', () => {
  const layerCount = Object.values(UNI_LAYERS).reduce((n, l) => n + l.universities.reduce((m, u) => m + u.programs.length, 0), 0);
  const by = (o: string) => catalog.programmes.filter((p) => p.provenance.origin === o).length;
  assert.equal(by('registry'), PROGRAMS.length);
  assert.equal(by('university-layer'), layerCount);
  assert.equal(by('research-draft'), raw.length);
  assert.equal(catalog.programmes.length, PROGRAMS.length + layerCount + raw.length);
  for (const u of UNIVERSITIES) assert.ok(catalog.institutions.some((i) => i.id === u.id), `registry university ${u.id} kept`);
  for (const l of Object.values(UNI_LAYERS)) for (const u of l.universities) assert.ok(catalog.institutions.some((i) => i.id === u.id && i.inUniversityLayer), `layer university ${u.id} kept`);
  for (const p of PROGRAMS) assert.ok(catalog.programmes.some((c) => c.id === p.id && c.provenance.legacyId === p.id));
});

test('validation: no structural or honesty errors in the catalog', () => {
  const issues = validateCatalog(catalog, NOW);
  const errors = issues.filter((i) => i.level === 'error');
  assert.deepEqual(errors, [], errors.map((e) => `${e.id} ${e.path}: ${e.message}`).join('\n'));
  const warnings = issues.filter((i) => i.level === 'warning');
  const kinds = new Map<string, number>();
  for (const w of warnings) kinds.set(w.path, (kinds.get(w.path) ?? 0) + 1);
  console.log(`  warnings (not failures): ${[...kinds].map(([k, n]) => `${k}=${n}`).join(', ') || 'none'}`);
});

test('research drafts keep their researched status exactly: nothing is upgraded', () => {
  for (const r of raw) assert.equal(prog(r.id).status, r.status, r.id);
  assert.ok(catalog.programmes.filter((p) => p.provenance.origin === 'research-draft').every((p) => p.status !== 'verified'));
  for (const p of catalog.programmes.filter((x) => x.provenance.origin === 'research-draft')) {
    for (const s of p.sources) assert.notEqual(s.status, 'verified', p.id);
  }
});

test('conflicting research is kept verbatim, never resolved, and never usable', () => {
  const unideb = prog('hu-debrecen-business-administration-bsc');
  const window = unideb.intakes[0].applicationDeadline;
  assert.equal(window.value, null);
  assert.match(window.conflict ?? '', /15 June.*15 May/);
  assert.equal(usableValue(window), undefined);

  const rwth = prog('de-rwth-simulation-sciences-msc').requirements.find((r) => r.kind === 'language-test')!;
  assert.ok(rwth.fact.conflict, 'RWTH language requirement is flagged as conflicting');
  assert.equal(usableValue(rwth.fact), undefined);

  const semmelweis = prog('hu-semmelweis-general-medicine').tuition;
  assert.equal(semmelweis.value, null);
  assert.ok(semmelweis.conflict);
  assert.equal(semmelweis.alternatives?.length, 1, 'the researched value stays available as an alternative');
  assert.equal(semmelweis.alternatives![0].value.currency, 'EUR');

  const heidelberg = prog('de-heidelberg-scientific-computing-msc').otherFees;
  assert.ok(heidelberg.conflict && heidelberg.value === null);
});

test('unknown never becomes a positive: every null has a reason and is not usable', () => {
  for (const p of catalog.programmes) {
    for (const f of [p.tuition, p.languages, p.duration, p.applicationFee, p.campus, p.otherFees, p.applicationRoute] as Fact<unknown>[]) {
      if (f.value === null) {
        assert.ok(f.reason || f.conflict, `${p.id}: null without reason`);
        assert.equal(usableValue(f), undefined);
      }
      if (f.status === 'not-verified') assert.equal(usableValue(f), undefined, `${p.id}: not-verified value is never usable`);
    }
  }
  assert.equal(usableValue(known(5, src, 'not-verified')), undefined);
  assert.equal(usableValue(known(5, src, 'needs-review')), undefined);
  assert.equal(usableValue(known(5, src, 'partly-verified')), 5);
  assert.equal(usableValue(known(5, src, 'verified')), 5);
  assert.equal(usableValue(unknown('why')), undefined);
  assert.equal(usableValue(conflicting('a vs b', src)), undefined);
  assert.equal(weakest(['verified', 'partly-verified']), 'partly-verified');
  assert.equal(weakest([]), 'not-verified');
});

test('inferred language of instruction is kept but not relied on', () => {
  const bme = prog('hu-bme-computer-science-engineering-bsc');
  assert.deepEqual(bme.languages.value, ['en']);
  assert.equal(bme.languages.status, 'not-verified');
  assert.equal(usableValue(bme.languages), undefined);
  assert.deepEqual(usableValue(prog('de-tum-informatics-bsc').languages), ['de'], 'a stated language is usable');
});

test('out-of-registry institutions stay unlinked, with the name kept', () => {
  for (const id of ['hu-bge-business-informatics-bsc', 'hu-sze-business-informatics-bsc']) {
    const p = prog(id);
    assert.equal(p.institutionId, null);
    assert.ok(p.institutionName.length > 3);
  }
  for (const p of catalog.programmes.filter((x) => x.institutionId)) assert.ok(catalog.institutions.some((i) => i.id === p.institutionId), p.id);
});

test('separate deadlines, money with period/year, ranges and application route types', () => {
  const tum = prog('de-tum-informatics-bsc');
  const intake = tum.intakes[0];
  assert.ok(intake.applicationDeadline.value && intake.scholarshipDeadline.value && intake.documentsDeadline.value);
  assert.notEqual(intake.applicationDeadline.value!.text, intake.scholarshipDeadline.value!.text);
  assert.deepEqual([tum.tuition.value?.amount, tum.tuition.value?.currency, tum.tuition.value?.period], [3000, 'EUR', 'semester']);
  assert.equal(tum.tuition.value?.appliesTo, 'third-country (non-EU) students');
  const bme = prog('hu-bme-computer-science-engineering-bsc').tuition.value!;
  assert.deepEqual([bme.amount, bme.max], [3200, 3500]);
  assert.equal(prog('de-tuberlin-cs-msc').applicationRoute.value?.type, 'vpd-then-university');
  assert.equal(prog('de-tum-informatics-bsc').applicationRoute.value?.type, 'uni-assist');
});

test('duration parsing: years and semesters become months, the original text is kept', () => {
  assert.deepEqual(parseDuration('3.5 years (7 semesters), 210 ECTS').value, { months: 42, as: '3.5 years (7 semesters), 210 ECTS' });
  assert.equal(parseDuration('6 semesters (standard period of study, per programme page)').value?.months, 36);
  assert.equal(parseDuration('6 years').value?.months, 72);
  assert.equal(parseDuration(null).value, null);
  assert.equal(parseDuration('flexible').value, null);
});

test('registry adapter: South Korea programmes keep their sourced values and verified status', () => {
  const uic = prog('kr-yonsei-uic');
  assert.equal(uic.status, 'verified');
  assert.deepEqual(uic.tuition.value, { amount: 8_202_000, currency: 'KRW', period: 'semester', academicYear: null, appliesTo: null });
  assert.ok(uic.tuition.source?.url?.includes('uic.yonsei.ac.kr'));
  assert.deepEqual(uic.languages.value, ['en']);
  assert.equal(prog('kr-woosong-solbridge-bba').requirements.find((r) => r.kind === 'language-test')?.fact.value && (prog('kr-woosong-solbridge-bba').requirements.find((r) => r.kind === 'language-test')!.fact.value as { overall: number | null }).overall, 5.5);
  assert.equal(uic.subjectId, null, 'a free-text subject is not guessed into the taxonomy');
});

test('university-layer adapter: text-only values stay text-only; english-only is the only language claim', () => {
  const layerProgs = catalog.programmes.filter((p) => p.provenance.origin === 'university-layer');
  assert.ok(layerProgs.length > 0);
  for (const p of layerProgs) {
    for (const r of p.requirements.filter((x) => x.kind === 'language-test')) {
      const v = r.fact.value;
      if (v && v.kind === 'language-test') assert.equal(v.overall, null, `${p.id}: a score is never invented from text`);
    }
    assert.ok(p.languages.value === null || (p.languages.value.length === 1 && p.languages.value[0] === 'en'), p.id);
  }
  const weakestStatuses = layerProgs.map((p) => p.status);
  assert.ok(weakestStatuses.every((s) => ['verified', 'partly-verified', 'not-verified', 'needs-review'].includes(s)));
});

test('scholarship routes: coverage is never inferred, Hungary SH is not labelled fully funded', () => {
  const sh = catalog.scholarshipRoutes.find((r) => r.id === 'hu-stipendium-hungaricum-2027-28')!;
  assert.ok(sh);
  assert.equal(sh.coverage.value, null);
  assert.equal(sh.status, 'partly-verified');
  assert.equal(usableValue(sh.sendingPartnerStep), undefined);
  const { coverage: _coverage, ...rest } = sh;
  void _coverage;
  assert.doesNotMatch(JSON.stringify(rest), /fully[- ]funded/i, 'no fully-funded claim anywhere (the coverage reason only warns against it)');
});

test('taxonomy: draft stays draft; aliases are exact, related subjects never match', () => {
  assert.equal(TAXONOMY_REVIEW_STATUS, 'draft');
  assert.deepEqual(validateTaxonomy(), []);
  assert.ok(SUBJECTS.length >= 9 && SUBJECTS.every((s) => s.reviewStatus === 'draft'));
  assert.equal(exactSubject('Wirtschaftsinformatik')?.id, 'business-informatics');
  assert.equal(exactSubject('business informatics')?.id, 'business-informatics');
  assert.equal(exactSubject('Information Systems'), undefined, 'a related title is not an exact match');
  assert.equal(exactSubject('Mechanical Engineering'), undefined);
  assert.ok(relatedSubjects('business-informatics').some((s) => s.id === 'computer-science'));
  assert.equal(exactSubject('Computer Science')?.id, 'computer-science');
  assert.notEqual(exactSubject('Computer Science')?.id, 'business-informatics');
  for (const p of catalog.programmes) if (p.subjectId) assert.ok(SUBJECTS.some((s) => s.id === p.subjectId));
});

test('coverage is computed live and adds up', () => {
  const cov = coverageByCountry(catalog, NOW);
  assert.equal(cov.reduce((n, c) => n + c.programmes, 0), catalog.programmes.length);
  assert.equal(cov.reduce((n, c) => n + c.institutions, 0), catalog.institutions.length);
  for (const c of cov) {
    assert.equal(c.byOrigin.registry + c.byOrigin['university-layer'] + c.byOrigin['research-draft'], c.programmes);
    assert.equal(Object.values(c.byStatus).reduce((a, b) => a + b, 0), c.programmes);
    assert.ok(c.withUsableTuition <= c.programmes && c.withUsableDeadline <= c.programmes);
  }
  assert.equal(programmesIn('de', catalog).length, cov.find((c) => c.countryCode === 'DE')!.programmes);
  console.log('  country  inst  progs  reg/layer/research  verified/partly/review/not  usable:tuition/lang/deadline/req  conflict  stale');
  for (const c of cov.filter((x) => x.programmes > 0)) {
    console.log(`  ${c.countryCode}       ${String(c.institutions).padStart(3)}  ${String(c.programmes).padStart(5)}  ${c.byOrigin.registry}/${c.byOrigin['university-layer']}/${c.byOrigin['research-draft']}                ${c.byStatus.verified}/${c.byStatus['partly-verified']}/${c.byStatus['needs-review']}/${c.byStatus['not-verified']}                ${c.withUsableTuition}/${c.withUsableLanguage}/${c.withUsableDeadline}/${c.withUsableRequirement}                  ${c.withConflict}         ${c.staleCount}`);
  }
});

test('stale records are reported when the clock moves on', () => {
  const later = new Date('2027-12-16T00:00:00Z');
  const stale = validateCatalog(catalog, later).filter((i) => i.path === 'checkedAt' && i.level === 'warning');
  assert.ok(stale.length > 0, 'a year later, records are stale');
  assert.equal(validateCatalog(catalog, NOW).filter((i) => i.path === 'checkedAt' && i.level === 'warning').length, 0, 'nothing is stale on the research date');
});

test('validator catches bad records', () => {
  const bad = structuredClone(catalog);
  const p = bad.programmes.find((x) => x.id === 'de-tum-informatics-bsc')!;
  p.tuition.status = 'verified';
  p.tuition.source = { ...p.tuition.source!, url: null };
  p.campus = { value: null, status: 'not-verified', source: null };
  p.sources = [];
  p.officialSource = null;
  const errors = validateCatalog(bad, NOW).filter((i) => i.level === 'error' && i.id === p.id).map((i) => i.path);
  assert.ok(errors.includes('tuition') && errors.includes('campus') && errors.includes('sources'), errors.join(','));
});

console.log(`\n${passed} passed`);
