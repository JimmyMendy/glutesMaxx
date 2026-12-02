/**
 * Glute zones, scan results and the 12-week projection.
 *
 * `placeholderScan` stands in for the real AI scan until the scoring backend exists.
 * It returns stable, believable scores from the person's answers so the flow can be
 * designed and tested. It must be replaced before launch.
 */

export const ZONES = [
  { key: 'shelf', name: 'Upper glute' },
  { key: 'side', name: 'Side glute' },
  { key: 'proj', name: 'Projection' },
  { key: 'lower', name: 'Lower glute' },
  { key: 'sym', name: 'Symmetry' },
  { key: 'whr', name: 'Waist-to-hip' },
] as const;

export type ZoneKey = (typeof ZONES)[number]['key'];
export type ZoneScores = Record<ZoneKey, number>;

export interface ScanResult {
  scores: ZoneScores;
  weakest: ZoneKey;
  overall: number;
}

export const zoneName = (k: ZoneKey) => ZONES.find((z) => z.key === k)!.name;

export function weakestZone(scores: ZoneScores): ZoneKey {
  return ZONES.reduce((min, z) => (scores[z.key] < scores[min] ? z.key : min), ZONES[0].key as ZoneKey);
}

export function overallScore(scores: ZoneScores): number {
  return Math.round(ZONES.reduce((sum, z) => sum + scores[z.key], 0) / ZONES.length);
}

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0 || 1;
}

/** Stand-in for the AI scan. Same inputs always give the same result. */
export function placeholderScan(seed: string, goal?: string, blockers: string[] = []): ScanResult {
  let r = hash(seed);
  const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const weak: ZoneKey =
    goal === 'hipdips' ? 'side' : blockers.includes('quads') ? 'shelf' : (['shelf', 'lower', 'side', 'proj'] as const)[Math.floor(rnd() * 4)];
  const scores = Object.fromEntries(ZONES.map((z) => [z.key, Math.round(67 + rnd() * 17)])) as ZoneScores;
  scores[weak] = Math.round(52 + rnd() * 10);
  return { scores, weakest: weak, overall: overallScore(scores) };
}

/**
 * Expected score for the weakest zone over 12 weeks: fast early gains that slow down,
 * about +14 points in total, capped at 90. An estimate, shown as one.
 */
export function projection(from: number, weeks = 12): number[] {
  const to = Math.min(from + 14, 90);
  const k = 5;
  const norm = 1 - Math.exp(-weeks / k);
  return Array.from({ length: weeks + 1 }, (_, w) => Math.round((from + ((to - from) * (1 - Math.exp(-w / k))) / norm) * 10) / 10);
}
