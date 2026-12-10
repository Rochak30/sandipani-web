'use client';

import { useEffect, useRef, useState } from 'react';
import { AppVideo } from '@/components/app-video';
import { Icon, type IconName } from '@/components/icon';
import { Phone, Screen } from '@/components/phone';

type Mode = {
  id: string;
  name: string;
  icon: IconName;
  facts: string;
  line: string;
  /** A recording for the big phone, or a still; `still` is also the small phone's screen on narrow screens. */
  media: { video: string; still: string } | { still: string };
  alt: string;
};

/** The app's ways to practice, as the app runs them (see ~/sandipani/CLAUDE.md). */
const MODES: Mode[] = [
  {
    id: 'zen',
    name: 'Zen',
    icon: 'leaf',
    facts: 'No timer',
    line: 'Take your time. Pick, then Check, and every answer is explained the moment you check it: why it’s right, why yours wasn’t, and the rule to remember.',
    media: { video: 'answer-right', still: 'question-right' },
    alt: 'A Zen question in the app, answered right, with its Why panel',
  },
  {
    id: 'clock',
    name: 'Beat the Clock',
    icon: 'stopwatch',
    facts: '12 questions · 30 seconds each',
    line: 'Builds the speed the exam hall asks for. Questions with working get their own longer time, and five right in a row is a run worth more Elo.',
    media: { still: 'beat-the-clock' },
    alt: 'A Beat the Clock question in the app with its countdown',
  },
  {
    id: 'mistakes',
    name: 'Mistake review',
    icon: 'book',
    facts: 'Up to 10 of your mistakes',
    line: 'Every question you miss goes into your Mistake Book. Get it right and it leaves; three days later it comes back once to check it stuck.',
    media: { still: 'mistakes' },
    alt: 'The Mistake Book in the app, mistakes grouped by topic with a Fix button each',
  },
  {
    id: 'heavyweight',
    name: 'Heavyweight',
    icon: 'bolt',
    facts: '2-mark questions · higher stakes',
    line: 'Multi-step questions with a clock on each. Win and you take more Elo and credits; lose and you give more back.',
    media: { still: 'heavyweight' },
    alt: 'A Heavyweight question in the app',
  },
  {
    id: 'exam',
    name: 'Exam',
    icon: 'target',
    facts: 'A whole subject · one clock',
    line: 'Sit a subject as a paper: one clock for all of it, flag questions to come back to, and the marking only when you submit.',
    media: { still: 'exam' },
    alt: 'Exam mode in the app: a 40-question paper with its clock',
  },
  {
    id: 'cards',
    name: 'Flash Cards',
    icon: 'layers',
    facts: 'Decks of 10',
    line: 'Tap to turn a card, then swipe: right if you knew it, left if not. Not-yet cards come back first; know one three times running and it’s learned.',
    media: { video: 'flashcards', still: 'flashcard-back' },
    alt: 'Flash cards in the app being turned and sorted',
  },
];

function Media({ mode, eager = false }: { mode: Mode; eager?: boolean }) {
  return 'video' in mode.media ? (
    <AppVideo name={mode.media.video} label={mode.alt} className="block h-full w-full object-cover object-top" />
  ) : (
    <Screen name={mode.media.still} alt={mode.alt} eager={eager} />
  );
}

/** The pen's underline under the mode that's showing. */
function PenUnderline() {
  return (
    <svg viewBox="0 0 200 14" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-2 left-0 h-3 w-full overflow-visible" aria-hidden="true">
      <path className="pen-stroke pen-draw" style={{ ['--len' as string]: 700, ['--pen-ms' as string]: '600ms' }} strokeWidth="3.4" vectorEffect="non-scaling-stroke" d="M2 9C40 4 120 3 198 7" />
    </svg>
  );
}

/**
 * The ways to practice, each shown in the app itself. On wide screens the phone
 * stays beside the list and changes to the mode being read; on phones each mode
 * carries its own screen.
 */
export function Modes() {
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    rows.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <div className="modes-timeline grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.62fr)] lg:gap-16 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,0.7fr)]">
      <ol className="grid xl:grid-cols-2 xl:gap-x-14">
        {MODES.map((mode, i) => (
          <li
            key={mode.id}
            ref={(el) => {
              rows.current[i] = el;
            }}
            data-index={i}
            className={`grid grid-cols-[minmax(0,1fr)_112px] gap-5 border-t-2 py-8 transition-colors duration-300 sm:grid-cols-[minmax(0,1fr)_150px] lg:block lg:min-h-[30vh] lg:py-10 ${
              active === i ? 'border-ink' : 'border-rule'
            }`}>
            <div>

              <h3 className={`relative mt-3 inline-block text-[34px] leading-none font-black tracking-[-0.03em] sm:text-[44px] text-ink`}>
                {mode.name}
                {active === i ? <PenUnderline key={`u${i}`} /> : null}
              </h3>
              <p className={`mt-4 flex items-center gap-2 text-[15px] font-extrabold text-red-text`}>
                <Icon name={mode.icon} size={18} />
                {mode.facts}
              </p>
              <p className="mt-3 max-w-[46ch] text-[17px] leading-[1.6] text-ink-2">{mode.line}</p>
            </div>
            <div className="lg:hidden">
              <Phone>
                <Screen name={mode.media.still} alt={mode.alt} />
              </Phone>
            </div>
          </li>
        ))}
      </ol>
      <div className="hidden lg:block">
        <div className="sticky top-[10vh]">
          <div className="sr-turn relative mx-auto w-[min(100%,340px)]">
            <span className="absolute -inset-8 -z-10 rounded-[40%] bg-[radial-gradient(closest-side,rgb(217_164_65/0.35),transparent)]" aria-hidden="true" />
            <Phone>
              {MODES.map((mode, i) => (
                <div
                  key={mode.id}
                  className={`absolute inset-0 transition-[opacity,clip-path] duration-500 ease-(--ease-out-strong) ${active === i ? 'opacity-100 [clip-path:inset(0_0_0_0)]' : 'opacity-0 [clip-path:inset(0_0_100%_0)]'}`}
                  aria-hidden={active !== i}>
                  <Media mode={mode} eager={i === 0} />
                </div>
              ))}
            </Phone>
            <p className="mt-5 text-center text-[14px] font-bold text-muted">The app, captured from a real practice session</p>
          </div>
        </div>
      </div>
    </div>
  );
}
