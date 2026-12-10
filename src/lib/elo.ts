import { RANKS, type Rank } from '@/data/ranks';

/**
 * The app's Elo rules (~/sandipani/src/lib/rating.ts), copied so the site's
 * demo moves exactly as the app does: lower ranks gain more and lose less, a run
 * of right answers multiplies gains by up to 1.4×, and you never fall more than
 * one rank below your best. Keep in step with the app when it changes.
 */
export type Difficulty = 1 | 2 | 3;

const BASE_GAIN: Record<Difficulty, number> = { 1: 8, 2: 14, 3: 22 };
const BASE_LOSS: Record<Difficulty, number> = { 1: 14, 2: 9, 3: 5 };

export function rankIndexForElo(elo: number): number {
  let i = 0;
  for (let r = 0; r < RANKS.length; r++) if (elo >= RANKS[r]!.min) i = r;
  return i;
}

export function rankForElo(elo: number): Rank {
  return RANKS[rankIndexForElo(elo)]!;
}

export function nextRank(elo: number): Rank | null {
  return RANKS[rankIndexForElo(elo) + 1] ?? null;
}

/** 0 at the start of a rank, 1 at the next one. */
export function rankProgress(elo: number): number {
  const here = rankForElo(elo);
  const next = nextRank(elo);
  if (!next) return 1;
  return Math.min(1, Math.max(0, (elo - here.min) / (next.min - here.min)));
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ladderPosition = (elo: number) => rankIndexForElo(elo) / (RANKS.length - 1);

export function eloDelta(elo: number, difficulty: Difficulty, correct: boolean, run: number): number {
  const t = ladderPosition(elo);
  if (correct) {
    const runMultiplier = 1 + Math.min(Math.max(run - 1, 0), 5) * 0.08;
    return Math.round(BASE_GAIN[difficulty] * lerp(1.6, 0.5, t) * runMultiplier);
  }
  return -Math.round(BASE_LOSS[difficulty] * lerp(0.4, 1.5, t));
}

export function eloFloor(peakElo: number): number {
  return RANKS[Math.max(0, rankIndexForElo(peakElo) - 1)]!.min;
}

export function applyElo(elo: number, delta: number, peakElo: number): number {
  return Math.max(eloFloor(peakElo), Math.max(0, elo + delta));
}

/** Beat the Clock's time for a question: 30 seconds, or the question's own time when longer. */
export function clockSeconds(parSeconds: number): number {
  return Math.max(30, parSeconds);
}
