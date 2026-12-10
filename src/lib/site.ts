/**
 * Everything the site states about Sandipani and the company behind it, in one
 * place. Fill in the company before the site goes live: the privacy policy,
 * terms and footer all read from here.
 */
export const site = {
  name: 'Sandipani',
  tagline: 'ICAN exam prep that feels like a game.',
  description:
    'Sandipani is a practice app for ICAN students in Nepal: short daily sessions on every paper of your level, a rank that climbs as you improve, and a plan that counts back from your exam.',

  /**
   * The address the site is served from, without a trailing slash. Set
   * NEXT_PUBLIC_SITE_URL when building for the real domain.
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sandipaninepal.com').replace(/\/$/, ''),

  supportEmail: 'sandipanisupport@gmail.com',

  /**
   * The company that runs Sandipani.
   * TODO(owner): replace each placeholder with the registered details.
   */
  company: {
    name: '[Company name]',
    address: '[Registered address], Nepal',
    registration: '[Company registration number]',
  },

  /** The Android app. Set `apkUrl` once the APK is hosted. */
  download: {
    available: false,
    apkUrl: '' as string,
    version: '1.0.0',
  },

  /** The plans as the app enforces them (src/lib/plans.ts and app_settings in the app). */
  plans: {
    trialHours: 72,
    freeQuestionsPerDay: 10,
    premiumPriceNpr: 999,
    /** Payments are not connected in the app yet. */
    paymentsLive: false,
  },

  /** When the legal pages last changed (YYYY-MM-DD). */
  legalUpdated: '2026-11-10',
} as const;

/** A mailto link to support, with the subject (and the first lines of the email) filled in. */
export function mailto(subject?: string, body?: string): string {
  const query = [subject ? `subject=${encodeURIComponent(subject)}` : '', body ? `body=${encodeURIComponent(body)}` : '']
    .filter(Boolean)
    .join('&');
  return `mailto:${site.supportEmail}${query ? `?${query}` : ''}`;
}

/** "10 November 2026" */
export function longDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${d} ${months[(m ?? 1) - 1]} ${y}`;
}
