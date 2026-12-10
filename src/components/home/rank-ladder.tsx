'use client';

import { useId, useState } from 'react';
import { Gem } from '@/components/gem';
import { RANKS } from '@/data/ranks';
import { nextRank, rankForElo, rankIndexForElo, rankProgress } from '@/lib/elo';

/** The app's mastery rules (~/sandipani/src/lib/mastery.ts). */
const MASTERY = { window: 40, accuracy: 70, speed: 30, mastered: 85 } as const;
const BANDS = [
  { min: 85, label: 'Mastered' },
  { min: 70, label: 'Exam ready' },
  { min: 50, label: 'Getting there' },
  { min: 25, label: 'Shaky' },
  { min: 0, label: 'Just started' },
] as const;

function Tick() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0 overflow-visible" aria-hidden="true">
      <path className="pen-stroke pen-draw" style={{ ['--len' as string]: 40, ['--pen-ms' as string]: '300ms' }} strokeWidth="3" d="M4 13l5 5L20 5" />
    </svg>
  );
}

/** Mastery out of 100: accuracy and speed on a topic's last 40 answers, as a ring split in two. */
function MasteryRing({ accuracy, speed }: { accuracy: number; speed: number }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const total = accuracy + speed;
  const band = BANDS.find((b) => total >= b.min)!;
  return (
    <div className="flex flex-wrap items-center gap-6">
      <div className="relative size-[148px] shrink-0">
        <svg viewBox="0 0 128 128" className="size-full -rotate-90" aria-hidden="true">
          <circle cx="64" cy="64" r={r} fill="none" stroke="var(--rule)" strokeWidth="12" />
          <circle cx="64" cy="64" r={r} fill="none" stroke="var(--ink)" strokeWidth="12" strokeDasharray={`${(accuracy / 100) * c} ${c}`} />
          <circle cx="64" cy="64" r={r} fill="none" stroke="var(--gold)" strokeWidth="12" strokeDasharray={`${(speed / 100) * c} ${c}`} strokeDashoffset={-(accuracy / 100) * c} />
          <line x1="64" y1="2" x2="64" y2="20" stroke="var(--red)" strokeWidth="3" transform={`rotate(${(MASTERY.mastered / 100) * 360} 64 64)`} />
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="num text-[38px] leading-none font-black text-ink">{total}</p>
            <p className="text-[12.5px] font-extrabold text-muted">of 100</p>
          </div>
        </div>
      </div>
      <div className="min-w-[200px] flex-1">
        <p className="text-[20px] font-black text-ink">{band.label}</p>
        <ul className="mt-2 grid gap-1.5 text-[15.5px] text-ink-2">
          <li className="flex items-center gap-2">
            <span className="size-3 rounded-full bg-ink" aria-hidden="true" />
            <span className="num">
              <strong className="font-extrabold text-ink">{accuracy}</strong> of {MASTERY.accuracy} for accuracy
            </span>
          </li>
          <li className="flex items-center gap-2">
            <span className="size-3 rounded-full bg-gold" aria-hidden="true" />
            <span className="num">
              <strong className="font-extrabold text-ink">{speed}</strong> of {MASTERY.speed} for speed
            </span>
          </li>
          <li className="flex items-center gap-2">
            <span className="h-3 w-1 rounded-full bg-red" aria-hidden="true" />
            <span>{MASTERY.mastered} means mastered</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

/**
 * The 18 ranks of the app's Elo ladder, printed like a patro's list of the
 * year's festivals. Move the slider to any Elo and the list marks the ranks
 * behind you in red pen and rings the one you're on.
 */
export function RankLadder() {
  const [elo, setElo] = useState(452);
  const [right, setRight] = useState(36);
  const sliderId = useId();
  const rank = rankForElo(elo);
  const index = rankIndexForElo(elo);
  const next = nextRank(elo);
  /** A steady pace, as an example: speed points come from how long each answer took. */
  const speed = 23;
  const accuracy = Math.round((right / MASTERY.window) * MASTERY.accuracy);

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
      <div className="grid content-start gap-8">
        <div className="sheet rounded-[6px] p-6 sm:p-8">
          <div className="flex items-center gap-5">
            <Gem rank={rank} top={index === RANKS.length - 1} className="size-24 shrink-0" />
            <div>
              <p className="text-[38px] leading-none font-black tracking-[-0.03em] text-ink">{rank.name}</p>
              <p className="mt-1.5 text-[15px] font-bold text-muted">Rank {index + 1} of 18</p>
              <p className="num mt-2 text-[16px] font-bold text-ink-2">{next ? `${next.min - elo} Elo to ${next.name}` : 'The top of the ladder'}</p>
            </div>
          </div>
          <label htmlFor={sliderId} className="mt-7 flex items-baseline justify-between text-[15px] font-extrabold text-ink">
            Your Elo
            <span className="num text-[24px] font-black">{elo}</span>
          </label>
          <input
            id={sliderId}
            type="range"
            min={0}
            max={2900}
            step={10}
            value={elo}
            onChange={(e) => setElo(Number(e.target.value))}
            className="mt-2 h-10 w-full cursor-pointer accent-red"
            aria-valuetext={`${elo} Elo, ${rank.name}`}
          />
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-rule" aria-hidden="true">
            <div className="h-full rounded-full bg-ink" style={{ width: `${Math.round(rankProgress(elo) * 100)}%` }} />
          </div>
          <p className="mt-5 text-[15.5px] leading-relaxed text-ink-2">
            Every answer moves your Elo and your topic&rsquo;s own. New students climb fast; near the top a miss costs more. You can
            never fall more than one rank below your best.
          </p>
        </div>

        <div className="rounded-[6px] border-[1.5px] border-ink bg-paper p-6 sm:p-8">
          <p className="text-[24px] leading-tight font-black tracking-[-0.02em] text-ink">Mastery, out of 100</p>
          <p className="mt-2 text-[15.5px] leading-relaxed text-ink-2">
            Each topic scores your last {MASTERY.window} answers there: up to {MASTERY.accuracy} points for accuracy and{' '}
            {MASTERY.speed} for speed.
          </p>
          <div className="mt-6">
            <MasteryRing accuracy={accuracy} speed={speed} />
          </div>
          <label className="mt-6 block text-[15px] font-extrabold text-ink">
            Right answers in the last {MASTERY.window}: <span className="num">{right}</span>
            <input type="range" min={0} max={MASTERY.window} step={1} value={right} onChange={(e) => setRight(Number(e.target.value))} className="mt-2 h-10 w-full cursor-pointer accent-red" />
          </label>
          <p className="mt-1 text-[14px] text-muted">Speed is shown at a steady pace (23 of 30); in the app it comes from how long each answer took.</p>
        </div>
      </div>

      <ol className="sr-wave grid grid-cols-2 self-start rounded-[6px] bg-paper shadow-(--shadow-sheet)">
        {RANKS.map((r, i) => {
          const passed = i < index;
          const here = i === index;
          return (
            <li
              key={r.id}
              style={{ ['--i' as string]: i }}
              className={`relative flex min-h-[54px] items-center gap-2 border-b border-rule px-2.5 py-2 sm:min-h-[62px] sm:gap-3 sm:px-5 sm:py-2.5 ${i % 2 === 0 ? 'border-r' : ''} ${here ? 'bg-blue-soft' : ''}`}>
              <Gem rank={r} top={i === RANKS.length - 1} className={`size-7 shrink-0 sm:size-9 ${passed || here ? '' : 'opacity-45 grayscale-[0.4]'}`} />
              <span className={`min-w-0 flex-1 truncate text-[14.5px] font-extrabold sm:text-[17px] ${here ? 'text-blue' : passed ? 'text-ink' : 'text-muted'}`}>{r.name}</span>
              <span className={`text-[12px] font-bold sm:text-[14px] ${here ? 'text-blue' : 'text-muted'}`}>{r.min.toLocaleString('en-IN')}</span>
              {passed ? <Tick key={`t${r.id}-${index}`} /> : <span className="hidden size-5 shrink-0 sm:block" aria-hidden="true" />}
              {here ? <span className="pointer-events-none absolute inset-[3px] rounded-[5px] border-2 border-blue" aria-hidden="true" /> : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
