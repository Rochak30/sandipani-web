import type { Metadata } from 'next';
import Link from 'next/link';
import { PageShell } from '@/components/site-chrome';
import { longDate, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'What Sandipani collects, why, who helps us run it, and how to see, change or delete your information.',
  alternates: { canonical: '/privacy/' },
};

const SECTIONS = [
  ['short', 'The short version'],
  ['collect', 'What we collect'],
  ['use', 'How we use it'],
  ['google', 'Signing in with Google'],
  ['share', 'Who we share it with'],
  ['store', 'Where it’s kept and how it’s protected'],
  ['keep', 'How long we keep it'],
  ['choices', 'Your choices'],
  ['young', 'Students under 18'],
  ['changes', 'Changes to this policy'],
  ['contact', 'Contact us'],
] as const;

export default function PrivacyPage() {
  const { company, supportEmail } = site;
  return (
    <PageShell
      title="Privacy policy"
      updated={longDate(site.legalUpdated)}
      toc={SECTIONS}
      intro={
        <p>
          This policy explains what information the Sandipani app and this website collect, why, and what you can do about it.
          Sandipani is run by {company.name} (“we”, “us”).
        </p>
      }>
        <article className="prose-sandipani">
          <h2 id="short" style={{ marginTop: 0 }}>
            The short version
          </h2>
          <ul>
            <li>We collect what Sandipani needs to work: your account, your sign-up answers and your practice.</li>
            <li>We use it to run the app, save your progress, personalise your practice and help you when you write to us.</li>
            <li>We don’t sell your information, show ads, or let advertisers use it.</li>
            <li>No other student can see your information.</li>
            <li>
              You can change most of it in the app, and you can ask us to delete your account at any time (see{' '}
              <Link href="/support/#delete-account">how to delete your account</Link>).
            </li>
          </ul>

          <h2 id="collect">What we collect</h2>
          <h3>Your account</h3>
          <ul>
            <li>
              <strong>Email and password.</strong> If you sign up with email, we keep your email address. Your password is stored
              only in scrambled (hashed) form by our sign-in provider. We can never see it.
            </li>
            <li>
              <strong>Google sign-in.</strong> If you continue with Google, Google shares your name, email address and profile
              picture link with us. We never receive your Google password or anything else in your Google account.
            </li>
          </ul>
          <h3>Your sign-up answers</h3>
          <p>When you start, a short survey asks about you and how you study. Every answer is saved:</p>
          <ul>
            <li>your name, age, college or institution, gender (with “Prefer not to say”) and region;</li>
            <li>your exam and ICAN level, when your next exam is, whether it’s your first attempt, and which papers you are re-sitting;</li>
            <li>
              your hardest subjects, how you prepare, what fills your day, how long and when you study, your main goal, what helps
              you study, and how you heard about Sandipani.
            </li>
          </ul>
          <h3>Your practice</h3>
          <p>
            The answers you give and how long each took, your mistakes, mastery, Elo and rank, credits, streak, quests, badges,
            Store items, Mastery Sprints and study plan, and settings such as your level.
          </p>
          <h3>Your plan</h3>
          <p>
            When your free trial started and ends, any Premium you hold and for which level, and how many free questions you have
            used each day.
          </p>
          <h3>What we don’t collect</h3>
          <p>
            The app doesn’t ask for your contacts, location, camera, microphone or photos. It has no advertising or tracking tools.
            This website sets no cookies and runs no analytics. The company that hosts it may keep standard server records, such
            as your IP address and the pages you opened, for a short time to keep the site running and safe.
          </p>

          <h2 id="use">How we use it</h2>
          <ul>
            <li>To create your account, sign you in and save your progress, so it’s there on a new phone.</li>
            <li>
              To personalise your practice: your daily goal, the subjects shown first, the suggested next step, and the plans
              Sandipani makes for your exam.
            </li>
            <li>To run your free trial, the free plan’s daily questions and Premium.</li>
            <li>To email you sign-in codes and password resets. We don’t send marketing emails.</li>
            <li>To answer you when you contact us, and to keep Sandipani safe from misuse.</li>
            <li>
              To improve Sandipani using totals across students, such as which questions are often answered wrongly or which
              levels students choose.
            </li>
          </ul>
          <p>We don’t sell your information, and we don’t use it for advertising.</p>

          <h2 id="google">Signing in with Google</h2>
          <p>
            If you continue with Google, we use your name, email address and profile picture link only to create your Sandipani
            account and sign you in. We don’t use them for advertising, don’t sell them, and share them only with the service
            providers below that run sign-in for us. Sandipani’s use of information received from Google APIs follows the{' '}
            <a href="https://developers.google.com/terms/api-services-user-data-policy" rel="noopener noreferrer">
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements.
          </p>

          <h2 id="share">Who we share it with</h2>
          <p>Only with the companies that help us run Sandipani, and only what they need:</p>
          <table>
            <thead>
              <tr>
                <th scope="col">Who</th>
                <th scope="col">What they do for us</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Supabase</td>
                <td>Hosts our database and sign-in. Your account and progress are stored on its servers in Mumbai, India.</td>
              </tr>
              <tr>
                <td>Google</td>
                <td>Runs “Continue with Google”, and sends our emails (sign-in codes and password resets) through Gmail.</td>
              </tr>
              <tr>
                <td>Our website host</td>
                <td>Serves this website.</td>
              </tr>
            </tbody>
          </table>
          <p>
            We may also share information when the law requires it, or to protect students and Sandipani from fraud or harm. If
            Sandipani ever moves to another company, your information would move with it under this policy, and we would tell you
            first.
          </p>

          <h2 id="store">Where it’s kept and how it’s protected</h2>
          <ul>
            <li>On your phone, so the app works without the internet, and in your account on Supabase’s servers in Mumbai, India.</li>
            <li>Everything travels over an encrypted connection.</li>
            <li>The database only lets each account read and change its own information.</li>
            <li>
              A few people at {company.name} can look up an account to help with support or fix a problem. Any change they make
              is recorded.
            </li>
          </ul>

          <h2 id="keep">How long we keep it</h2>
          <p>
            We keep your information while you have an account. When you ask us to delete your account, we delete your account,
            sign-up answers and practice within 30 days. We may keep a record that a deletion took place, and anything the law
            requires us to keep.
          </p>

          <h2 id="choices">Your choices</h2>
          <ul>
            <li>
              <strong>See and change it.</strong> Your name, institution and level are in the app’s Edit profile. Your study plan
              answers are in Settings, under Your study plan.
            </li>
            <li>
              <strong>Start over.</strong> Settings → Reset all progress clears your practice.
            </li>
            <li>
              <strong>Get a copy.</strong> Email us from your account’s email address and we’ll send you what we hold.
            </li>
            <li>
              <strong>Delete your account.</strong> Follow <Link href="/support/#delete-account">these steps</Link>.
            </li>
          </ul>
          <p>
            We handle your information under the laws of Nepal, including the Individual Privacy Act, 2075 (2018).
          </p>

          <h2 id="young">Students under 18</h2>
          <p>
            Sandipani is made for students preparing for ICAN exams. If you are under 18, please use it with your parent’s or
            guardian’s permission. A parent or guardian who wants a young student’s account deleted can write to us.
          </p>

          <h2 id="changes">Changes to this policy</h2>
          <p>
            When this policy changes, we update the date at the top. If a change affects how we use your information, we’ll tell
            you in the app before it takes effect.
          </p>

          <h2 id="contact">Contact us</h2>
          <p>
            {company.name}
            <br />
            {company.address}
            <br />
            <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
          </p>
        </article>
    </PageShell>
  );
}
