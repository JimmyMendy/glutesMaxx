import assert from 'node:assert/strict';
import { test } from 'node:test';

import { overallScore, placeholderScan, projection, weakestZone, ZONES } from './scores.ts';

test('placeholder scan is stable for the same inputs', () => {
  assert.deepEqual(placeholderScan('Maya-62-165', 'grow'), placeholderScan('Maya-62-165', 'grow'));
});

test('weakest zone really is the lowest score', () => {
  for (const seed of ['a', 'b', 'Maya', 'Zoë-70-158', 'x'.repeat(30)]) {
    const r = placeholderScan(seed, 'lift');
    for (const z of ZONES) assert.ok(r.scores[r.weakest] <= r.scores[z.key], `${seed}: ${z.key}`);
    assert.equal(weakestZone(r.scores), r.weakest);
    assert.equal(overallScore(r.scores), r.overall);
  }
});

test('hip dips goal flags the side glute; quads blocker flags the upper glute', () => {
  assert.equal(placeholderScan('seed', 'hipdips').weakest, 'side');
  assert.equal(placeholderScan('seed', 'grow', ['quads']).weakest, 'shelf');
});

test('projection starts at the current score, rises steadily and caps at 90', () => {
  const p = projection(58);
  assert.equal(p.length, 13);
  assert.equal(p[0], 58);
  assert.equal(p[12], 72);
  for (let i = 1; i < p.length; i++) assert.ok(p[i] > p[i - 1]);
  assert.equal(projection(85)[12], 90);
});
