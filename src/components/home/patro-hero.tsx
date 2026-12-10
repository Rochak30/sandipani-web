'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Icon } from '@/components/icon';
import { BS_MONTHS, BS_MONTHS_EN, BS_WEEKDAYS, EN_WEEKDAYS, npNum, toBs } from '@/lib/bs-date';
import { reducedMotion, richMotion } from '@/lib/motion';
import { site } from '@/lib/site';
import { MAX_SPRINT_DAYS, addDays, checkOn, daysBetween, isoOf, shortDate, sprintLength } from '@/lib/sprint';

/** The app's own exam-date shortcuts ("Plan it for me", step 1). */
const SHORTCUTS = [14, 30, 45, 60, 90] as const;
const DEFAULT_DAYS = 30;
/** The minutes a usual day starts with in the app's planner (its smallest choice). */
const DAY_MINUTES = 20;
/** One page of the patro: five weeks from the week of today. */
const PAGE_DAYS = 35;

const subscribe = () => () => {};
const BUILD_DAY = isoOf(new Date());

type Mark = 'past' | 'practice' | 'today' | 'check' | 'final' | 'mastery' | 'exam' | 'after';

function isoToDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number) as [number, number, number];
  return new Date(y, m - 1, d);
}

/** What a date holds in the plan: today, a practice day, one of the app's checks, the exam. */
function markFor(iso: string, today: string, exam: string): Mark {
  const fromToday = daysBetween(today, iso);
  const toExam = daysBetween(iso, exam);
  if (toExam === 0) return 'exam';
  if (toExam < 0) return 'after';
  if (fromToday < 0) return 'past';
  const length = sprintLength(today, exam);
  const check = checkOn(length, fromToday + 1);
  if (check === 'mastery') return 'mastery';
  if (check === 'final') return 'final';
  if (fromToday === 0) return 'today';
  if (check === 'check') return 'check';
  return 'practice';
}

const LABEL: Partial<Record<Mark, string>> = {
  practice: `${DAY_MINUTES} min`,
  today: 'Today',
  check: 'Check',
  final: 'Final check',
  mastery: 'Mastery check',
  exam: 'Exam',
};

/** The red ballpoint's loop around the exam date: a quick, slightly open ellipse. */
function PenCircle({ id, small = false, delay = 180 }: { id: string; small?: boolean; delay?: number }) {
  return (
    <svg
      key={id}
      viewBox="0 0 100 80"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute overflow-visible ${small ? '-top-[48%] -left-[58%] h-[196%] w-[216%]' : '-top-[42%] -left-[46%] h-[184%] w-[192%]'}`}
      aria-hidden="true">
      <path
        className="pen-stroke pen-draw"
        style={{ ['--len' as string]: 330, ['--pen-ms' as string]: '620ms', ['--pen-delay' as string]: `${delay}ms` }}
        strokeWidth={small ? 3 : 4.2}
        vectorEffect="non-scaling-stroke"
        d="M86 30C80 9 30 4 13 22 1 36 10 63 42 70c27 6 52-6 51-28-1-14-17-24-34-25"
      />
    </svg>
  );
}

/** The Sunday that starts the week of a date (the patro's week starts on Sunday). */
function weekStart(iso: string): string {
  return addDays(iso, -isoToDate(iso).getDay());
}

/** "मंसिर–पुस २०८३": the Bikram Sambat months a page of days covers. */
function spanLabel(first: string, last: string): { np: string; en: string } {
  const a = toBs(isoToDate(first));
  const b = toBs(isoToDate(last));
  if (!a || !b) return { np: '', en: '' };
  const np =
    a.month === b.month && a.year === b.year
      ? `${BS_MONTHS[a.month]} ${npNum(a.year)}`
      : a.year === b.year
        ? `${BS_MONTHS[a.month]}–${BS_MONTHS[b.month]} ${npNum(a.year)}`
        : `${BS_MONTHS[a.month]} ${npNum(a.year)} – ${BS_MONTHS[b.month]} ${npNum(b.year)}`;
  const en = `${BS_MONTHS_EN[a.month]}${a.month !== b.month ? `–${BS_MONTHS_EN[b.month]}` : ''} ${b.year} · ${isoToDate(first).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} – ${isoToDate(last).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`;
  return { np, en };
}

/**
 * A page of the patro: whole weeks of days, each with its Bikram Sambat date
 * large and the English date small. Where a Nepali month begins, its name is
 * printed in the cell, so today, the plan and the exam share one page.
 */
function PatroGrid({ start, weeks, today, exam, compact = false, printIn = false }: { start: string; weeks: number; today: string; exam: string; compact?: boolean; printIn?: boolean }) {
  const days = Array.from({ length: weeks * 7 }, (_, i) => addDays(start, i));
  return (
    <div className={`grid grid-cols-7 border-l border-rule ${printIn ? 'patro-print' : ''}`} role="list" aria-label="Your plan, day by day">
      {days.map((iso, i) => {
        const date = isoToDate(iso);
        const bs = toBs(date);
        const mark = markFor(iso, today, exam);
        const saturday = date.getDay() === 6;
        const monthStart = bs?.day === 1 || (i === 0 && !compact);
        const enDay = date.getDate();
        const label = LABEL[mark];
        const numeral = (
          <span
            className={`deva relative leading-[1] ${compact ? 'text-[17px]' : 'text-[21px] sm:text-[31px] 2xl:text-[38px]'} ${
              mark === 'past' ? 'text-muted' : mark === 'exam' || saturday ? 'text-red' : mark === 'today' ? 'text-blue' : 'text-ink'
            }`}
            lang="ne">
            {bs ? npNum(bs.day) : ''}
            {mark === 'exam' ? <PenCircle id={iso} small={compact} delay={printIn ? 900 : 180} /> : null}
          </span>
        );
        if (compact) {
          return (
            <div
              key={iso}
              role="listitem"
              aria-label={`${shortDate(iso)}${label ? `: ${label}` : ''}`}
              style={{ ['--w' as string]: Math.floor(i / 7) + (i % 7) }}
              className={`relative flex min-h-[38px] flex-col items-center justify-center border-r border-b border-rule ${mark === 'today' ? 'bg-blue-soft' : mark === 'past' ? 'bg-paper-2/70' : ''}`}>
              {monthStart && bs ? (
                <span className="deva absolute top-0.5 left-1 text-[9px] leading-none text-red-text" lang="ne">
                  {BS_MONTHS[bs.month]}
                </span>
              ) : null}
              {numeral}
              {mark === 'check' || mark === 'final' || mark === 'mastery' ? <span className="mt-0.5 size-1.5 rotate-45 bg-gold" aria-hidden="true" /> : null}
              {mark === 'practice' ? <span className="mt-0.5 size-1.5 rounded-full border border-muted" aria-hidden="true" /> : null}
              {mark === 'today' ? <span className="pointer-events-none absolute inset-[2px] rounded-[4px] border-2 border-blue" aria-hidden="true" /> : null}
            </div>
          );
        }
        return (
          <div
            key={iso}
            role="listitem"
            aria-label={`${shortDate(iso)}${label ? `: ${label}` : ''}`}
            style={{ ['--w' as string]: Math.floor(i / 7) + (i % 7) }}
            className={`relative flex min-h-[56px] flex-col border-r border-b border-rule px-1 pt-1 pb-1 sm:min-h-[80px] sm:px-2 sm:pt-1.5 2xl:min-h-[98px] ${
              mark === 'today' ? 'bg-blue-soft' : mark === 'past' ? 'bg-paper-2/70' : ''
            }`}>
            <div className="flex items-start justify-between gap-1">
              {numeral}
              <span className={`hidden pt-0.5 text-right text-[12px] leading-tight font-bold sm:block text-muted`}>
                {monthStart && bs ? (
                  <span className="deva block text-[13px] text-red-text" lang="ne">
                    {BS_MONTHS[bs.month]}
                  </span>
                ) : null}
                {enDay === 1 ? date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : enDay}
              </span>
            </div>
            {mark !== 'past' && mark !== 'after' ? (
              <span
                className={`mt-auto flex items-start gap-1 text-[10.5px] leading-[1.15] font-extrabold sm:text-[12.5px] ${
                  mark === 'today' ? 'text-blue' : mark === 'exam' ? 'text-red-text' : mark === 'check' || mark === 'final' || mark === 'mastery' ? 'text-gold-text' : 'text-muted'
                }`}>
                {mark === 'practice' ? <span className="mt-[3px] size-2 shrink-0 rounded-full border-[1.5px] border-current sm:size-2.5" aria-hidden="true" /> : null}
                {mark === 'today' ? <span className="mt-[3px] size-2 shrink-0 rounded-full bg-current sm:size-2.5" aria-hidden="true" /> : null}
                {mark === 'check' || mark === 'final' || mark === 'mastery' ? <span className="mt-[3px] size-2 shrink-0 rotate-45 bg-gold sm:size-2.5" aria-hidden="true" /> : null}
                {mark === 'exam' ? <Icon name="star" size={12} className="mt-px shrink-0" /> : null}
                <span className="hidden sm:inline">{label}</span>
              </span>
            ) : null}
            {mark === 'today' ? <span className="pointer-events-none absolute inset-[3px] rounded-[6px] border-2 border-blue" aria-hidden="true" /> : null}
          </div>
        );
      })}
    </div>
  );
}

/** Today's leaf, torn from a desk patro: the date, and the question waiting further down. */
function TodayLeaf({ today, ref }: { today: string; ref?: React.Ref<HTMLAnchorElement> }) {
  const bs = toBs(isoToDate(today));
  if (!bs) return null;
  return (
    <a
      ref={ref}
      href="#try"
      className="tilt-leaf group relative mt-12 hidden w-[330px] -rotate-[1.6deg] rounded-[4px] bg-paper px-6 pt-7 pb-5 shadow-[0_18px_34px_-20px_rgb(58_36_0/0.55),0_2px_4px_-2px_rgb(58_36_0/0.25)] ring-1 ring-rule transition-transform duration-200 ease-(--ease-out-strong) hover:-translate-y-1 hover:-rotate-[0.6deg] lg:block">
      <span className="absolute inset-x-3 top-2 h-2 bg-[radial-gradient(circle,var(--rule-2)_2px,transparent_2.4px)] bg-[length:12px_8px] bg-repeat-x" aria-hidden="true" />
      <div className="flex items-end gap-4">
        <div>
          <p className="deva text-[19px] leading-none text-red" lang="ne">
            आज
          </p>
          <p className="deva mt-1 text-[76px] leading-[0.8] text-blue" lang="ne">
            {npNum(bs.day)}
          </p>
        </div>
        <div className="pb-1">
          <p className="deva text-[24px] leading-none text-ink" lang="ne">
            {BS_MONTHS[bs.month]}
          </p>
          <p className="mt-1.5 text-[14px] font-bold text-muted">{shortDate(today)}</p>
        </div>
      </div>
      <p className="mt-4 text-[17px] leading-snug font-extrabold text-ink">Today&rsquo;s question is waiting.</p>
      <p className="mt-1 text-[15px] leading-snug text-ink-2">
        A real CA Foundation question, against the clock.{' '}
        <span className="font-extrabold text-blue underline decoration-2 underline-offset-4 group-hover:text-ink">Try it</span>
      </p>
    </a>
  );
}

/**
 * The home page's opening: a patro sheet. Five weeks from the week of today,
 * today ringed, the visitor's exam circled in red pen, and every day before it
 * marked with its practice by the app's own Sprint rules. A later exam turns
 * the patro to the page that holds it.
 */
export function PatroHero() {
  const today = useSyncExternalStore(subscribe, () => isoOf(new Date()), () => BUILD_DAY);
  const [examChoice, setExamChoice] = useState<string | null>(null);
  const exam = examChoice ?? addDays(today, DEFAULT_DAYS);
  const start = weekStart(today);
  const examOffset = daysBetween(start, exam);
  // The first page stretches to six weeks when that keeps the exam on it.
  const firstWeeks = examOffset >= PAGE_DAYS && examOffset < PAGE_DAYS + 7 ? 6 : 5;
  const examPage = examOffset < firstWeeks * 7 ? 0 : Math.floor((examOffset - firstWeeks * 7) / PAGE_DAYS) + 1;
  const [shown, setShown] = useState<number | null>(null);
  const [flipKey, setFlipKey] = useState(0);
  const autoFlipped = useRef(false);
  // The mouse tilts the leaf and the calendar a few degrees (CSS reads --mx/--my; fine pointers only).
  // Only the decorative leaf moves; the planner itself stays still. The values are
  // written on the leaf alone, so the calendar never restyles while the mouse moves.
  const stage = useRef<HTMLDivElement>(null);
  const leaf = useRef<HTMLAnchorElement>(null);
  const frame = useRef(0);
  const tilt = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !stage.current || !leaf.current) return;
    const area = stage.current;
    const el = leaf.current;
    const x = e.clientX;
    const y = e.clientY;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const r = area.getBoundingClientRect();
      el.style.setProperty('--mx', (((x - r.left) / r.width - 0.5) * 2).toFixed(3));
      el.style.setProperty('--my', (((y - r.top) / r.height - 0.5) * 2).toFixed(3));
    });
  };
  const untilt = () => {
    cancelAnimationFrame(frame.current);
    leaf.current?.style.setProperty('--mx', '0');
    leaf.current?.style.setProperty('--my', '0');
  };

  const page = shown ?? 0;
  const pageStart = page === 0 ? start : addDays(start, firstWeeks * 7 + (page - 1) * PAGE_DAYS);
  const weeks = page === 0 ? firstWeeks : 5;
  const pageEnd = addDays(pageStart, weeks * 7 - 1);
  const span = spanLabel(pageStart, pageEnd);

  // The one authored moment: when the exam lies on a later page, the patro turns
  // to it soon after the page opens and the pen circles the day.
  useEffect(() => {
    if (autoFlipped.current) return;
    if (examPage === 0) {
      autoFlipped.current = true;
      return;
    }
    const still = reducedMotion();
    const timer = window.setTimeout(
      () => {
        autoFlipped.current = true;
        setShown(examPage);
        if (!still) setFlipKey((k) => k + 1);
      },
      still ? 0 : richMotion() ? 1600 : 700
    );
    return () => window.clearTimeout(timer);
  }, [examPage]);

  const goTo = (p: number) => {
    setShown(p);
    setFlipKey((k) => k + 1);
  };

  const chooseExam = (iso: string) => {
    const away = daysBetween(today, iso);
    const clamped = away < 1 ? addDays(today, 1) : away > MAX_SPRINT_DAYS ? addDays(today, MAX_SPRINT_DAYS) : iso;
    setExamChoice(clamped);
    const off = daysBetween(start, clamped);
    const fw = off >= PAGE_DAYS && off < PAGE_DAYS + 7 ? 6 : 5;
    const p = off < fw * 7 ? 0 : Math.floor((off - fw * 7) / PAGE_DAYS) + 1;
    if (p !== page) goTo(p);
    else setFlipKey((k) => k + 1);
  };

  const daysAway = daysBetween(today, exam);
  const planLength = sprintLength(today, exam);
  let planChecks = 0;
  for (let d = 1; d <= planLength; d++) if (checkOn(planLength, d) === 'check') planChecks++;
  const plan = { length: planLength, checks: planChecks };

  const live = site.download.available && Boolean(site.download.apkUrl);

  return (
    <div ref={stage} onPointerMove={tilt} onPointerLeave={untilt} className="grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.28fr)]">
      {/* The promise, printed on the left of the sheet */}
      <div className="px-5 pt-9 pb-8 sm:px-10 sm:pt-12 lg:border-r lg:border-rule lg:px-[clamp(48px,3.6vw,72px)] lg:pt-16 lg:pb-14">
        <h1 className="intro-ink text-[46px] leading-[0.94] font-black tracking-[-0.038em] text-ink sm:text-[68px] xl:text-[clamp(84px,6.4vw,124px)]">
          Your exam day,{' '}
          <span className="relative inline-block whitespace-nowrap">
            circled.
            <svg viewBox="0 0 300 110" preserveAspectRatio="none" className="pointer-events-none absolute -inset-x-[7%] -top-[16%] -bottom-[14%] h-[130%] w-[114%] overflow-visible" aria-hidden="true">
              <path
                className="pen-stroke pen-draw"
                style={{ ['--len' as string]: 1700, ['--pen-ms' as string]: '700ms', ['--pen-delay' as string]: '600ms' }}
                strokeWidth="5"
                vectorEffect="non-scaling-stroke"
                d="M262 26C214 4 92 2 38 26 4 41 5 76 48 92c58 21 190 18 232-12 22-16 18-44-12-58-28-13-74-16-108-14"
              />
            </svg>
          </span>
        </h1>

        {/* Phones: the patro's first page in small, so today and the circled exam are on the first screen */}
        <div className="mt-6 rounded-[6px] border-[1.5px] border-ink bg-paper lg:hidden">
          <div className="flex items-center justify-between gap-3 border-b border-rule px-3 py-2">
            <span className="deva text-[17px] leading-none text-ink" lang="ne">
              {spanLabel(start, addDays(start, firstWeeks * 7 - 1)).np}
            </span>
            <a href="#patro" className="rounded-full bg-red px-3 py-1 text-[13px] font-extrabold text-white">
              Exam in {daysAway} days
            </a>
          </div>
          <div className="grid grid-cols-7 border-b border-rule" aria-hidden="true">
            {BS_WEEKDAYS.map((d, i) => (
              <span key={d} className={`deva py-1 text-center text-[11px] ${i === 6 ? 'text-red' : 'text-muted'}`} lang="ne">
                {d}
              </span>
            ))}
          </div>
          <PatroGrid start={start} weeks={firstWeeks} today={today} exam={exam} compact printIn={!examChoice} />
        </div>

        <p className="intro-rise mt-6 max-w-[34em] text-[18px] leading-[1.55] text-ink-2 [--rise-delay:300ms] sm:text-[19.5px] 2xl:text-[21px]">
          Tell Sandipani when your ICAN exam is, and every day before it gets its practice: short daily sessions, a check
          every week and a final check before the big day. Real questions in Nepal&rsquo;s own context, on every level.
        </p>
        <div className="intro-rise mt-8 flex flex-wrap items-center gap-x-5 gap-y-4 [--rise-delay:360ms]">
          <Link href="/download/" className="btn-red h-[58px] px-7 text-[18px]">
            {live ? 'Get Sandipani for Android' : 'Get it first on Android'}
            <Icon name="chevron-right" size={20} strokeWidth={2.8} />
          </Link>
          <Link href="/how-it-works/" className="text-[16px] font-extrabold text-ink underline decoration-2 underline-offset-[6px] hover:text-blue">
            See how it works
          </Link>
        </div>
        <p className="intro-rise mt-4 text-[15px] text-muted [--rise-delay:420ms]">
          {live ? '' : 'Coming soon to Android. '}
          {site.plans.trialHours / 24} days free on every level, no payment details asked.
        </p>
        <TodayLeaf today={today} ref={leaf} />
      </div>

      {/* The patro itself */}
      <div id="patro" className="border-t border-rule px-3 pt-6 pb-7 sm:px-8 lg:border-t-0 lg:px-[clamp(36px,3vw,64px)] lg:pt-8 lg:pb-10">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="When is your exam?">
          <span className="mr-1 text-[15px] font-extrabold text-ink">Exam in</span>
          {SHORTCUTS.map((n) => {
            const iso = addDays(today, n);
            return (
              <button key={n} type="button" className="chip h-10 lg:min-h-9 lg:px-3 lg:text-[14px]" aria-pressed={exam === iso} onClick={() => chooseExam(iso)}>
                {n} days
              </button>
            );
          })}
          <label className="chip relative h-10 cursor-pointer lg:min-h-9 lg:px-3 lg:text-[14px]" aria-label="Pick your exam date">
            <Icon name="calendar" size={16} />
            Pick a date
            <input
              type="date"
              className="absolute inset-0 cursor-pointer opacity-0"
              min={addDays(today, 1)}
              max={addDays(today, MAX_SPRINT_DAYS)}
              value={exam}
              onChange={(e) => e.target.value && chooseExam(e.target.value)}
              onClick={(e) => {
                try {
                  (e.currentTarget as HTMLInputElement).showPicker?.();
                } catch {}
              }}
            />
          </label>
        </div>

        <div className="mt-5 flex items-end justify-between gap-3 border-b-2 border-ink pb-2">
          <div aria-live="polite">
            <p className="deva text-[28px] leading-none text-ink sm:text-[34px]" lang="ne">
              {span.np}
            </p>
            <p className="mt-1 text-[14px] font-bold text-muted">{span.en}</p>
          </div>
          <div className="flex gap-2">
            <button type="button" className="btn-paper size-11 px-0" disabled={page === 0} aria-label="Earlier weeks" onClick={() => goTo(page - 1)}>
              <Icon name="chevron-left" size={20} strokeWidth={2.6} />
            </button>
            <button type="button" className="btn-paper size-11 px-0" disabled={page >= examPage} aria-label="Later weeks" onClick={() => goTo(page + 1)}>
              <Icon name="chevron-right" size={20} strokeWidth={2.6} />
            </button>
          </div>
        </div>

        <div className="mt-2 grid grid-cols-7 text-center" aria-hidden="true">
          {BS_WEEKDAYS.map((d, i) => (
            <span key={d} className={`deva pb-1.5 text-[14px] sm:text-[16px] ${i === 6 ? 'text-red' : 'text-ink'}`} lang="ne" title={EN_WEEKDAYS[i]}>
              {d}
            </span>
          ))}
        </div>

        <div className="[perspective:1600px]">
          <div key={`${page}-${flipKey}`} className={flipKey ? 'patro-flip-in origin-top' : ''}>
            <PatroGrid start={pageStart} weeks={weeks} today={today} exam={exam} printIn={flipKey === 0} />
          </div>
        </div>

        <p className="mt-4 text-[15px] leading-relaxed text-ink-2" aria-live="polite">
          <strong className="font-extrabold text-ink">
            Exam on {shortDate(exam)}, {daysAway} {daysAway === 1 ? 'day' : 'days'} away.
          </strong>{' '}
          {plan.length} practice {plan.length === 1 ? 'day' : 'days'}
          {plan.checks ? `, ${plan.checks} weekly ${plan.checks === 1 ? 'check' : 'checks'}` : ''}, a final check and a Mastery check.{' '}
          <span className="text-muted">Mastery Sprints are part of Premium after your free trial.</span>
        </p>
      </div>
    </div>
  );
}
