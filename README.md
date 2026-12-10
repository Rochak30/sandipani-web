# Sandipani website

The public home of the Sandipani app: what it is, the Android download, and the pages Google needs before its sign-in screen can show "Sandipani" instead of the Supabase address (a home page, a privacy policy, terms and a way to contact us).

It's a static site: `npm run build` writes plain HTML, CSS and JavaScript to `out/`. It has no server, no database, no cookies and no analytics.

## Pages

| Address | What it is |
| --- | --- |
| `/` | Home. It opens on an exam countdown and the path of practice days to the exam, then a sample question, the four modes, progress, the levels and the prices. |
| `/how-it-works/` | A student's journey in eight steps, each beside real screens from the app. |
| `/about/` | Why Sandipani exists, the name (after Sage Sandipani) and what we promise. The "why" is a draft for the owner to correct. |
| `/download/` | Get the app. It says "coming soon" until `site.download.available` is true. |
| `/support/` | Help, common questions, and how to delete your account (`#delete-account`). |
| `/privacy/` | Privacy policy. |
| `/terms/` | Terms of use. |

## Running it

```sh
npm install
npm run dev        # http://localhost:3000, updates as you edit
npm run build      # writes the finished site to out/
npm run preview    # serves out/ on http://localhost:4173, as a host would
npm run typecheck && npm run lint
```

## Where things live

- **`src/lib/site.ts`**: everything the site states about Sandipani and the company: the support email, plans and prices, the download status, the company details and when the legal pages changed. Change facts here, not in the pages.
- **`src/data/levels.ts`**: the six levels and which papers have questions in the app today. `npm run levels` prints the current figures from `~/sandipani`, so you can compare.
- **`src/data/sample-questions.ts`**: the three questions on the home page. They come from the app's own bank, not ICAN's.
- **`src/data/ranks.ts`**: the 18 ranks, copied from the app's `src/lib/rating.ts`.
- **`src/lib/sprint.ts`**: the app's rules for a Mastery Sprint's days and checks. The home page's path uses them.
- **`public/screens/`** and **`src/components/phone-shot.tsx`**: real screenshots of the app, with their descriptions. `scripts/screens/README.md` says how to retake them.
- **`src/components/icon.tsx`** and **`gem.tsx`**: the app's own icons and rank gem, redrawn for the web.
- **`src/app/globals.css`**: the colours: every page wears the app's night-blue launch splash, whatever the visitor's light or dark setting (the owner's choice, 2026-11-12).
- **`src/app/fonts/`**: Plus Jakarta Sans, and the wordmark's Cormorant Garamond cut down to the letters of "Sandipani". Both are under the SIL Open Font License; the licences are in the same folder.

## Before it goes live

1. **Company details.** In `src/lib/site.ts`, replace `[Company name]`, `[Registered address]` and `[Company registration number]`. They appear in the footer, the privacy policy and the terms.
2. **Legal review.** Have someone qualified read the privacy policy and terms, especially the 30-day deletion promise, "governed by the laws of Nepal", and the reference to the Individual Privacy Act, 2075.
3. **Domain.** Buy the domain (for example `sandipani.com.np`), then build with it:
   `NEXT_PUBLIC_SITE_URL=https://sandipani.com.np npm run build`. It's used in the sitemap and in link previews.
4. **Host.** Any static host works. On Cloudflare Pages or Netlify, connect the folder or its Git repository, use the build command `npm run build` and the output folder `out`, set `NEXT_PUBLIC_SITE_URL`, then point the domain at it.
5. **Logo.** The owner's final logo (2026-11-26). The tab icon, the Apple icon and the header and footer logos (`public/brand/*.svg`) are made by the app's `scripts/brand/make-brand-images.mjs`; rerun it there after any change to the logo.
6. **The APK.** Once it's built, host the file and set `site.download.available = true` and `apkUrl` in `src/lib/site.ts`. Check that the host allows files of the APK's size (Cloudflare Pages allows 25 MB per file; otherwise use a GitHub release or storage bucket).

## Google brand verification

Do this once the site is live on the domain.

1. In [Google Search Console](https://search.google.com/search-console), add the domain and verify it with the DNS record Google gives you. Use the same Google account that owns the Google Cloud project for sign-in.
2. In Google Cloud Console, go to Google Auth Platform → Branding:
   - set the app name to exactly **Sandipani**;
   - set the home page to `https://<domain>/`, the privacy policy to `https://<domain>/privacy/` and the terms to `https://<domain>/terms/`;
   - add the domain under Authorised domains.
3. Submit for verification. It usually takes 2–3 working days. Sandipani asks only for name and email, so there is no security review.

## The link preview image

`src/app/opengraph-image.png` (1200 × 630) is what Facebook, Messenger and others show when someone shares the site. It's a screenshot of `scripts/og/og.html`: open that file in Chrome at 1200 × 630 and capture it to update the image.
