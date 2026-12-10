import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/site-chrome';
import { longDate, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of use',
  description: 'The rules for using Sandipani: your account, the free trial, the free plan and Premium, fair use, and our responsibilities.',
  alternates: { canonical: '/terms/' },
};

const SECTIONS = [
  ['what', 'What Sandipani is'],
  ['account', 'Your account'],
  ['plans', 'Trial, free plan and Premium'],
  ['fair-use', 'Fair use'],
  ['content', 'Questions and explanations'],
  ['rewards', 'Credits, ranks and rewards'],
  ['ending', 'Stopping'],
  ['liability', 'Our responsibility'],
  ['changes', 'Changes to these terms'],
  ['law', 'Law'],
  ['contact', 'Contact us'],
] as const;

export default function TermsPage() {
  const { company, supportEmail, plans } = site;
  return (
    <PageShell
      title="Terms of use"
      updated={longDate(site.legalUpdated)}
      toc={SECTIONS}
      intro={
        <p>
          These terms are the agreement between you and {company.name} (“we”, “us”), which runs Sandipani. By creating an
          account or using the app, you accept them. Please read them with our <Link href="/privacy/" className="font-semibold text-primary-text underline">privacy policy</Link>.
        </p>
      }>
      <article className="prose-sandipani">
        <h2 id="what" style={{ marginTop: 0 }}>
          What Sandipani is
        </h2>
        <p>
          Sandipani is a practice app for students preparing for the exams of the Institute of Chartered Accountants of Nepal
          (ICAN). It is independent: it is not run, endorsed or checked by ICAN. It helps you practice, but it doesn’t replace
          ICAN’s official study materials, and we can’t promise any exam result.
        </p>

        <h2 id="account">Your account</h2>
        <ul>
          <li>Give accurate details when you sign up, and keep your password to yourself.</li>
          <li>An account is for one person. Don’t share it or sell it.</li>
          <li>If you are under 18, use Sandipani with your parent’s or guardian’s permission.</li>
          <li>You are responsible for what happens in your account. Tell us straight away if you think someone else has used it.</li>
        </ul>

        <h2 id="plans">The free trial, the free plan and Premium</h2>
        <ul>
          <li>
            <strong>Free trial.</strong> Each account gets one free trial of {plans.trialHours} hours, which starts when you finish
            signing up. During it, everything is open on every level.
          </li>
          <li>
            <strong>Free plan.</strong> After the trial, you can answer {plans.freeQuestionsPerDay} questions a day for free,
            counted by Nepal’s calendar day. On the free plan you can move to another level once every 30 days.
          </li>
          <li>
            <strong>Premium.</strong> Premium is bought for one level at a time, for a year, at NPR {plans.premiumPriceNpr}. It
            removes the daily limit on that level and opens Mastery Sprints and level switching at any time.
          </li>
          <li>
            Payments are not open yet. When they open, the price and how refunds work will be shown before you pay. If we change
            prices or limits later, we’ll tell you first, and a year you have already paid for keeps its terms.
          </li>
        </ul>

        <h2 id="fair-use">Fair use</h2>
        <p>Please don’t:</p>
        <ul>
          <li>copy, collect, publish or sell Sandipani’s questions and explanations;</li>
          <li>use bots or tricks to answer questions, change your Elo, credits or rank, or get around the daily limit;</li>
          <li>try to break into, overload or take apart the app or our servers;</li>
          <li>use Sandipani to harass, mislead or harm anyone.</li>
        </ul>
        <p>We may pause or close an account that breaks these rules. Where we can, we’ll tell you why first.</p>

        <h2 id="content">Questions and explanations</h2>
        <p>
          We work hard to keep every question and explanation correct, but mistakes happen, and laws and standards change. Check
          anything important against ICAN’s official materials. If you spot a mistake, please{' '}
          <a href={`mailto:${supportEmail}?subject=${encodeURIComponent('A mistake in a question')}`}>tell us</a>.
        </p>
        <p>
          The app, its design, its name and our own questions belong to {company.name}. You may use them for your own study, not
          to build or sell something else.
        </p>

        <h2 id="rewards">Credits, ranks and rewards</h2>
        <p>
          Credits, Elo, ranks, streaks, badges and Store items exist only inside Sandipani. They have no money value and can’t
          be exchanged or transferred. We may correct them if they were gained through an error or by breaking these terms.
        </p>

        <h2 id="ending">Stopping</h2>
        <p>
          You can stop using Sandipani and ask us to delete your account at any time (
          <Link href="/support/#delete-account">here’s how</Link>). If we ever close Sandipani, we’ll tell you in advance.
        </p>

        <h2 id="liability">Our responsibility</h2>
        <p>
          We provide Sandipani as it is and as available. As far as the law allows, we are not responsible for exam results, or
          for indirect losses from using the app or from its being unavailable. Nothing in these terms takes away rights you have
          under the law of Nepal.
        </p>

        <h2 id="changes">Changes to these terms</h2>
        <p>
          When these terms change, we update the date at the top. If a change matters for you, we’ll tell you in the app before
          it takes effect. Continuing to use Sandipani after that means you accept the new terms.
        </p>

        <h2 id="law">Law</h2>
        <p>These terms are governed by the laws of Nepal, and disputes are for the courts of Nepal.</p>

        <h2 id="contact">Contact us</h2>
        <p>
          {company.name}
          <br />
          {company.address}
          <br />
          Registration: {company.registration}
          <br />
          <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
        </p>
      </article>
    </PageShell>
  );
}
