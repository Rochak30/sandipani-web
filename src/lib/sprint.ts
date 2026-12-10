/**
 * The app's Mastery Sprint calendar rules (~/sandipani/src/lib/sprint-plan.ts),
 * used by the home page's countdown. A Sprint runs from today until the day
 * before the exam, at most 90 days. The app adds checks: a Mastery check on the
 * last day, a final check the day before, and on Sprints of 14+ days a check
 * every 7th day.
 */
export const MAX_SPRINT_DAYS = 90;

export type CheckKind = 'check' | 'final' | 'mastery';
export type PathDay = { day: number; check: CheckKind | null };

/** Whole days from `from` to `to` (YYYY-MM-DD, local dates). */
export function daysBetween(from: string, to: string): number {
  const a = Date.UTC(...ymd(from));
  const b = Date.UTC(...ymd(to));
  return Math.round((b - a) / 86_400_000);
}

function ymd(iso: string): [number, number, number] {
  const [y, m, d] = iso.split('-').map(Number);
  return [y ?? 1970, (m ?? 1) - 1, d ?? 1];
}

/** Today in the visitor's own time zone, as YYYY-MM-DD. */
export function todayIso(now = new Date()): string {
  return isoOf(now);
}

export function isoOf(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDays(iso: string, n: number): string {
  const [y, m, d] = ymd(iso);
  return isoOf(new Date(y, m, d + n));
}

/** How many Sprint days there are before the exam (the app's `lengthForExam`). */
export function sprintLength(today: string, exam: string): number {
  return Math.max(1, Math.min(MAX_SPRINT_DAYS, daysBetween(today, exam)));
}

/** The app's `checkOn`, for a Sprint that covers a topic or a subject. */
export function checkOn(length: number, day: number): CheckKind | null {
  if (day === length) return 'mastery';
  if (day === length - 1) return 'final';
  if (length >= 14 && day % 7 === 0 && day < length - 1) return 'check';
  return null;
}

export function sprintDays(length: number): PathDay[] {
  return Array.from({ length }, (_, i) => ({ day: i + 1, check: checkOn(length, i + 1) }));
}

/** "Sun 20 Dec" */
export function shortDate(iso: string): string {
  const [y, m, d] = ymd(iso);
  return new Date(y, m, d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
}
