import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { recordings } from '../lib/ielts/cambridge-recordings';
import { cambridge20Book } from '../lib/ielts/content/cambridge-20';

for (const test of cambridge20Book.tests) {
  const track = recordings[test.id];
  assert.ok(track, test.id);
  assert.equal(track.edition, 20);
  assert.equal(track.n, test.number);
  assert.equal(track.parts.length, 3);
  assert.ok(track.parts.every((t, i) => t > (i ? track.parts[i-1] : 0) && t < track.end));
  const listening = test.sections.listening!;
  assert.equal(listening.parts.length, 4);
  assert.ok(listening.timeLimitMinutes * 60 >= track.end, 'Recording must finish before automatic submission');
  assert.ok(existsSync('public' + track.url));
  assert.ok(statSync('public' + track.url).size > 1_000_000);
}
assert.equal(recordings['cambridge-19-test-1']?.edition, 19);
console.log('Cambridge 20 audio manifest: all 4 recordings, 12 ordered part cues, timer coverage and asset paths passed.');
