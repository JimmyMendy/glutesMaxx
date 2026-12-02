import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import { computePlan, type Frequency, type Goal, type Place } from '@/lib/plan';
import type { ScanResult } from '@/lib/scores';

export interface Answers {
  goal?: Goal;
  age: number;
  heightCm: number;
  weightKg: number;
  imperial: boolean;
  frequency?: Frequency;
  /** Activity multiplier, stored as a string so it can be an option value. */
  activity?: string;
  guide?: string;
  blockers: string[];
  place?: Place;
  name: string;
  photos: { back?: string; side?: string };
  scan?: ScanResult;
  skippedScan: boolean;
  billing: 'year' | 'week';
}

const initial: Answers = {
  age: 27,
  heightCm: 165,
  weightKg: 62,
  imperial: false,
  blockers: [],
  name: '',
  photos: {},
  skippedScan: false,
  billing: 'year',
};

interface Ctx {
  answers: Answers;
  update: (patch: Partial<Answers>) => void;
  reset: () => void;
}

const AnswersContext = createContext<Ctx | null>(null);

/** Holds onboarding answers in memory. They survive going back and forward between steps. */
export function AnswersProvider({ children }: { children: ReactNode }) {
  const [answers, setAnswers] = useState<Answers>(initial);
  const value = useMemo<Ctx>(
    () => ({
      answers,
      update: (patch) => setAnswers((a) => ({ ...a, ...patch })),
      reset: () => setAnswers(initial),
    }),
    [answers],
  );
  return <AnswersContext.Provider value={value}>{children}</AnswersContext.Provider>;
}

export function useAnswers() {
  const ctx = useContext(AnswersContext);
  if (!ctx) throw new Error('useAnswers must be used inside AnswersProvider');
  return ctx;
}

/** Plan numbers from the current answers, with sensible defaults for anything skipped. */
export function planFrom(a: Answers) {
  return computePlan({
    goal: a.goal ?? 'lift',
    age: a.age,
    heightCm: a.heightCm,
    weightKg: a.weightKg,
    activity: Number(a.activity ?? 1.375),
    frequency: a.frequency ?? '2',
    place: a.place ?? 'gym',
  });
}

export const PLACE_LABEL: Record<Place, string> = { gym: 'the gym', home: 'home', bands: 'bands at home', mix: 'gym and home' };
export const displayName = (a: Answers) => a.name.trim() || 'You';

/** Real photo URI, or undefined for none / the development sample (drawn as an illustration). */
export const photoUri = (u?: string) => (u && u !== 'sample' ? u : undefined);
