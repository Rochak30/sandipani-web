import Link from 'next/link';

/**
 * Sandipani's logo: the hamsa-lotus yantra beside "Sandipani" (the owner's final
 * logo, 2026-11-26). The SVGs are made by the app's `scripts/brand/make-brand-images.mjs`
 * from the same vector the app draws, so they're sharp at any size. `light` is
 * for light grounds (the paper, the ochre header band), `dark` for dark ones.
 *
 * Sizing (the owner, 2026-11-26: "make it prominent"): the logo leads the header
 * at 62 px on phones and up to 90 px on wide screens, so the mark's gem and
 * petals read and the name sits at a heading's size (its capitals are 0.3 of
 * the logo's height).
 */
const LOGO = {
  light: { src: '/brand/sandipani-logo.svg', width: 485, height: 144 },
  dark: { src: '/brand/sandipani-logo-on-dark.svg', width: 485, height: 144 },
} as const;

/** The logo, linking home. `className` sets its height (the width follows). */
export function Wordmark({ className = 'h-10', ground = 'light' }: { className?: string; ground?: 'light' | 'dark' }) {
  const logo = LOGO[ground];
  return (
    <Link href="/" className="inline-flex shrink-0 items-center rounded-md">
      {/* eslint-disable-next-line @next/next/no-img-element -- a static export; the file is already sized */}
      <img src={logo.src} alt="Sandipani" width={logo.width} height={logo.height} decoding="async" className={`block w-auto ${className}`} />
      <span className="sr-only">, home</span>
    </Link>
  );
}
