import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/icon';
import { PageShell } from '@/components/site-chrome';
import { mailto, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Help and support',
  description: 'Answers to common questions about Sandipani, how to reach us, and how to delete your account.',
  alternates: { canonical: '/support/' },
};

const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: 'Is Sandipani made by ICAN?',
    a: 'No. Sandipani is an independent practice app. It is not affiliated with, endorsed by or connected to the Institute of Chartered Accountants of Nepal.',
  },
  {
    q: 'Which levels does it cover?',
    a: (
      <>
        All six: CA Foundation, CA Application and CA Advisory, and CAP I, CAP II and CAP III, paper by paper. The{' '}
        <Link href="/#levels">levels list</Link> shows every paper.
      </>
    ),
  },
  {
    q: 'How does the free trial work?',
    a: `It starts on its own when you finish signing up and lasts ${site.plans.trialHours / 24} days. Everything is open on every level, with no daily limit and no payment details asked. After it, you keep ${site.plans.freeQuestionsPerDay} free questions a day.`,
  },
  {
    q: 'How do I change my level?',
    a: 'In the app, open Practice and tap your level at the top, or go to Settings → Level. During the trial you can switch as often as you like. On the free plan you can move once every 30 days; with Premium, any time.',
  },
  {
    q: 'I forgot my password.',
    a: 'On the sign-in screen, tap “Forgot password?”. We’ll email you a 6-digit code to set a new one. Codes last 15 minutes.',
  },
  {
    q: 'I found a mistake in a question.',
    a: (
      <>
        Thank you. Please <a href={mailto('A mistake in a question')}>email us</a> with the topic and the start of the question,
        and we’ll fix it.
      </>
    ),
  },
];

export default function SupportPage() {
  return (
    <PageShell
      title="Help and support"
      intro={<p>Most answers are below. For anything else, write to us and we’ll reply by email.</p>}
      asideFirst
      aside={
        <div className="card p-5 sm:p-6">
          <h2 className="text-[17px] font-bold text-ink">Write to us</h2>
          <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-2">
            From the email you signed up with, so we can find your account. We reply by email.
          </p>
          <a href={mailto('Sandipani help')} className="btn-quiet mt-4 flex min-h-12 items-center justify-center gap-2.5 px-4 text-[15.5px] font-bold">
            <Icon name="mail" size={19} className="shrink-0 text-primary-text" />
            Email support
          </a>
          <p className="mt-2.5 text-center text-[13.5px] text-muted">{site.supportEmail}</p>
          <ul className="mt-5 grid border-t border-hairline pt-2">
            {[
              ['#delete-account', 'Delete your account'],
              ['/privacy/', 'Privacy policy'],
              ['/terms/', 'Terms of use'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href!} className="flex min-h-11 items-center justify-between text-[15px] font-semibold text-ink-2 hover:text-ink">
                  {label}
                  <Icon name="chevron-right" size={18} className="text-muted" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      }>
      <div className="prose-sandipani">
        <h2 id="questions" style={{ marginTop: 0 }}>
          Common questions
        </h2>
      </div>
      <div className="mt-5 grid gap-3">
        {FAQ.map((item) => (
          <details
            key={item.q}
            className="group rounded-[10px] border-[1.5px] border-ink bg-paper shadow-(--press-paper)">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-[10px] px-5 py-4 text-[16.5px] font-bold text-ink [&::-webkit-details-marker]:hidden">
              {item.q}
              <span className="shrink-0 text-muted transition-transform duration-200 group-open:rotate-180">
                <Icon name="chevron-down" size={20} />
              </span>
            </summary>
            <div className="prose-sandipani border-t border-hairline px-5 pt-1 pb-5 text-[15.5px]">
              <p>{item.a}</p>
            </div>
          </details>
        ))}
      </div>

      <section id="delete-account" aria-labelledby="delete-title" className="prose-sandipani mt-14 scroll-mt-6">
        <h2 id="delete-title" style={{ marginTop: 0 }}>
          Delete your account
        </h2>
        <p>You can ask us to delete your Sandipani account and everything in it at any time.</p>
        <ol>
          <li>
            From the email address you signed up with, email{' '}
            <a href={mailto('Delete my Sandipani account')}>{site.supportEmail}</a> with the subject “Delete my Sandipani
            account”.
          </li>
          <li>We may reply to check it’s really you.</li>
          <li>
            Within 30 days we delete your account, your sign-up answers and your practice, and email you when it’s done.
          </li>
        </ol>
        <p>
          Signing out or removing the app from your phone doesn’t delete your account. If you only want a fresh start, the app’s
          Settings → Reset all progress clears your practice and keeps your account. More in our{' '}
          <Link href="/privacy/#keep">privacy policy</Link>.
        </p>
      </section>
    </PageShell>
  );
}
