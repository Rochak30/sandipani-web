import type { Metadata } from 'next';
import { Icon } from '@/components/icon';
import { PhoneShot, SCREENS } from '@/components/phone-shot';
import { PageShell } from '@/components/site-chrome';
import { mailto, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Get the app',
  description: 'Get Sandipani for Android: the download, how to install it, and what you need.',
  alternates: { canonical: '/download/' },
};

export default function DownloadPage() {
  const { download, plans } = site;
  return (
    <PageShell
      title={download.available ? 'Get Sandipani for Android' : 'Sandipani for Android is almost ready'}
      aside={
        <figure className="mx-auto max-w-[260px] lg:max-w-none">
          <PhoneShot screen={SCREENS.home} sizes="(min-width: 1024px) 300px, 260px" />
          <figcaption className="mt-4 text-[14px] leading-snug text-ink-2">
            The app’s Home screen, captured during testing. {plans.trialHours / 24} days free on every level, then{' '}
            {plans.freeQuestionsPerDay} free questions a day.
          </figcaption>
        </figure>
      }
      intro={
        download.available ? (
          <p>Download the app straight from this site. It’s free to install, and your {plans.trialHours / 24}-day free trial starts when you sign up.</p>
        ) : (
          <p>
            We’re getting the Android app ready to download from this page. Want to know the day it’s out? Send us a one-line
            email and we’ll tell you.
          </p>
        )
      }>
      <div className="flex flex-wrap items-center gap-4">
        {download.available ? (
          <a href={download.apkUrl} className="btn-primary inline-flex min-h-14 items-center gap-2 px-7 text-[17px] font-bold" download>
            Download for Android
            <span className="num text-[14px] font-semibold opacity-85">v{download.version}</span>
          </a>
        ) : (
          <a
            href={mailto('Tell me when Sandipani is out', 'My ICAN level:\nMy next exam:\n')}
            className="btn-primary inline-flex min-h-14 items-center gap-2 px-7 text-[17px] font-bold">
            <Icon name="mail" size={20} />
            Tell me when it’s out
          </a>
        )}
      </div>

      <div className="prose-sandipani mt-12">
        <h2 id="install" style={{ marginTop: 0 }}>
          {download.available ? 'How installing works' : 'When it’s out: how installing works'}
        </h2>
        <p>Sandipani comes straight from this website rather than the Play Store, so your phone asks one extra question.</p>
        <ol>
          <li>
            {download.available
              ? 'Tap the download button on your Android phone and open the file when it finishes.'
              : 'A download button appears at the top of this page. Tap it on your Android phone and open the file when it finishes.'}
          </li>
          <li>
            If your phone says it can’t install apps from this source, tap <strong>Settings</strong> and allow your browser to
            install apps, then go back.
          </li>
          <li>
            Tap <strong>Install</strong>, open Sandipani and sign up with Google or your email.
          </li>
        </ol>
        <p>Only download Sandipani from this website. A copy from anywhere else may not be ours.</p>

        <h2 id="need">What you need</h2>
        <ul>
          <li>An Android phone.</li>
          <li>The internet to sign up and to save your progress. Practice itself works offline.</li>
        </ul>

        <h2 id="iphone">On an iPhone?</h2>
        <p>Sandipani isn’t on the App Store yet. Email us and we’ll let you know if that changes.</p>
      </div>
    </PageShell>
  );
}
