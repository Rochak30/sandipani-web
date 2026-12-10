import Link from 'next/link';
import { Icon } from '@/components/icon';
import { QrCode } from '@/components/qr-code';
import { mailto, site } from '@/lib/site';

/**
 * The close, printed like the red band along a bank patro's foot: how to get
 * the app, the steps to install it, and a QR code to open the download page on
 * a phone. Honest while the APK isn't out yet.
 */
export async function GetApp() {
  const live = site.download.available && site.download.apkUrl;
  return (
    <section className="sr-wipe bg-red text-white" aria-labelledby="get-app-title">
      <div className="shell grid gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center lg:gap-16 lg:py-24">
        <div>
          <h2 id="get-app-title" data-split className="max-w-[14ch] text-[42px] leading-[0.98] font-black tracking-[-0.035em] sm:text-[60px] lg:text-[72px]">
            Your exam date won&rsquo;t move. Your practice can start today.
          </h2>
          <p className="mt-6 max-w-[46ch] text-[18px] leading-relaxed text-white/90">
            {live
              ? `Download Sandipani for Android: ${site.plans.trialHours / 24} days free on every level, no payment details asked.`
              : 'Sandipani for Android is almost ready. Leave your email and we’ll write the day it’s out, with three days free on every level.'}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            {live ? (
              <a href={site.download.apkUrl} className="btn-paper h-[58px] border-white px-7 text-[18px] text-red-text">
                <Icon name="rocket" size={20} />
                Download for Android
              </a>
            ) : (
              <a
                href={mailto('Tell me when Sandipani is out', 'Hi! Please email me when the Sandipani app is ready to download.\n\nMy level: ')}
                className="btn-paper h-[58px] border-white px-7 text-[18px] text-red-text">
                <Icon name="mail" size={20} />
                Tell me when it&rsquo;s out
              </a>
            )}
            <Link href="/download/" className="text-[16.5px] font-extrabold text-white underline decoration-2 underline-offset-[6px]">
              How to install it
            </Link>
          </div>
          {live ? (
          <ol className="mt-10 grid max-w-[620px] gap-4 border-t border-white/35 pt-6 text-[16px] leading-snug sm:grid-cols-3">
            {['Download the app file from this site.', 'Allow your browser to install it, once.', 'Open Sandipani and choose your level.'].map((step, i) => (
              <li key={step} className="flex gap-3">
                <span className="num grid size-8 shrink-0 place-items-center rounded-full bg-white text-[15px] font-black text-red-text">{i + 1}</span>
                <span className="font-semibold text-white/95">{step}</span>
              </li>
            ))}
          </ol>
          ) : null}
        </div>
        <div className="flex justify-center lg:justify-end">
          <div className="sr-swing w-[260px] rotate-[1.5deg] rounded-[6px] bg-paper p-5 text-ink shadow-[0_30px_50px_-24px_rgb(60_0_0/0.6)]">
            <QrCode value={`${site.url}/download/`} label="QR code: opens the Sandipani download page on your phone" className="block w-full text-ink [&>svg]:h-auto [&>svg]:w-full" />
            <p className="mt-4 text-center text-[15px] leading-snug font-extrabold">Scan with your phone to open the download page</p>
          </div>
        </div>
      </div>
    </section>
  );
}
