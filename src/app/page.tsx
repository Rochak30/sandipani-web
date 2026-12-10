import { DailyBox } from '@/components/home/daily-box';
import { GetApp } from '@/components/home/get-app';
import { LevelExplorer } from '@/components/home/level-explorer';
import { Modes } from '@/components/home/modes';
import { PatroHero } from '@/components/home/patro-hero';
import { Faq, Prices } from '@/components/home/prices';
import { RankLadder } from '@/components/home/rank-ladder';
import { Section } from '@/components/home/section';
import { TearOffCards } from '@/components/home/tear-off-cards';
import { TryQuestion } from '@/components/home/try-question';
import { CalendarSheet, SiteFooter } from '@/components/site-chrome';
import { site } from '@/lib/site';

/**
 * The home page, a patro: the calendar sheet first (your exam, circled, and the
 * plan to it), then the app at work on the wall around it, in the order a
 * student decides: try a question, see the ways to practice, the cards, the
 * daily box, how you'll grow, whether your level is covered, the prices, then
 * get the app.
 */
export default function HomePage() {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip">
      <main id="main">
        <div className="bg-wall pt-5 pb-10 sm:pt-7 sm:pb-14">
          <div className="wall-frame">
            <CalendarSheet>
              <PatroHero />
            </CalendarSheet>
          </div>
        </div>

        <Section
          id="try"
          title="Today’s question, against the clock."
          intro="Three real CA Foundation questions from the app, asked the app’s way and marked in red pen. Your rank moves exactly as it would in the app.">
          <TryQuestion />
        </Section>

        <Section
          id="modes"
          title="Six ways to practice."
          intro="Pick a topic or a whole subject, then how you want to work it. Every screen here is the app itself, captured during a real practice session.">
          <Modes />
        </Section>

        <Section
          id="cards"
          title="Tear through the cards."
          intro="Real flash cards from the app on a desk patro’s tear-off pad. Turn one over, then send it off: right if you knew it, left if not.">
          <TearOffCards />
        </Section>

        <Section
          id="box"
          title="A surprise in the box, every day."
          intro="The app’s Home opens with today’s box: one random topic in one mode, the same all day. Daily quests and your streak keep the days ticking over.">
          <DailyBox />
        </Section>

        <Section
          id="ranks"
          title="Climb eighteen ranks."
          intro="From Coal to Sandipani, every answer moves your Elo. Each topic also keeps a mastery score out of 100 that you can watch grow.">
          <RankLadder />
        </Section>

        <Section
          id="levels"
          title="Every ICAN level, paper by paper."
          intro="Choose your level when you sign up, and change it when your course moves on. Your progress on every level is kept.">
          <LevelExplorer />
        </Section>

        <Section
          id="prices"
          title="Free to start. Clear after that."
          intro={`Everyone starts with ${site.plans.trialHours / 24} days of everything on every level. After that, keep practicing free every day, or go Premium for your level.`}>
          <Prices />
          <div className="mt-16 grid gap-6 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:gap-16">
            <h3 className="text-[30px] leading-tight font-black tracking-[-0.025em] text-ink sm:text-[36px]">Before you install</h3>
            <Faq />
          </div>
        </Section>

        <GetApp />
      </main>
      <SiteFooter />
    </div>
  );
}
