import assert from 'node:assert/strict';
import { parseInline } from '../lib/mino/rich-text';
import { createTranslator } from '../lib/i18n/translate';

let passed = 0;
const test = (name: string, fn: () => void) => { fn(); passed++; console.log('PASS', name); };

test('bold and italic are recognised, plain text kept', () => {
  assert.deepEqual(parseInline('Use **affect** as a verb. *Quick tip: effect is usually a noun.*'), [
    { kind: 'text', text: 'Use ' },
    { kind: 'bold', text: 'affect' },
    { kind: 'text', text: ' as a verb. ' },
    { kind: 'italic', text: 'Quick tip: effect is usually a noun.' },
  ]);
});
test('a bullet asterisk or a lone asterisk is not italic', () => {
  assert.deepEqual(parseInline('* item one'), [{ kind: 'text', text: '* item one' }]);
  assert.deepEqual(parseInline('2 * 3 = 6'), [{ kind: 'text', text: '2 * 3 = 6' }]);
});
test('no asterisks leak into the output text of a normal reply', () => {
  const out = parseInline('**A** and *b* and **c**').map((p) => p.text).join('');
  assert.ok(!out.includes('*'));
});
test('English singular/plural: 1 lesson, 2 lessons; pre-formatted numeric strings work too', () => {
  const { t } = createTranslator({ a: '{n} {n|lesson|lessons} left' }, {}, 'en');
  assert.equal(t('a', { n: 1 }), '1 lesson left');
  assert.equal(t('a', { n: 0 }), '0 lessons left');
  assert.equal(t('a', { n: 5 }), '5 lessons left');
  assert.equal(t('a', { n: '1' }), '1 lesson left');
});
console.log(`${passed} passed`);
