import { Phone } from '@/components/phone';

export type Screen = { name: string; alt: string };

/**
 * A real screen from the app in a phone (public/media/app, captured from the
 * app itself by scripts/screens/play.mjs; each image has a provenance note).
 */
export function PhoneShot({ screen, className = '' }: { screen: Screen; className?: string; priority?: boolean; sizes?: string }) {
  return (
    <Phone className={className}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/media/app/${screen.name}.webp`} alt={screen.alt} width={640} height={1384} loading="lazy" decoding="async" className="block h-full w-full object-cover object-top" />
    </Phone>
  );
}

/** What each captured screen shows (a sample student, CA Foundation, during a real session). */
export const SCREENS = {
  home: { name: 'home', alt: 'The app’s Home: today’s surprise box, the daily goal of 20 questions, Amethyst rank at 1,276 Elo and a 6-day streak.' },
  topic: { name: 'topic', alt: 'A topic screen for The Concept of Assurance: its mastery ring, accuracy and speed, the last answers as dots, and the modes to choose from.' },
  question: { name: 'question-right', alt: 'A Zen question answered right: the picked option in green with a tick, “Why” and “Remember” underneath, and “Nice! +5 credits”.' },
  summary: { name: 'summary', alt: 'The end-of-session summary: the time, attempted, right, wrong and the score.' },
  results: { name: 'results', alt: 'Results: 86%, 6 of 7 right, and what changed: Elo +72 to Amethyst 1,348, mastery 70%, credits +40, 1 new mistake and a 7-day streak.' },
  promotion: { name: 'profile', alt: 'The Profile: total practice time, sessions, the rank card at Amethyst 1,348 Elo, 10 of 18.' },
  mistakes: { name: 'mistakes', alt: 'The Mistake Book: 10 to fix, grouped by topic, each with a Fix button.' },
  sprintFeelings: { name: 'sprint-planner-date', alt: '“Plan it for me”, step 1 of 6: when is your exam, 30 days away, with shortcuts from 3 to 90 days.' },
  sprintToday: { name: 'sprint-today', alt: 'The Sprint tab: today’s plan across three Sprints, four evening blocks, 45 minutes in all.' },
  sprintPath: { name: 'sprint-planner-plan', alt: '“Plan it for me”, step 6: three Sprints for 45 minutes a day, each with its routine, and “Start these 3 Sprints”.' },
} satisfies Record<string, Screen>;
