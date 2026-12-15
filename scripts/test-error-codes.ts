// The shared error taxonomy: unique codes, a skill prefix that matches, Bangla wording that follows the house rules.
import assert from 'node:assert/strict';
import { CODE_FOR_LOCAL_CATEGORY, ERROR_CODES, errorCodesFor, getErrorCode, isErrorCode } from '../lib/learning/error-codes';

let passed = 0;
const test = (name: string, fn: () => void) => { fn(); passed++; console.log('PASS', name); };
const PREFIX = { listening: 'L-', reading: 'R-', writing: 'W-', speaking: 'S-', vocabulary: 'VOC-' } as const;

test('every code is unique and its prefix matches its skill', () => {
  const codes = ERROR_CODES.map((c) => c.code);
  assert.equal(new Set(codes).size, codes.length);
  for (const c of ERROR_CODES) assert.ok(c.code.startsWith(PREFIX[c.skill]), `${c.code} (${c.skill})`);
});
test('all five skills have codes; the master prompt example codes exist', () => {
  for (const s of Object.keys(PREFIX) as (keyof typeof PREFIX)[]) assert.ok(errorCodesFor(s).length >= 2, s);
  for (const c of ['L-DISTRACTOR', 'L-PARAPHRASE', 'L-SPELLING', 'R-NOT-GIVEN', 'R-EVIDENCE-LOCATION', 'W-GRA-SVA', 'W-LEX-COLLOCATION', 'W-CC-PROGRESSION', 'W-TA-OVERVIEW', 'S-FLU-HESITATION', 'S-PRON-STRESS', 'VOC-RECALL']) assert.ok(isErrorCode(c), c);
});
test('Bangla wording: present, addresses the learner as আপনি, never তুমি, no template promises', () => {
  for (const c of ERROR_CODES) {
    assert.ok(c.bn.length > 0 && c.explainBn.length > 20, c.code);
    assert.ok(!/তুমি|তোমার/.test(c.bn + c.explainBn), `${c.code}: uses তুমি`);
    assert.ok(!/Band 9|guaranteed|নিশ্চিত band/i.test(c.explainBn), `${c.code}: promises a band`);
  }
});
test('Writing and Speaking codes name the IELTS criterion they weigh on (except template filler)', () => {
  for (const c of ERROR_CODES.filter((x) => (x.skill === 'writing' || x.skill === 'speaking') && x.code !== 'W-TEMPLATE-FILLER')) assert.ok(c.criterion, c.code);
});
test('the local checker categories map to real codes', () => {
  for (const code of Object.values(CODE_FOR_LOCAL_CATEGORY)) assert.ok(getErrorCode(code), code);
});
console.log(`${passed} passed`);
