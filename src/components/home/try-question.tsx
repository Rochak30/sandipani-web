'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Gem } from '@/components/gem';
import { Icon } from '@/components/icon';
import { SAMPLE_QUESTIONS } from '@/data/sample-questions';
import { applyElo, clockSeconds, eloDelta, nextRank, rankForElo, rankProgress } from '@/lib/elo';
import { reducedMotion } from '@/lib/motion';

type Result = 'right' | 'wrong' | 'timeout';
type Phase = 'ready' | 'asking' | 'checked' | 'done';
const LETTERS = ['A', 'B', 'C', 'D'] as const;

/** A number that counts to its new value instead of jumping. */
function useCountTo(value: number, ms = 700): number {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const duration = reducedMotion() ? 0 : ms;
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (now: number) => {
      const t = duration ? Math.min(1, (now - start) / duration) : 1;
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(Math.round(a + (value - a) * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
      else from.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, ms]);
  return shown;
}

/** The red ballpoint's marks: a tick for right, a cross for wrong, a ring around the answer that was right. */
function PenMark({ kind }: { kind: 'tick' | 'cross' | 'ring' }) {
  if (kind === 'ring') {
    return (
      <svg viewBox="0 0 60 50" className="pointer-events-none absolute -top-[9px] -left-[10px] h-[54px] w-[62px] overflow-visible" aria-hidden="true">
        <path className="pen-stroke pen-draw" style={{ ['--len' as string]: 200, ['--pen-delay' as string]: '260ms' }} strokeWidth="3.2" d="M50 18C47 6 18 3 8 15c-8 10-1 27 21 29 18 1 28-9 25-21-2-7-10-11-19-12" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" className="pointer-events-none absolute top-1/2 right-3 size-9 -translate-y-1/2 overflow-visible" aria-hidden="true">
      {kind === 'tick' ? (
        <path className="pen-stroke pen-draw" style={{ ['--len' as string]: 70, ['--pen-ms' as string]: '420ms' }} strokeWidth="4.2" d="M6 21l9 10L35 6" />
      ) : (
        <>
          <path className="pen-stroke pen-draw" style={{ ['--len' as string]: 50, ['--pen-ms' as string]: '260ms' }} strokeWidth="4" d="M9 8l23 25" />
          <path className="pen-stroke pen-draw" style={{ ['--len' as string]: 50, ['--pen-ms' as string]: '260ms', ['--pen-delay' as string]: '220ms' }} strokeWidth="4" d="M31 8L8 33" />
        </>
      )}
    </svg>
  );
}

function ClockRing({ left, total }: { left: number; total: number }) {
  const r = 20;
  const c = 2 * Math.PI * r;
  const share = Math.max(0, left / total);
  const urgent = left <= 5;
  return (
    <div className="relative grid size-14 place-items-center" role="timer" aria-label={`${Math.ceil(left)} seconds left`}>
      <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="24" cy="24" r={r} fill="none" stroke="var(--rule)" strokeWidth="4.5" />
        <circle cx="24" cy="24" r={r} fill="none" stroke={urgent ? 'var(--red)' : 'var(--ink)'} strokeWidth="4.5" strokeLinecap="round" strokeDasharray={`${share * c} ${c}`} />
      </svg>
      <span className={`num text-[16px] font-black ${urgent ? 'text-red-text' : 'text-ink'}`}>{Math.ceil(left)}</span>
    </div>
  );
}

/**
 * Today's question, against the clock: the three real NEW QB questions from
 * the app, asked its way (pick, then Check), timed like Beat the Clock (30
 * seconds, or the question's own time when longer), marked in red pen, with
 * the visitor's Elo moving exactly as the app's rules move it from Coal.
 */
export function TryQuestion() {
  const [phase, setPhase] = useState<Phase>('ready');
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [results, setResults] = useState<Result[]>([]);
  const [elo, setElo] = useState(0);
  const [peak, setPeak] = useState(0);
  const [run, setRun] = useState(0);
  const [delta, setDelta] = useState<number | null>(null);
  const [left, setLeft] = useState(0);
  const deadline = useRef(0);
  const nextButton = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);

  const q = SAMPLE_QUESTIONS[index]!;
  const total = clockSeconds(q.parSeconds);
  const shownElo = useCountTo(elo);
  const rank = rankForElo(shownElo);
  const next = nextRank(shownElo);

  const check = (choice: number | null) => {
    const correct = choice !== null && q.order[choice] === 0;
    const newRun = correct ? run + 1 : 0;
    const d = eloDelta(elo, q.difficulty, correct, newRun);
    const after = applyElo(elo, d, peak);
    setDelta(after - elo);
    setElo(after);
    setPeak(Math.max(peak, after));
    setRun(newRun);
    setResults((r) => [...r, correct ? 'right' : choice === null ? 'timeout' : 'wrong']);
    setPhase('checked');
  };

  // The clock: runs only while a question is open, and runs out into a check.
  useEffect(() => {
    if (phase !== 'asking') return;
    let raf = 0;
    const tick = () => {
      const remaining = Math.max(0, (deadline.current - performance.now()) / 1000);
      setLeft(remaining);
      if (remaining <= 0) check(picked);
      else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, picked]);

  useEffect(() => {
    if (phase === 'checked') nextButton.current?.focus({ preventScroll: true });
  }, [phase]);

  const start = (at: number) => {
    setIndex(at);
    setPicked(null);
    setDelta(null);
    deadline.current = performance.now() + clockSeconds(SAMPLE_QUESTIONS[at]!.parSeconds) * 1000;
    setLeft(clockSeconds(SAMPLE_QUESTIONS[at]!.parSeconds));
    setPhase('asking');
  };

  const restart = () => {
    setResults([]);
    setElo(0);
    setPeak(0);
    setRun(0);
    start(0);
    sheet.current?.scrollIntoView({ block: 'nearest', behavior: reducedMotion() ? 'auto' : 'smooth' });
  };

  const result = results[index];
  const rightCount = results.filter((r) => r === 'right').length;
  const longOptions = q.options.some((o) => o.length > 26);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-12">
      {/* The scoreboard: where the visitor's rank stands */}
      <div className="order-2 lg:order-1">
        <div className="rounded-[6px] border-[1.5px] border-ink bg-paper p-5 sm:p-6">
          <div className="flex items-center gap-4">
            <Gem rank={rank} className="size-16 shrink-0" />
            <div className="min-w-0">
              <p className="text-[28px] leading-tight font-black tracking-[-0.02em] text-ink">{rank.name}</p>
              <p className="text-[15px] font-bold text-muted">Your rank</p>
            </div>
            <div className="ml-auto text-right">
              <p className="num text-[34px] leading-none font-black text-ink">{shownElo}</p>
              <p className="text-[14px] font-bold text-muted">Elo</p>
            </div>
          </div>
          <div className="mt-5 h-3 overflow-hidden rounded-full bg-rule" aria-hidden="true">
            <div className="h-full rounded-full bg-ink transition-[width] duration-700 ease-(--ease-out-strong)" style={{ width: `${Math.round(rankProgress(shownElo) * 100)}%` }} />
          </div>
          <p className="num mt-2 text-[15px] font-bold text-ink-2">
            {next ? `${Math.max(0, next.min - shownElo)} Elo to ${next.name}` : 'The top of the ladder'}
          </p>
          <div className="mt-5 flex items-center justify-between border-t border-rule pt-4">
            <div className="flex gap-1.5" role="img" aria-label={`${rightCount} of ${SAMPLE_QUESTIONS.length} right`}>
              {SAMPLE_QUESTIONS.map((_, i) => (
                <span
                  key={i}
                  className={`h-2.5 w-9 rounded-full ${results[i] === 'right' ? 'bg-green' : results[i] ? 'bg-red' : i === index && phase !== 'ready' ? 'bg-ink/70' : 'bg-rule'}`}
                />
              ))}
            </div>
            <p className="flex items-center gap-1.5 text-[15px] font-extrabold text-ink" aria-live="polite">
              <Icon name="flame" size={18} className={run > 0 ? 'text-red' : 'text-muted'} />
              {run > 0 ? `${run} in a row` : 'No run yet'}
            </p>
          </div>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-muted">
          Elo moves as it does in the app: new students climb fast from Coal, a run of right answers is worth more, and a miss
          costs little low down. You can never fall more than one rank below your best.
        </p>
      </div>

      {/* The question, on a paper slip */}
      <div ref={sheet} className="sheet order-1 rounded-[6px] lg:order-2" aria-live="polite">
        <div className="flex items-center justify-between gap-4 border-b-2 border-ink px-5 py-3 sm:px-7">
          <div className="min-w-0">
            <p className="truncate text-[14px] font-extrabold text-red-text">{q.topic}</p>
            <p className="truncate text-[14px] font-bold text-muted">{q.paper}</p>
          </div>
          {phase === 'asking' ? <ClockRing left={left} total={total} /> : <span className="num text-[15px] font-extrabold text-ink">{Math.min(index + 1, SAMPLE_QUESTIONS.length)} of {SAMPLE_QUESTIONS.length}</span>}
        </div>

        {phase === 'ready' ? (
          <div className="px-5 py-8 sm:px-7 sm:py-10">
            <p className="text-[24px] leading-snug font-black tracking-[-0.015em] text-ink sm:text-[28px]">Three questions. Beat the clock.</p>
            <p className="mt-3 max-w-[48ch] text-[17px] leading-relaxed text-ink-2">
              Pick an answer, then Check. Each question has its own time, as in the app&rsquo;s Beat the Clock: 30 seconds, or
              longer for questions that take more working.
            </p>
            <button type="button" className="btn-red mt-7 h-14 px-7 text-[17px]" onClick={() => start(0)}>
              <Icon name="stopwatch" size={20} />
              Start the clock
            </button>
          </div>
        ) : phase === 'done' ? (
          <div className="px-5 py-8 sm:px-7 sm:py-10">
            <p className="num text-[30px] leading-tight font-black tracking-[-0.02em] text-ink">
              {rightCount} of {SAMPLE_QUESTIONS.length} right.
            </p>
            <p className="mt-2 text-[17px] leading-relaxed text-ink-2">
              You climbed to <strong className="font-extrabold text-ink">{rankForElo(elo).name}</strong> with {elo} Elo. The app has
              many more for every paper of your level, a rank of your own, and a plan to your exam.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link href="/download/" className="btn-red h-14 px-7 text-[17px]">
                Get the app
              </Link>
              <button type="button" className="btn-paper h-14 px-6 text-[16px]" onClick={restart}>
                <Icon name="refresh" size={18} />
                Try again
              </button>
            </div>
          </div>
        ) : (
          <div className="px-5 pt-6 pb-7 sm:px-7">
            <p className="text-[20px] leading-snug font-extrabold text-ink sm:text-[22px]">{q.stem}</p>
            <div className={`mt-5 grid gap-3 ${longOptions ? '' : 'sm:grid-cols-2'}`} role="group" aria-label="Answers">
              {q.order.map((optionIndex, shown) => {
                const isRight = optionIndex === 0;
                const isPicked = picked === shown;
                const checked = phase === 'checked';
                const state = !checked ? (isPicked ? 'picked' : 'idle') : isRight ? 'right' : isPicked ? 'wrong' : 'other';
                return (
                  <button
                    key={optionIndex}
                    type="button"
                    aria-pressed={isPicked}
                    disabled={checked}
                    onClick={() => setPicked(shown)}
                    className={`relative flex min-h-14 items-center gap-3 rounded-[8px] border-[1.5px] py-3 pr-14 pl-3 text-left text-[16.5px] font-semibold transition-[background-color,border-color,transform,box-shadow] duration-150 ease-(--ease-out-strong) ${
                      state === 'idle'
                        ? 'border-ink bg-paper text-ink shadow-(--press-paper) hover:bg-paper-2 active:translate-y-[2px] active:shadow-(--press-paper-down)'
                        : state === 'picked'
                          ? 'border-blue bg-blue-soft text-ink shadow-[0_2px_8px_-2px_rgb(28_78_156/0.4)]'
                          : state === 'right'
                            ? 'answer-pop border-green bg-green-soft text-ink'
                            : state === 'wrong'
                              ? 'answer-shake border-red bg-red-soft text-ink'
                              : 'border-rule bg-paper text-muted'
                    }`}>
                    <span className={`relative grid size-8 shrink-0 place-items-center rounded-full border-[1.5px] text-[14px] font-black ${state === 'picked' ? 'border-blue bg-blue text-white' : 'border-current'}`}>
                      {LETTERS[shown]}
                      {checked && isRight && result !== 'right' ? <PenMark kind="ring" /> : null}
                    </span>
                    <span>{q.options[optionIndex]}</span>
                    {checked && state === 'right' && result === 'right' ? <PenMark kind="tick" /> : null}
                    {checked && state === 'wrong' ? <PenMark kind="cross" /> : null}
                  </button>
                );
              })}
            </div>

            {phase === 'asking' ? (
              <div className="mt-6 flex items-center justify-between gap-4">
                <p className="text-[15px] font-bold text-muted">{picked === null ? 'Pick an answer.' : 'Happy with it? Check.'}</p>
                <button type="button" className="btn-red h-13 min-h-[52px] px-7 text-[17px]" disabled={picked === null} onClick={() => check(picked)}>
                  Check
                </button>
              </div>
            ) : (
              <div className="rise-in mt-6 rounded-[6px] bg-paper-2 p-5">
                <p className={`flex flex-wrap items-baseline gap-x-3 text-[20px] font-black ${result === 'right' ? 'text-green' : 'text-red-text'}`}>
                  {result === 'right' ? 'Nice!' : result === 'timeout' ? 'Out of time.' : 'Not quite.'}
                  {delta !== null ? (
                    <span className="num text-[16px] font-extrabold text-ink">
                      {delta > 0 ? `+${delta}` : delta} Elo
                    </span>
                  ) : null}
                </p>
                {result === 'wrong' && picked !== null ? (
                  <p className="mt-3 text-[16px] leading-relaxed text-ink-2">
                    <strong className="font-extrabold text-ink">Your answer: </strong>
                    {q.notes[q.order[picked]!]}
                  </p>
                ) : null}
                <p className="mt-3 text-[16px] leading-relaxed text-ink-2">
                  <strong className="font-extrabold text-ink">Why: </strong>
                  {q.explanation}
                </p>
                {q.working ? (
                  <p className="num mt-3 rounded-[4px] border border-rule bg-paper px-3 py-2 text-[15px] leading-relaxed whitespace-pre-line text-ink">{q.working}</p>
                ) : null}
                {q.keyPoint ? (
                  <p className="mt-3 border-l-2 border-red pl-3 text-[15.5px] leading-relaxed font-semibold text-ink">{q.keyPoint}</p>
                ) : null}
                <div className="mt-5 flex justify-end">
                  <button
                    ref={nextButton}
                    type="button"
                    className="btn-paper h-12 px-6 text-[16px]"
                    onClick={() => (index + 1 < SAMPLE_QUESTIONS.length ? start(index + 1) : setPhase('done'))}>
                    {index + 1 < SAMPLE_QUESTIONS.length ? 'Next question' : 'See how you did'}
                    <Icon name="chevron-right" size={18} strokeWidth={2.6} />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
