import type { Metadata } from 'next';
import Link from 'next/link';
import { FactCard } from '@/components/facts';
import { Icon } from '@/components/icon';
import { PageShell } from '@/components/site-chrome';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description: 'Why Sandipani exists, where its name comes from, and what we promise ICAN students.',
  alternates: { canonical: '/about/' },
};

export default function AboutPage() {
  const { company, supportEmail, plans } = site;
  return (
    <PageShell
      title="About Sandipani"
      aside={
        <FactCard
          title="Sandipani at a glance"
          facts={[
            ['For', 'ICAN students on all six levels, CA and CAP'],
            ['Practice', 'Zen, Beat the Clock, Mistake review, Heavyweight, exams and flash cards'],
            ['Free trial', `${plans.trialHours / 24} days of everything, on every level`],
            ['After the trial', `${plans.freeQuestionsPerDay} free questions a day, or Premium at NPR ${plans.premiumPriceNpr} a year per level`],
            ['Made in', `Nepal, by ${company.name}`],
          ]}>
          <Link href="/download/" className="btn-primary mt-6 flex min-h-12 items-center justify-center gap-2 px-5 text-[15.5px] font-bold">
            Get the app
            <Icon name="chevron-right" size={18} />
          </Link>
        </FactCard>
      }
      intro={
        <p>
          Sandipani is a practice app for students preparing for the exams of the Institute of Chartered Accountants of Nepal.
          It’s made in Nepal by {company.name}.
        </p>
      }>
      <article className="prose-sandipani">
        <h2 id="why" style={{ marginTop: 0 }}>
          Why we made it
        </h2>
        <p>
          Most ICAN preparation happens alone: thick study texts, question banks in PDFs, and long evenings after classes or
          articleship. You can read for hours and still not know which topics are weak, whether you’re fast enough, or if you’ll
          be ready by exam day.
        </p>
        <p>
          Sandipani turns that preparation into short daily sessions. Every answer is explained straight away. The questions you
          miss wait in your Mistake Book until you get them right. Mastery is measured from your own answers, and a plan counts
          back from your exam. The ranks, streaks and daily box are there to make the steady, everyday kind of practice that
          passes exams something you look forward to.
        </p>

        <h2 id="name">The name</h2>
        <p>
          Sandipani is named after Sage Sandipani, remembered as the teacher of Krishna and Balarama. We liked the idea of an app
          that teaches the way a good teacher does: patiently, a little every day.
        </p>

        <h2 id="promise">What we promise</h2>
        <ul>
          <li>
            <strong>Built for ICAN, and only ICAN.</strong> All six levels, CA and CAP, paper by paper, with questions in
            Nepal’s context.
          </li>
          <li>
            <strong>Clear prices.</strong> A free trial of everything, then {site.plans.freeQuestionsPerDay} free questions every
            day. Premium is a fixed yearly price per level, with no loot boxes and nothing hidden.
          </li>
          <li>
            <strong>Your information stays yours.</strong> No ads, and we don’t sell what you tell us. Read the{' '}
            <Link href="/privacy/">privacy policy</Link>.
          </li>
          <li>
            <strong>Mistakes get fixed.</strong> If you spot an error in a question,{' '}
            <a href={`mailto:${supportEmail}?subject=${encodeURIComponent('A mistake in a question')}`}>tell us</a> and we’ll
            correct it.
          </li>
        </ul>

        <h2 id="ican">Sandipani and ICAN</h2>
        <p>
          Sandipani is independent. It is not affiliated with, endorsed by or connected to the Institute of Chartered Accountants
          of Nepal (ICAN).
        </p>

        <h2 id="contact">Get in touch</h2>
        <p>
          Questions, ideas or problems: <a href={`mailto:${supportEmail}`}>{supportEmail}</a>. More answers are on the{' '}
          <Link href="/support/">help page</Link>.
        </p>
      </article>
    </PageShell>
  );
}
