/**
 * Turns onboarding answers into the numbers shown in the plan.
 * Pure functions with no imports, so they can be unit tested with `node --test`.
 */

export type Goal = 'grow' | 'lift' | 'hipdips' | 'tone';
export type Frequency = '0' | '2' | '4';
export type Place = 'gym' | 'home' | 'bands' | 'mix';

export interface PlanInput {
  goal: Goal;
  age: number;
  heightCm: number;
  weightKg: number;
  /** Activity multiplier applied to BMR (1.2 to 1.725). */
  activity: number;
  frequency: Frequency;
  place: Place;
}

export interface Plan {
  calories: number;
  proteinG: number;
  sessionsPerWeek: number;
  exerciseCount: number;
}

/** Calories added on top of maintenance for each goal. */
const GOAL_SURPLUS: Record<Goal, number> = { grow: 250, lift: 0, hipdips: 150, tone: 0 };
const SESSIONS: Record<Frequency, number> = { '0': 2, '2': 3, '4': 4 };
const EXERCISES: Record<Place, number> = { gym: 16, home: 12, bands: 12, mix: 16 };

/** Mifflin-St Jeor resting energy for women, in kcal/day. */
export function bmrFemale(weightKg: number, heightCm: number, age: number): number {
  return 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
}

export function computePlan(input: PlanInput): Plan {
  const maintenance = bmrFemale(input.weightKg, input.heightCm, input.age) * input.activity;
  return {
    calories: Math.round((maintenance + GOAL_SURPLUS[input.goal]) / 10) * 10,
    proteinG: Math.round(input.weightKg * 1.8),
    sessionsPerWeek: SESSIONS[input.frequency],
    exerciseCount: EXERCISES[input.place],
  };
}

export const cmToFeetInches = (cm: number) => {
  const totalIn = Math.round(cm / 2.54);
  return { ft: Math.floor(totalIn / 12), inch: totalIn % 12 };
};
export const kgToLb = (kg: number) => Math.round(kg * 2.2046);
