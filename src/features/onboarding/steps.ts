import type { Answers } from './answers';

export interface Option {
  value: string;
  label: string;
  sub?: string;
}

type ChoiceKey = 'goal' | 'frequency' | 'activity' | 'guide' | 'place';

export type Step =
  | { id: string; kind: 'single'; key: ChoiceKey; title: string; why: string; options: Option[] }
  | { id: string; kind: 'multi'; key: 'blockers'; title: string; why: string; options: Option[] }
  | { id: string; kind: 'info'; graphic: 'map' | 'radarWeak' | 'radarBalanced'; title: string; why: string }
  | { id: string; kind: 'age' | 'body' | 'name' | 'summary' };

/**
 * Quiz order after the welcome screen. Copy matches prototypes/onboarding.html.
 * After the last step the flow continues with the scan screens in src/app/onboarding/.
 */
export const STEPS: Step[] = [
  {
    id: 'goal', kind: 'single', key: 'goal',
    title: 'What do you want from your glutes?',
    why: 'Your goal sets your calories and how fast your weights go up.',
    options: [
      { value: 'grow', label: 'Grow bigger glutes', sub: 'Small calorie surplus, heavy lifting' },
      { value: 'lift', label: 'Lift and round', sub: 'Build shape while staying lean' },
      { value: 'hipdips', label: 'Fill out hip dips', sub: 'Extra side glute work' },
      { value: 'tone', label: 'Tone and strengthen', sub: 'Firmer and stronger, same size' },
    ],
  },
  {
    id: 'why', kind: 'info', graphic: 'map',
    title: "We find the zone that's holding your shape back",
    why: 'Then most of your sets go there, while everything else keeps up.',
  },
  { id: 'age', kind: 'age' },
  { id: 'body', kind: 'body' },
  {
    id: 'frequency', kind: 'single', key: 'frequency',
    title: 'How often do you train glutes now?',
    why: 'This sets a weekly amount of work you can recover from.',
    options: [
      { value: '0', label: '0 to 1 times a week', sub: 'Just starting' },
      { value: '2', label: '2 to 3 times a week', sub: 'Building a habit' },
      { value: '4', label: '4 or more times a week', sub: 'Already committed' },
    ],
  },
  {
    id: 'routines', kind: 'info', graphic: 'radarWeak',
    title: 'Most routines leave one zone behind',
    why: 'Squats and lunges mostly hit the same areas, so the gaps stay gaps.',
  },
  {
    id: 'gaps', kind: 'info', graphic: 'radarBalanced',
    title: 'Your plan trains the gaps first',
    why: 'Weekly sets shift towards your weakest zones until your shape evens out.',
  },
  {
    id: 'activity', kind: 'single', key: 'activity',
    title: 'How active are you outside workouts?',
    why: 'Steps and daily movement change how much you need to eat.',
    options: [
      { value: '1.2', label: 'Mostly sitting', sub: 'Desk job, little walking' },
      { value: '1.375', label: 'Lightly active', sub: 'On my feet some of the day' },
      { value: '1.55', label: 'Active', sub: 'Lots of walking or a physical job' },
      { value: '1.725', label: 'Very active', sub: 'On the move most of the day' },
    ],
  },
  {
    id: 'guide', kind: 'single', key: 'guide',
    title: 'What guides your glute training right now?',
    why: 'This shows us what your current routine is missing.',
    options: [
      { value: 'social', label: 'Videos on social media' },
      { value: 'pt', label: 'A personal trainer' },
      { value: 'app', label: 'Another programme or app' },
      { value: 'none', label: 'Nothing, I make it up' },
    ],
  },
  {
    id: 'blockers', kind: 'multi', key: 'blockers',
    title: 'What has been holding you back?',
    why: 'Pick as many as you like. Your plan tackles each one.',
    options: [
      { value: 'nogrow', label: "I train but they don't grow" },
      { value: 'quads', label: 'My quads or lower back take over' },
      { value: 'which', label: "I don't know which exercises work" },
      { value: 'protein', label: "I don't eat enough protein" },
      { value: 'motivation', label: 'I lose motivation after a few weeks' },
      { value: 'time', label: "I don't have much time" },
    ],
  },
  {
    id: 'place', kind: 'single', key: 'place',
    title: 'Where will you train?',
    why: 'Every exercise in your plan will use what you actually have.',
    options: [
      { value: 'gym', label: 'Gym', sub: 'Machines, cables and free weights' },
      { value: 'home', label: 'Home', sub: 'Bodyweight and dumbbells' },
      { value: 'bands', label: 'Home with bands', sub: 'Resistance bands and a mat' },
      { value: 'mix', label: 'Mix of both', sub: 'Gym days and home days' },
    ],
  },
  { id: 'summary', kind: 'summary' },
  { id: 'name', kind: 'name' },
];

export const stepIndex = (id: string) => STEPS.findIndex((s) => s.id === id);

/** Whether the person can continue from this step with their current answers. */
export function canContinue(step: Step, a: Answers): boolean {
  switch (step.kind) {
    case 'single':
      return Boolean(a[step.key]);
    case 'multi':
      return a.blockers.length > 0;
    case 'name':
      return a.name.trim().length > 0;
    default:
      return true;
  }
}
