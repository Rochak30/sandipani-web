import Link from 'next/link';
import { Wordmark } from '@/components/brand';
import { BsToday } from '@/components/bs-today';
import { Icon } from '@/components/icon';
import { MobileMenu } from '@/components/mobile-menu';
import { site } from '@/lib/site';

export { Wordmark };

const NAV = [
  { href: '/how-it-works/', label: 'How it works' },
  { href: '/levels/', label: 'Levels' },
  { href: '/#prices', label: 'Prices' },
  { href: '/support/', label: 'Help' },
] as const;

/**
 * The patro's printed header: an ochre band across the top of the sheet,
 * carrying the wordmark, the links, this month in Bikram Sambat and "Get the
 * app". On phones the links fold into a menu.
 */
export function SiteHeader() {
  return (
    <header className="foil intro-band relative z-40 rounded-t-[6px] border-b-2 border-gold-ink/60" style={{ viewTransitionName: 'site-header' }}>
      <div className="relative z-10 flex h-[104px] items-center justify-between gap-3 px-4 pt-6 sm:h-[128px] sm:px-8 sm:pt-7 lg:px-[clamp(48px,3.6vw,72px)]">
        <Wordmark className="h-[62px] sm:h-[84px] lg:h-[76px] xl:h-[90px]" />
        <nav aria-label="Main" className="flex items-center gap-2 sm:gap-3">
          <ul className="hidden items-center gap-6 lg:flex">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="link-draw rounded-none px-0 py-1 text-[15.5px] font-bold text-gold-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <BsToday className="hidden text-[24px] text-gold-ink sm:inline lg:ml-3 lg:text-[28px]" />
          <Link href="/download/" className="btn-paper ml-1 h-11 border-gold-ink px-4 text-[14.5px] max-[400px]:hidden">
            Get the app
          </Link>
          <MobileMenu items={NAV} />
        </nav>
      </div>
    </header>
  );
}

/**
 * A calendar sheet hung on the wall: its punched holes, the printed header
 * band, then whatever the page prints on it.
 */
export function CalendarSheet({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`sheet relative rounded-[6px] ${className}`}>
      <div className="binding" aria-hidden="true" />
      <SiteHeader />
      {children}
    </div>
  );
}

const FOOTER_LINKS = [
  { href: '/download/', label: 'Get the app' },
  { href: '/how-it-works/', label: 'How it works' },
  { href: '/levels/', label: 'Levels and papers' },
  { href: '/about/', label: 'About Sandipani' },
  { href: '/support/', label: 'Help and support' },
  { href: '/support/#delete-account', label: 'Delete your account' },
  { href: '/privacy/', label: 'Privacy policy' },
  { href: '/terms/', label: 'Terms of use' },
];

/** The patro's printed foot: a red rule, who makes it, the links and the small print. */
export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t-[3px] border-red bg-paper">
      <div className="shell grid gap-x-12 gap-y-9 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:py-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.2fr)_minmax(0,1fr)]">
        <div>
          <Wordmark className="h-[88px]" />
          <p className="mt-4 max-w-[34ch] text-[16px] text-ink-2">{site.tagline}</p>
          <p className="mt-5 text-[15px] text-muted">
            Questions or problems?
            <a href={`mailto:${site.supportEmail}`} className="mt-1 flex w-fit items-center gap-2 font-bold text-blue underline">
              <Icon name="mail" size={18} />
              {site.supportEmail}
            </a>
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6">
            {FOOTER_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center text-[15.5px] font-bold text-ink-2 hover:text-ink hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="border-t border-rule pt-6 text-[14px] leading-relaxed text-muted md:col-span-2 lg:col-span-1 lg:border-t-0 lg:pt-0">
          <p>
            Sandipani is an independent practice app. It is not affiliated with, endorsed by or connected to the Institute of
            Chartered Accountants of Nepal (ICAN).
          </p>
          <p className="mt-3">
            © {year} {site.company.name}. Sandipani is run by {site.company.name}.
          </p>
        </div>
      </div>
    </footer>
  );
}

export type TocEntry = readonly [id: string, label: string];

/** A long page's sections: a sticky list beside the text on wide screens, a disclosure above it on phones. */
function Contents({ toc }: { toc: readonly TocEntry[] }) {
  const links = toc.map(([id, label]) => (
    <li key={id}>
      <a href={`#${id}`} className="flex min-h-10 items-center rounded-md py-1 text-[15px] font-bold text-ink-2 hover:text-ink hover:underline lg:min-h-0 lg:py-1.5 lg:text-[14.5px]">
        {label}
      </a>
    </li>
  ));
  return (
    <>
      <details className="group rounded-[10px] border-[1.5px] border-ink bg-paper shadow-(--press-paper) lg:hidden">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-[10px] px-5 text-[16px] font-extrabold text-ink [&::-webkit-details-marker]:hidden">
          On this page
          <span className="text-muted transition-transform duration-200 group-open:rotate-180">
            <Icon name="chevron-down" size={20} />
          </span>
        </summary>
        <ol className="grid border-t border-rule px-5 py-3">{links}</ol>
      </details>
      <nav aria-label="On this page" className="hidden lg:block">
        <ol className="sticky top-8 grid gap-0.5 border-l-2 border-ink pl-4">{links}</ol>
      </nav>
    </>
  );
}

/**
 * An inner page: the header band, then one calendar sheet hung on the wall with
 * the title block and the page's content, then the foot. Wide screens use the
 * width beside the text: a long page gets its contents list on the left; other
 * pages can put a short `aside` (facts, contact) on the right.
 */
export function PageShell({
  title,
  intro,
  updated,
  toc,
  aside,
  asideFirst = false,
  children,
}: {
  title: string;
  intro?: React.ReactNode;
  updated?: string;
  toc?: readonly TocEntry[];
  aside?: React.ReactNode;
  /** On phones, show the aside before the content (it comes first in reading order too). */
  asideFirst?: boolean;
  children: React.ReactNode;
}) {
  const side = aside ? <aside className="lg:sticky lg:top-8 lg:col-start-2 lg:row-start-1 lg:self-start">{aside}</aside> : null;
  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-wall">
      <main id="main" className="wall-frame pt-5 pb-12 sm:pt-7 sm:pb-20">
        <CalendarSheet>
          <div className="px-5 pt-9 pb-12 sm:px-10 sm:pt-12 sm:pb-16 lg:px-14">
            <div className="max-w-[60ch] border-b-2 border-ink pb-7">
              <h1 className="text-[38px] leading-[1.02] font-black tracking-[-0.035em] text-ink sm:text-[54px]">{title}</h1>
              {intro ? <div className="mt-4 text-[18px] leading-relaxed text-ink-2">{intro}</div> : null}
              {updated ? <p className="mt-4 text-[14px] font-bold text-muted">Last updated {updated}</p> : null}
            </div>
            {toc ? (
              <div className="mt-9 grid gap-8 sm:mt-11 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-16">
                <Contents toc={toc} />
                <div className="min-w-0">{children}</div>
              </div>
            ) : side ? (
              <div className="mt-9 grid gap-10 sm:mt-11 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
                {asideFirst ? side : null}
                <div className="min-w-0 lg:col-start-1 lg:row-start-1">{children}</div>
                {asideFirst ? null : side}
              </div>
            ) : (
              <div className="mt-9 sm:mt-11">{children}</div>
            )}
          </div>
        </CalendarSheet>
      </main>
      <SiteFooter />
    </div>
  );
}
