import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { recordings } from '../lib/ielts/cambridge-recordings';
import { getCambridgeBook, launchableTest } from '../lib/ielts/content/cambridge-catalog';

for (let edition = 15; edition <= 21; edition++) {
  const book = getCambridgeBook('cambridge-' + edition)!;
  assert.equal(book.tests.length, 4);
  for (const meta of book.tests) {
    const test = launchableTest(meta);
    assert.ok(test, meta.id);
    const track = recordings[test.id];
    assert.ok(track, test.id);
    assert.equal(track.edition, edition);
    assert.equal(track.n, meta.number);
    assert.equal(track.url, '/audio/c' + edition + '/' + meta.number + '.mp3');
    assert.equal(track.parts.length, 3);
    assert.ok(track.parts.every((t, i) => t > (i ? track.parts[i-1] : 0) && t < track.end));
    const listening = test.sections.listening!;
    assert.equal(listening.parts.length, 4);
    assert.ok(listening.timeLimitMinutes * 60 >= track.end, 'Recording must finish before automatic submission');
  }
}
const newest = recordings['cambridge-19-test-3']!;
assert.ok(existsSync('public' + newest.url));
assert.ok(statSync('public' + newest.url).size > 1_000_000);
console.log('Cambridge 15–21: all 28 launchable listening tests have recordings, ordered cues and sufficient timers.');
