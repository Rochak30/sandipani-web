import type { Metadata } from 'next';
import Link from 'next/link';
import { StageBars } from '@/components/home/level-explorer';
import { Icon } from '@/components/icon';
import { PhoneShot, SCREENS, type Screen } from '@/components/phone-shot';
import { PageShell } from '@/components/site-chrome';
import { LEVELS } from '@/data/levels';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'How it works',
  description:
    'A student’s journey through Sandipani: signing up, today’s box, practicing a topic, every answer explained, the Mistake Book, ranks and Mastery Sprints planned to the exam.',
  alternates: { canonical: '/how-it-works/' },
};

type Visual = { kind: 'levels' } | { kind: 'screens'; screens: Screen[] };
type Step = { title: string; body: React.ReactNode; visual: Visual };

const STEPS: Step[] = [
  {
    title: 'Sign up and pick your level',
    body: (
      <>
        <p>
          Sign up with Google or your email, then answer a two-minute survey: your level, when your exam is, which papers feel
          hardest and how long you can study a day. Sandipani uses your answers to set your daily goal and to put your hardest
          subjects first.
        </p>
        <p>
          Your {site.plans.trialHours / 24}-day free trial starts straight away, on every level, and no payment details are
          asked.
        </p>
      </>
    ),
    visual: { kind: 'levels' },
  },
  {
    title: 'Open the app to your day',
    body: (
      <p>
        Home shows what matters today: a surprise session in today’s box, how close you are to your daily goal (with bonus
        credits at 1.5 and 2 times it), your rank and your streak.
      </p>
    ),
    visual: { kind: 'screens', screens: [SCREENS.home] },
  },
  {
    title: 'Practice a topic, your way',
    body: (
      <p>
        Choose a subject, then a topic or the whole subject, then a mode: Zen to take your time, Beat the Clock for speed,
        Mistake review, or Heavyweight for exam pressure. Or sit the whole subject as an exam. Each topic shows your mastery
        from your last 40 answers and suggests the mode that will help most.
      </p>
    ),
    visual: { kind: 'screens', screens: [SCREENS.topic] },
  },
  {
    title: 'Every answer explained',
    body: (
      <p>
        Pick an answer, then Check. The right one turns green, and “Why” explains it, with a note on the option you picked if
        it was wrong. A wrong pick goes into your Mistake Book. Questions use Nepal’s context: rupees, 13% VAT, NAS and NSA, the
        Income Tax Act 2058.
      </p>
    ),
    visual: { kind: 'screens', screens: [SCREENS.question] },
  },
  {
    title: 'See what changed',
    body: (
      <p>
        When you finish, a summary shows your time and score, then Results show exactly what moved: your Elo, the topic’s
        mastery, the credits you earned, new mistakes and your streak. Then it suggests what to do next.
      </p>
    ),
    visual: { kind: 'screens', screens: [SCREENS.summary, SCREENS.results] },
  },
  {
    title: 'Climb 18 ranks',
    body: (
      <p>
        Every practice answer moves your Elo, from Coal up to Sandipani. Lower ranks gain more and lose less, harder modes stake
        more, and you never fall more than one rank below your best. Each new rank gets its moment.
      </p>
    ),
    visual: { kind: 'screens', screens: [SCREENS.promotion] },
  },
  {
    title: 'Fix your mistakes',
    body: (
      <p>
        The Mistake Book keeps every question you missed, grouped by topic. Fix one and it comes back once, three days later, to
        check it stuck. One tap starts a review of just those questions.
      </p>
    ),
    visual: { kind: 'screens', screens: [SCREENS.mistakes] },
  },
  {
    title: 'Plan to exam day with Mastery Sprints',
    body: (
      <>
        <p>
          Tell Sandipani when your exam is, how ready you feel, how long you can study and how each topic feels, and “Plan it
          for me” suggests Sprints: one for each tricky topic, plus a review of a subject or your whole level. Or build your own.
        </p>
        <p>
          Each Sprint has a routine you choose, like 10 minutes of Zen in the morning and a timed set in the evening. Checks
          along the way show how you’re doing, and a Mastery check comes on your last day. Sprints are free in the trial, then
          part of Premium.
        </p>
      </>
    ),
    visual: { kind: 'screens', screens: [SCREENS.sprintFeelings, SCREENS.sprintToday, SCREENS.sprintPath] },
  },
];

/** The app's survey question for the level, drawn: six levels, CA Foundation picked. */
function LevelPicker() {
  return (
    <figure
      className="card mx-auto w-full max-w-[460px] p-5 sm:p-6"
      role="img"
      aria-label="The app’s level question: CA Foundation, CA Application and CA Advisory, then CAP I, CAP II and CAP III, with CA Foundation picked.">
      <p className="text-[17px] font-bold text-ink" aria-hidden="true">
        Which level are you preparing for?
      </p>
      <ul className="mt-4 grid grid-cols-3 gap-2.5" aria-hidden="true">
        {LEVELS.map((level, i) => {
          const picked = i === 0;
          return (
            <li
              key={level.id}
              className={`relative flex min-h-[86px] flex-col justify-between rounded-[14px] border p-3 ${
                picked ? 'border-primary-text bg-soft' : 'border-hairline bg-surface-2'
              }`}>
              <StageBars stage={level.stage} />
              <span className="mt-3 text-[13.5px] leading-tight font-bold text-ink">{level.name}</span>
              {picked ? (
                <span className="absolute top-2.5 right-2.5 grid size-5 place-items-center rounded-full bg-primary text-on-primary">
                  <Icon name="check" size={12} strokeWidth={2.8} />
                </span>
              ) : null}
            </li>
          );
        })}
      </ul>
      <figcaption className="mt-4 text-[13.5px] text-muted" aria-hidden="true">
        CA levels on top, CAP levels below, as in the app’s survey.
      </figcaption>
    </figure>
  );
}

function Phones({ screens, wide }: { screens: Screen[]; wide: boolean }) {
  if (wide) {
    // Three screens: one row on wide screens, a sideways swipe on phones.
    return (
      <ol className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 lg:gap-10 [&::-webkit-scrollbar]:hidden">
        {screens.map((screen, k) => (
          <li key={screen.name} className={`w-[62vw] max-w-[260px] shrink-0 snap-center sm:w-auto sm:max-w-[260px] sm:justify-self-center ${k === 1 ? 'sm:translate-y-8' : ''}`}>
            <PhoneShot screen={screen} sizes="(min-width: 640px) 260px, 62vw" />
          </li>
        ))}
      </ol>
    );
  }
  return (
    <div className="flex justify-center gap-4 sm:gap-6">
      {screens.map((screen) => (
        <PhoneShot
          key={screen.name}
          screen={screen}
          sizes="(min-width: 1024px) 260px, 45vw"
          className={`w-full ${screens.length === 1 ? 'max-w-[250px]' : 'max-w-[240px]'}`}
        />
      ))}
    </div>
  );
}

export default function HowItWorksPage() {
  return (
    <PageShell
      title="How Sandipani works"
      intro={<p>From signing up to exam day, in eight steps. The screens are real, captured from the app during a practice session.</p>}>
      {/* A storyboard: two steps to a row, each screen under its words and level with its neighbour's;
          the first step and the Sprint planner take a whole row. */}
      <ol className="mt-12 grid gap-x-12 gap-y-16 sm:mt-14 sm:gap-y-20 md:grid-cols-2 lg:gap-x-16">
        {STEPS.map((step, i) => {
          const screens = step.visual.kind === 'screens' ? step.visual.screens : [];
          const words = (
            <div>
              <h2 className="max-w-[22ch] text-[28px] leading-[1.1] font-extrabold tracking-[-0.025em] text-ink sm:text-[34px]">
                <span className="text-red-text">{i + 1}.</span> {step.title}
              </h2>
              <div className="mt-3 grid max-w-[56ch] gap-3 text-[16.5px] leading-relaxed text-ink-2">{step.body}</div>
            </div>
          );
          if (step.visual.kind === 'levels') {
            return (
              <li key={step.title} className="grid items-center gap-8 md:col-span-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-16">
                {words}
                <LevelPicker />
              </li>
            );
          }
          if (screens.length === 3) {
            return (
              <li key={step.title} className="grid gap-8 md:col-span-2 sm:gap-10">
                {words}
                <Phones screens={screens} wide />
              </li>
            );
          }
          return (
            <li key={step.title} className="grid gap-6 md:row-span-2 md:grid-rows-subgrid md:gap-y-8">
              {words}
              <Phones screens={screens} wide={false} />
            </li>
          );
        })}
      </ol>

      <div className="card mt-20 flex flex-col items-start gap-5 p-6 sm:mt-24 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <h2 className="text-[24px] leading-tight font-extrabold tracking-[-0.02em] text-ink">Ready when you are</h2>
          <p className="mt-1.5 text-[15.5px] text-ink-2">
            {site.download.available ? null : <strong className="font-semibold text-ink">Coming soon to Android. </strong>}
            {site.plans.trialHours / 24} days free on every level, then {site.plans.freeQuestionsPerDay} free questions a day.
          </p>
        </div>
        <Link href="/download/" className="btn-primary inline-flex min-h-14 shrink-0 items-center gap-2 px-7 text-[17px] font-bold">
          Get Sandipani for Android
          <Icon name="chevron-right" size={20} />
        </Link>
      </div>
    </PageShell>
  );
}
