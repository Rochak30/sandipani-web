import type { Metadata } from 'next';
import Link from 'next/link';
import { LevelExplorer } from '@/components/home/level-explorer';
import { Icon } from '@/components/icon';
import { PageShell } from '@/components/site-chrome';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Levels and papers',
  description: 'Every ICAN level Sandipani covers, paper by paper: CA Foundation, CA Application, CA Advisory, CAP I, CAP II and CAP III.',
  alternates: { canonical: '/levels/' },
};

export default function LevelsPage() {
  return (
    <PageShell
      title="Every level, paper by paper"
      intro={
        <p>
          Sandipani covers all six ICAN levels: the CA course&rsquo;s Foundation, Application and Advisory levels, and CAP I, CAP II
          and CAP III. Choose yours when you sign up; during the {site.plans.trialHours / 24}-day free trial you can try every one.
        </p>
      }>
      <LevelExplorer />
      <div className="mt-12 grid gap-6 border-t-2 border-ink pt-8 sm:grid-cols-3">
        {[
          ['One level at a time', 'You practice the papers of your level. Moving on? Change level, and your progress on every level is kept.'],
          ['A topic, a paper, or the exam', 'Practice one topic, a whole paper with its topics taking turns, or sit the whole paper as a timed exam.'],
          ['Nepal’s own context', 'Rupees, 13% VAT, Nepal Standards on Auditing, the Income Tax Act 2058 and the laws of Nepal.'],
        ].map(([title, body]) => (
          <div key={title}>
            <p className="text-[19px] font-black text-ink">{title}</p>
            <p className="mt-2 text-[16px] leading-relaxed text-ink-2">{body}</p>
          </div>
        ))}
      </div>
      <Link href="/download/" className="btn-red mt-10 h-14 px-7 text-[17px]">
        Get Sandipani for Android
        <Icon name="chevron-right" size={20} strokeWidth={2.8} />
      </Link>
    </PageShell>
  );
}
