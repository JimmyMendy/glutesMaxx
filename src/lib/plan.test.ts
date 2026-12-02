import assert from 'node:assert/strict';
import { test } from 'node:test';

import { bmrFemale, cmToFeetInches, computePlan, kgToLb } from './plan.ts';

test('BMR matches Mifflin-St Jeor for a 27-year-old, 165 cm, 62 kg woman', () => {
  // 620 + 1031.25 - 135 - 161
  assert.equal(bmrFemale(62, 165, 27), 1355.25);
});

test('growth goal adds a 250 kcal surplus and rounds to 10', () => {
  const plan = computePlan({
    goal: 'grow', age: 27, heightCm: 165, weightKg: 62, activity: 1.375, frequency: '2', place: 'gym',
  });
  // 1355.25 * 1.375 = 1863.47 + 250 = 2113.47 -> 2110
  assert.equal(plan.calories, 2110);
  assert.equal(plan.proteinG, 112);
  assert.equal(plan.sessionsPerWeek, 3);
  assert.equal(plan.exerciseCount, 16);
});

test('beginners get 2 sessions and home plans get 12 exercises', () => {
  const plan = computePlan({
    goal: 'tone', age: 40, heightCm: 160, weightKg: 70, activity: 1.2, frequency: '0', place: 'bands',
  });
  assert.equal(plan.sessionsPerWeek, 2);
  assert.equal(plan.exerciseCount, 12);
});

test('unit conversions', () => {
  assert.deepEqual(cmToFeetInches(165), { ft: 5, inch: 5 });
  assert.equal(kgToLb(62), 137);
});
