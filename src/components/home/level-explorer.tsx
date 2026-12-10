'use client';

import { useId, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Icon } from '@/components/icon';
import { LEVELS } from '@/data/levels';
import { richMotion } from '@/lib/motion';

/** Three bars, as the app draws a level's stage in the course. */
export function StageBars({ stage, className = '' }: { stage: 1 | 2 | 3; className?: string }) {
  return (
    <span className={`inline-flex items-end gap-[3px] ${className}`} aria-hidden="true">
      {[1, 2, 3].map((n) => (
        <span key={n} className={`w-[5px] rounded-[2px] ${n <= stage ? 'bg-current' : 'bg-current opacity-25'}`} style={{ height: 6 + n * 4 }} />
      ))}
    </span>
  );
}

/**
 * Every ICAN level the app covers, paper by paper: tabs like a patro's month
 * tabs, CA levels then CAP levels, and a search that finds a paper on any level.
 */
export function LevelExplorer({ initial = 'foundation' }: { initial?: string }) {
  const [active, setActive] = useState(initial);
  const [query, setQuery] = useState('');
  const searchId = useId();
  const level = LEVELS.find((l) => l.id === active) ?? LEVELS[0]!;

  // A search finds papers on every level (the React Compiler memoizes this).
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = words.length
    ? LEVELS.flatMap((l) =>
        l.papers
          .filter((p) => words.every((w) => `${p.name} ${l.name} paper ${p.number} p${p.number}`.toLowerCase().includes(w)))
          .map((p) => ({ level: l, paper: p }))
      )
    : null;

  // Switching level slides just the level's section, like a phone's paged view:
  // the tabs and search stay still, the old level slides out as the new one
  // slides in beside it, moving left going forward through the levels and right
  // going back. The new level is the live panel from the tap, so it's what the
  // tabs and screen readers see; the old one is only a picture leaving.
  const [turn, setTurn] = useState<Turn | null>(null);
  const turns = useRef(0);
  const stack = useRef<HTMLDivElement>(null);
  const turnTo = (id: string) => {
    const from = LEVELS.findIndex((l) => l.id === active);
    const to = LEVELS.findIndex((l) => l.id === id);
    const animate = !matches && id !== active && richMotion();
    setActive(id);
    setQuery('');
    setTurn(animate ? { from: level, dir: to > from ? 'next' : 'back', key: ++turns.current } : null);
  };

  // The old level has slid away: drop it, then ease the section to the new
  // level's height (while sliding, it was as tall as the taller of the two).
  const leafGone = (key: number) => {
    const box = stack.current;
    if (!box || turn?.key !== key) return;
    const before = box.offsetHeight;
    flushSync(() => setTurn(null));
    box.style.height = 'auto';
    const after = box.offsetHeight;
    if (Math.abs(after - before) < 2) {
      box.style.height = '';
      return;
    }
    box.style.height = `${before}px`;
    void box.offsetHeight;
    box.style.transition = 'height 280ms cubic-bezier(0.23, 1, 0.32, 1)';
    box.style.height = `${after}px`;
    const settle = () => {
      box.style.height = '';
      box.style.transition = '';
    };
    box.addEventListener('transitionend', settle, { once: true });
    setTimeout(settle, 450);
  };


  return (
    <div className="sheet rounded-[6px]">
      <div className="flex flex-col gap-4 border-b-2 border-ink px-4 pt-5 pb-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div role="tablist" aria-label="ICAN levels" className="flex flex-wrap gap-2 xl:flex-nowrap">
          {LEVELS.map((l) => (
            <button
              key={l.id}
              type="button"
              role="tab"
              aria-selected={!matches && l.id === active}
              className="chip xl:px-3 xl:text-[14px]"
              onClick={() => turnTo(l.id)}>
              <StageBars stage={l.stage} />
              {l.name}
            </button>
          ))}
        </div>
        <label htmlFor={searchId} className="relative block shrink-0 sm:w-64">
          <span className="sr-only">Find your paper</span>
          <Icon name="target" size={18} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted" />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find your paper, e.g. tax"
            className="h-12 w-full rounded-[8px] border-[1.5px] border-ink bg-paper pr-3 pl-10 text-[16px] font-semibold text-ink placeholder:text-muted focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
          />
        </label>
      </div>

      {matches ? (
        <div className="px-4 py-6 sm:px-8 sm:py-8" aria-live="polite">
          <p className="text-[16px] font-extrabold text-ink">
            {matches.length ? `${matches.length} ${matches.length === 1 ? 'paper' : 'papers'} found` : 'No paper by that name. Try another word.'}
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {matches.map(({ level: l, paper }) => (
              <li key={`${l.id}-${paper.number}`}>
                <button
                  type="button"
                  className="flex w-full items-center gap-4 rounded-[8px] border-[1.5px] border-rule-2 bg-paper px-4 py-3 text-left hover:border-ink"
                  onClick={() => turnTo(l.id)}>
                  <span className="num text-[26px] font-black text-red-text">P{paper.number}</span>
                  <span>
                    <span className="block text-[16.5px] leading-snug font-extrabold text-ink">{paper.name}</span>
                    <span className="block text-[14px] font-bold text-muted">{l.name}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div ref={stack} className="page-stack">
          <div
            key={turn ? `in-${turn.key}` : 'still'}
            role="tabpanel"
            aria-label={level.name}
            className={turn ? `page-in page-in--${turn.dir}` : undefined}>
            <LevelPage level={level} />
          </div>
          {turn ? (
            <div
              key={`out-${turn.key}`}
              className={`page-out page-out--${turn.dir}`}
              aria-hidden="true"
              inert
              onAnimationEnd={(e) => {
                if (e.target === e.currentTarget) leafGone(turn.key);
              }}>
              <LevelPage level={turn.from} />
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

type Level = (typeof LEVELS)[number];
type Turn = { from: Level; dir: 'next' | 'back'; key: number };

/** One level's page: its name and stage, what it is, and its papers. */
function LevelPage({ level }: { level: Level }) {
  return (
    <div className="grid gap-8 px-4 py-6 sm:px-8 sm:py-9 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
      <div>
        <p className="text-[40px] leading-[0.98] font-black tracking-[-0.03em] text-ink sm:text-[48px]">{level.name}</p>
        <p className="mt-3 flex items-center gap-3 text-[15px] font-extrabold text-red-text">
          <StageBars stage={level.stage} className="text-red" />
          {level.group === 'CA' ? 'CA course' : 'CAP course'}, stage {level.stage} of 3
        </p>
        <p className="mt-4 max-w-[40ch] text-[17px] leading-relaxed text-ink-2">{level.description}</p>
        <p className="mt-5 text-[15px] font-bold text-muted">
          {level.papers.length} papers · practice a single topic, a whole paper, or sit it as an exam
        </p>
      </div>
      <ol className="grid self-start border-t border-rule sm:grid-cols-2">
        {level.papers.map((paper) => (
          <li key={paper.number} className="flex min-h-[76px] items-center gap-4 border-b border-rule py-3 sm:odd:border-r sm:odd:pr-5 sm:even:pl-5">
            <span className="num w-12 shrink-0 text-[30px] leading-none font-black text-red-text">P{paper.number}</span>
            <span className="text-[17px] leading-snug font-extrabold text-ink">{paper.name}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
