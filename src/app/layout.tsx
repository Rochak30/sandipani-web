import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { MotionRoot } from '@/components/motion/motion-root';
import { MOTION_GATE } from '@/lib/motion';
import { site } from '@/lib/site';
import './globals.css';

// Schibsted Grotesk for every English word, and Mukta ExtraBold for the
// patro's Devanagari dates and month names. Both OFL, served from this site (fonts/).
const schibsted = localFont({
  src: [{ path: './fonts/SchibstedGrotesk-Variable-Latin.woff2', weight: '400 900', style: 'normal' }],
  variable: '--font-schibsted',
  display: 'swap',
});

const mukta = localFont({
  src: [{ path: './fonts/Mukta-800-Devanagari.woff2', weight: '800', style: 'normal' }],
  variable: '--font-mukta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: ICAN exam practice that feels like a game`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: `${site.name}: ICAN exam practice that feels like a game`,
    description: site.description,
    locale: 'en_NP',
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // The ochre of the patro's header band.
  themeColor: '#d9a441',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${schibsted.variable} ${mukta.variable}`} suppressHydrationWarning>
      <head>
        {/* Decides before the first paint whether the site may move (see lib/motion.ts). */}
        <script dangerouslySetInnerHTML={{ __html: MOTION_GATE }} />
      </head>
      <body className="min-h-screen antialiased">
        {/* The reading-progress line, drawn in the patro's red pen as the page scrolls. */}
        <div className="scroll-pen" aria-hidden="true" />
        {children}
        <MotionRoot />
      </body>
    </html>
  );
}
