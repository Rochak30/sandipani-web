/**
 * Bikram Sambat (the Nepali calendar, the patro) for the dates the site shows.
 * Month lengths for BS 2080–2089 come from nepali-date-converter 3.4.2 (MIT),
 * checked on 2026-11-22 against Hamro Patro, ekantipur's daily panchang and
 * Merokalam (Kartik 2083 = 18 Oct – 16 Nov 2026; Mangsir 1, 2083 = 17 Nov 2026;
 * Poush 1, 2083 = 16 Dec 2026). Official calendars are published year by year,
 * so years after the next one are the best published projection.
 */
const FIRST_YEAR = 2080;
/** BS 2080 Baisakh 1 = 14 April 2023. */
const EPOCH_UTC = Date.UTC(2023, 3, 14);
const DAY_MS = 86_400_000;

const MONTH_DAYS: readonly (readonly number[])[] = [
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30], // 2080
  [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31], // 2081
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2082
  [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30], // 2083
  [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 30, 30], // 2084
  [31, 32, 31, 32, 30, 31, 30, 30, 29, 30, 30, 30], // 2085
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30], // 2086
  [31, 31, 32, 31, 31, 31, 30, 30, 29, 30, 30, 30], // 2087
  [30, 31, 32, 32, 30, 31, 30, 30, 29, 30, 30, 30], // 2088
  [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30], // 2089
];

/** As the wall patro prints them. */
export const BS_MONTHS = ['बैशाख', 'जेठ', 'असार', 'साउन', 'भदौ', 'असोज', 'कात्तिक', 'मंसिर', 'पुस', 'माघ', 'फागुन', 'चैत'] as const;
export const BS_MONTHS_EN = ['Baisakh', 'Jestha', 'Asar', 'Shrawan', 'Bhadra', 'Asoj', 'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'] as const;
/** Sunday first, as every patro does; Saturday is the weekly holiday. */
export const BS_WEEKDAYS = ['आइत', 'सोम', 'मंगल', 'बुध', 'बिही', 'शुक्र', 'शनि'] as const;
export const EN_WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

export type BsDate = { year: number; month: number; day: number };

const DIGITS = '०१२३४५६७८९';
/** 2083 → २०८३ */
export function npNum(n: number): string {
  return String(n).replace(/\d/g, (d) => DIGITS[Number(d)] ?? d);
}

export function bsMonthLength(year: number, month: number): number {
  return MONTH_DAYS[year - FIRST_YEAR]?.[month] ?? 30;
}

export function bsInRange(year: number): boolean {
  return year >= FIRST_YEAR && year < FIRST_YEAR + MONTH_DAYS.length;
}

/** Days since the epoch for a local calendar date (time of day ignored). */
function dayIndex(date: Date): number {
  return Math.round((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - EPOCH_UTC) / DAY_MS);
}

/** The BS date of a local date, or null outside BS 2080–2089. */
export function toBs(date: Date): BsDate | null {
  let rest = dayIndex(date);
  if (rest < 0) return null;
  for (let y = 0; y < MONTH_DAYS.length; y++) {
    const months = MONTH_DAYS[y]!;
    for (let m = 0; m < 12; m++) {
      const len = months[m]!;
      if (rest < len) return { year: FIRST_YEAR + y, month: m, day: rest + 1 };
      rest -= len;
    }
  }
  return null;
}

/** The local Date of a BS date (at local midnight). */
export function fromBs({ year, month, day }: BsDate): Date {
  let days = 0;
  for (let y = FIRST_YEAR; y < year; y++) days += MONTH_DAYS[y - FIRST_YEAR]!.reduce((a, b) => a + b, 0);
  for (let m = 0; m < month; m++) days += bsMonthLength(year, m);
  days += day - 1;
  const utc = new Date(EPOCH_UTC + days * DAY_MS);
  return new Date(utc.getUTCFullYear(), utc.getUTCMonth(), utc.getUTCDate());
}

/** The month after (or before) a BS month. */
export function shiftMonth({ year, month }: { year: number; month: number }, by: number): { year: number; month: number } {
  const total = year * 12 + month + by;
  return { year: Math.floor(total / 12), month: ((total % 12) + 12) % 12 };
}

/** "मंसिर २०८३" */
export function bsMonthLabel(year: number, month: number): string {
  return `${BS_MONTHS[month]} ${npNum(year)}`;
}
