'use client';

import { useRef, useState, useSyncExternalStore } from 'react';
import { Icon } from '@/components/icon';
import { burstConfetti } from '@/lib/confetti';
import { reducedMotion } from '@/lib/motion';
import { isoOf, shortDate } from '@/lib/sprint';

/** CA Foundation topics that have questions in the app today (NEW QB), with their paper. */
const TOPICS: readonly [topic: string, paper: string][] = [
  ['The Concept of Assurance', 'Paper 2'],
  ['The Regulatory Environment', 'Paper 2'],
  ['Assurance Engagements', 'Paper 2'],
  ['Professional Ethics', 'Paper 2'],
  ['Integrity, Objectivity and Independence', 'Paper 2'],
  ['Confidentiality', 'Paper 2'],
  ['Management Information Systems', 'Paper 2'],
  ['Types of Information Systems', 'Paper 2'],
  ['Financial Technology', 'Paper 2'],
  ['Data Security', 'Paper 2'],
  ['Legislative Process and Legal Framework', 'Paper 4'],
  ['Nepal Chartered Accountants Act, 2053', 'Paper 4'],
  ['Contracts under the National Civil Code', 'Paper 4'],
  ['Industrial Laws in Nepal', 'Paper 4'],
  ['Negotiable Instruments Act, 2034', 'Paper 4'],
  ['Labour Act, 2074', 'Paper 4'],
  ['Sources and Types of Tax Law', 'Paper 4'],
  ['Tax Law Making and Tax Planning', 'Paper 4'],
  ['Taxpayer Identification and Tax Administration', 'Paper 4'],
  ['Basis of Taxation and Exemptions', 'Paper 4'],
  ['Tax Periods and Return Filing', 'Paper 4'],
  ['Tax Audit Services', 'Paper 4'],
];
/** The modes the app's daily box deals (never Mistake review, which would change mid-day). */
const MODES = ['Zen', 'Beat the Clock', 'Heavyweight'] as const;

/** The app's real daily quests (~/sandipani/src/data/quests.ts), with their credits. */
const QUESTS = [
  { name: 'Sharp shooter', what: 'Finish a session at 80% accuracy or better', credits: 50 },
  { name: 'Clear-headed', what: 'Finish a Zen session', credits: 40 },
  { name: 'On a roll', what: 'Get 5 in a row correct in Beat the Clock', credits: 60 },
] as const;

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

const subscribe = () => () => {};
const BUILD_DAY = isoOf(new Date());

function GiftBox({ opening, opened }: { opening: boolean; opened: boolean }) {
  return (
    <svg viewBox="0 0 220 210" className={`h-full w-full overflow-visible ${opening ? 'box-shake' : opened ? '' : 'box-idle'}`} aria-hidden="true">
      <ellipse className="box-shadow" cx="110" cy="198" rx="78" ry="9" fill="rgb(58 36 0 / 0.16)" />
      <g>
        <rect x="38" y="92" width="144" height="102" rx="8" fill="#e03131" />
        <rect x="38" y="92" width="144" height="16" fill="#b82525" />
        <rect x="100" y="92" width="20" height="102" fill="#d9a441" />
        <rect x="100" y="92" width="20" height="102" fill="url(#foilShade)" />
      </g>
      <g className={opened ? 'lid-open' : ''} style={{ transformOrigin: '180px 70px', transformBox: 'view-box' }}>
        <rect x="28" y="66" width="164" height="32" rx="7" fill="#c92a2a" />
        <rect x="100" y="66" width="20" height="32" fill="#d9a441" />
        <path d="M110 66c-20-26-52-28-54-12-2 14 30 14 54 12z" fill="#f0d283" stroke="#b9822a" strokeWidth="3" />
        <path d="M110 66c20-26 52-28 54-12 2 14-30 14-54 12z" fill="#f0d283" stroke="#b9822a" strokeWidth="3" />
        <circle cx="110" cy="64" r="9" fill="#d9a441" stroke="#b9822a" strokeWidth="3" />
      </g>
      <defs>
        <linearGradient id="foilShade" x1="0" x2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#3a2400" stopOpacity="0.2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Today's box, as on the app's Home: one random topic in one mode, fixed for the
 * day and new at midnight. It floats and wiggles; opening it shakes it, bursts
 * paper confetti and springs the pick in. Beside it, the app's daily quests.
 */
export function DailyBox() {
  const today = useSyncExternalStore(subscribe, () => isoOf(new Date()), () => BUILD_DAY);
  const [state, setState] = useState<'closed' | 'opening' | 'open'>('closed');
  const stage = useRef<HTMLDivElement>(null);
  const h = hash(today);
  const [topic, paper] = TOPICS[h % TOPICS.length]!;
  const mode = MODES[(h >>> 8) % MODES.length]!;

  const open = () => {
    if (state !== 'closed') return;
    if (reducedMotion()) {
      setState('open');
      return;
    }
    setState('opening');
    window.setTimeout(() => {
      setState('open');
      if (stage.current) burstConfetti(stage.current);
    }, 560);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
      <div ref={stage} className="sheet relative overflow-hidden rounded-[6px] px-6 pt-7 pb-8 sm:px-9">
        <div className="grid items-center gap-6 sm:grid-cols-[200px_minmax(0,1fr)]">
          <div className="relative mx-auto size-[180px] sm:size-[200px]">
            <GiftBox opening={state === 'opening'} opened={state === 'open'} />
            {state === 'closed'
              ? [
                  ['8%', '22%', '0s', 14],
                  ['84%', '14%', '0.9s', 11],
                  ['90%', '58%', '1.7s', 9],
                  ['4%', '62%', '1.2s', 10],
                ].map(([left, top, d, size]) => (
                  <svg
                    key={`${left}${top}`}
                    viewBox="0 0 20 20"
                    className="sparkle pointer-events-none absolute opacity-0"
                    style={{ left: left as string, top: top as string, width: size as number, height: size as number, ['--d' as string]: d }}
                    aria-hidden="true">
                    <path d="M10 0c.8 5.6 3.6 8.6 10 10-6.4 1.4-9.2 4.4-10 10-.8-5.6-3.6-8.6-10-10 6.4-1.4 9.2-4.4 10-10z" fill="#d9a441" />
                  </svg>
                ))
              : null}
          </div>
          {state === 'open' ? (
            <div className="pick-in">
              <p className="text-[28px] leading-[1.1] font-black tracking-[-0.02em] text-ink sm:text-[32px]">{topic}</p>
              <p className="mt-2 text-[15px] font-extrabold text-blue">
                {mode} <span className="font-bold text-muted">· {paper} · CA Foundation</span>
              </p>
              <p className="mt-4 text-[16px] leading-relaxed text-ink-2">In the app, this is your surprise session for today. Open it, play it, and it&rsquo;s ticked off.</p>
              <button type="button" className="mt-5 text-[15px] font-extrabold text-ink underline decoration-2 underline-offset-4 hover:text-blue" onClick={() => setState('closed')}>
                Close the box again
              </button>
            </div>
          ) : (
            <div>
              <p className="text-[26px] leading-[1.15] font-black tracking-[-0.02em] text-ink sm:text-[30px]">A surprise session is waiting.</p>
              <p className="mt-2 flex items-center gap-2 text-[15px] font-extrabold text-red-text">
                <Icon name="star" size={16} />
                Today&rsquo;s pick, {shortDate(today)}
              </p>
              <p className="mt-3 text-[16.5px] leading-relaxed text-ink-2">One random topic in one mode, the same all day, a new one at midnight.</p>
              <button type="button" className="btn-red mt-6 h-14 px-7 text-[17px]" onClick={open} disabled={state === 'opening'}>
                <Icon name="star" size={18} />
                Open today&rsquo;s box
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="rounded-[6px] border-[1.5px] border-ink bg-paper p-6 sm:p-7">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-[22px] font-black tracking-[-0.015em] text-ink">Daily quests</p>
          <p className="text-[14.5px] font-bold text-muted">New every day</p>
        </div>
        <ul className="mt-4 divide-y divide-rule">
          {QUESTS.map((q) => (
            <li key={q.name} className="flex items-center gap-4 py-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-paper-2 ring-1 ring-rule">
                <Icon name="target" size={20} className="text-ink" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[16.5px] leading-snug font-extrabold text-ink">{q.what}</p>
                <p className="text-[14px] font-bold text-muted">{q.name}</p>
              </div>
              <span className="num flex shrink-0 items-center gap-1.5 rounded-full bg-gold-hi/50 px-3 py-1 text-[14.5px] font-extrabold text-gold-ink ring-1 ring-gold/60">
                <Icon name="coin" size={16} />+{q.credits}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex items-center gap-3 border-t-2 border-ink pt-4">
          <Icon name="flame" size={22} className="text-red" />
          <p className="text-[16px] leading-snug text-ink-2">
            <strong className="font-extrabold text-ink">Keep your streak.</strong> Any session counts for the day.
          </p>
        </div>
      </div>
    </div>
  );
}
