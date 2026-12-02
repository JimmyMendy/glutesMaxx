import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import type { Frequency, Goal, Place } from '@/lib/plan';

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
}

const initial: Answers = {
  age: 27,
  heightCm: 165,
  weightKg: 62,
  imperial: false,
  blockers: [],
  name: '',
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
