import assert from 'node:assert/strict';
import { buildCatalog } from '../lib/abroad/catalog/catalog';
import { filtersFromChips, parseQuery } from '../lib/abroad/finder/parse';
import { activeFilterKeys, emptyFilters, matchCount, searchCatalog } from '../lib/abroad/finder/filters';

/** Finder: deterministic query parser + tri-state filters. Nothing is guessed, ranked or silently dropped. */
let passed = 0;
function test(name: string, fn: () => void) {
  fn();
  passed++;
  console.log(`PASS ${name}`);
}
const NOW = new Date('2026-12-16T00:00:00Z');
const catalog = buildCatalog();
const ids = (q: string) => parseQuery(q).chips.map((c) => c.id).sort();

test('English: country, level, subject', () => {
  assert.deepEqual(ids('Business informatics master in Hungary'), ['country:HU', 'level:masters', 'subject:business-informatics']);
});
test('Bangla: country, level', () => {
  const r = ids('জার্মানি মাস্টার্স');
  assert.ok(r.includes('country:DE') && r.includes('level:masters'));
});
test('longest subject wins (business informatics is not computer science)', () => {
  const r = ids('business informatics');
  assert.deepEqual(r, ['subject:business-informatics']);
});
test('tuition-free and scholarship become chips; fully funded is a scholarship chip AND an unsupported note', () => {
  const r = parseQuery('tuition-free germany scholarship');
  assert.ok(r.chips.some((c) => c.kind === 'tuitionFree') && r.chips.some((c) => c.kind === 'scholarship'));
  const f = parseQuery('fully funded in Germany');
  assert.ok(f.unsupported.some((u) => u.why === 'fully-funded'));
});
test('ranking and affordability are reported, never silently dropped or turned into filters', () => {
  const r = parseQuery('top ranked affordable university in Germany');
  assert.deepEqual(r.unsupported.map((u) => u.why).sort(), ['affordability', 'ranking']);
  assert.ok(r.chips.every((c) => c.kind === 'country'));
});
test('a word inside a subject name asks a question and adds no subject chip', () => {
  const r = parseQuery('engineering in Germany');
  assert.ok(!r.chips.some((c) => c.kind === 'subject'));
  assert.ok(r.clarifications.some((c) => c.term === 'engineering' && c.options.some((o) => o.subjectId === 'industrial-engineering-and-management')));
  assert.ok(!r.chips.some((c) => c.kind === 'text'));
});
test('reviewed alias maps exactly', () => {
  assert.ok(ids('Informatik Germany').includes('subject:computer-science'));
});
test('unknown Latin word becomes a text filter; unknown Bangla goes to notUnderstood', () => {
  const r = parseQuery('robotics Germany');
  assert.ok(r.chips.some((c) => c.kind === 'text' && c.value === 'robotics'));
  const b = parseQuery('জার্মানি অজানাশব্দ');
  assert.ok(b.notUnderstood.length > 0);
});
test('Europe chip expands to countries, visibly', () => {
  const f = filtersFromChips(parseQuery('Europe bachelors').chips);
  assert.ok(f.countries.includes('DE') && f.countries.includes('HU'));
  assert.deepEqual(f.levels, ['bachelors']);
});
test('empty query gives empty filters', () => {
  assert.equal(activeFilterKeys(filtersFromChips(parseQuery('').chips)).length, 0);
});
test('search: Germany masters returns only German masters rows or unchecked ones', () => {
  const f = filtersFromChips(parseQuery('Germany masters').chips);
  const r = searchCatalog(catalog, f, {}, { now: NOW });
  const all = [...r.matches.fit, ...r.matches.possible, ...r.matches['not-yet'], ...r.unchecked, ...r.related];
  assert.ok(all.every((x) => x.programme.countryCode === 'DE'));
  assert.ok(matchCount(r) + r.unchecked.length > 0);
});
test('search: no filters returns everything accounted for', () => {
  const r = searchCatalog(catalog, emptyFilters(), {}, { now: NOW });
  assert.equal(matchCount(r) + r.unchecked.length + r.related.length, r.total);
});
test('search: no "fit" bucket and no percent on the real catalog', () => {
  const r = searchCatalog(catalog, emptyFilters(), {}, { now: NOW });
  assert.equal(r.matches.fit.length, 0);
  assert.ok(!/percent|probab|score/i.test(Object.keys(r).join()));
});
import { readFileSync } from 'node:fs';
import { saEn } from '../lib/i18n/locales/sa.en';
import { saBn } from '../lib/i18n/locales/sa.bn';

test('every reason, verify and plan-B code the engine can emit has English and Bangla copy', () => {
  const src = readFileSync('lib/abroad/eligibility/evaluate.ts', 'utf8');
  const codes = new Set([...src.matchAll(/reason\('([a-z-]+)'/g)].map((m) => m[1]).concat([...src.matchAll(/code: '(planb-[a-z-]+)'/g)].map((m) => m[1])));
  for (const extra of ['language-english', 'language-not-english', 'funding-linked-coverage-unconfirmed', 'funding-none-linked', 'subject-exact', 'subject-related', 'subject-different', 'subject-unmapped', 'subject-not-set']) codes.add(extra);
  const bag = (d: typeof saEn.finder | typeof saBn.finder) => ({ ...d.reason, ...d.planb }) as Record<string, string>;
  for (const code of codes) {
    assert.ok(bag(saEn.finder)[code], `EN copy for ${code}`);
    assert.ok(bag(saBn.finder)[code], `BN copy for ${code}`);
  }
  for (const id of ['level', 'qualification', 'nationality', 'grade', 'english', 'subscores', 'deadline', 'budget']) {
    assert.ok((saEn.finder.verify as Record<string, string>)[`verify-${id}`] && (saBn.finder.verify as Record<string, string>)[`verify-${id}`], `verify-${id}`);
    assert.ok((saEn.finder.req as Record<string, string>)[id] && (saBn.finder.req as Record<string, string>)[id], `req ${id}`);
  }
});
test('copy never promises an outcome or shows a number as a chance', () => {
  const all = JSON.stringify([saEn.finder, saBn.finder]);
  assert.ok(!/guarantee|\d\s?%|likelihood|probability of|will be admitted/i.test(all));
});
console.log(`\n${passed} passed, 0 failed`);
