# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 (App Router), React 19.3, TypeScript, Tailwind CSS 4: the owner's answer on 2026-11-10 ("Next.js, like the dashboard"), the same versions as `~/sandipani-admin`. Built as a static export (`output: 'export'`), so any free static host can serve it. The host is not chosen yet (Cloudflare Pages or Netlify are the candidates: both allow commercial use on their free plans).

## Users

- **ICAN students in Nepal** on any of six levels: CA Foundation, CA Application, CA Advisory, CAP I, CAP II, CAP III. Mostly on a phone, often arriving from a friend, a coaching centre or social media. They want to know in seconds what Sandipani is, whether it covers their level, what it costs, and how to get it.
- **Google's OAuth brand reviewer**, who checks that the site belongs to the app shown on the sign-in screen: a home page that describes the app, a privacy policy on the same domain, the exact app name "Sandipani", and who is responsible for it.
- **Later:** visitors downloading the Android app (APK) from the site.

## Product Purpose

The public home of Sandipani, an exam-prep phone app for ICAN (Institute of Chartered Accountants of Nepal) students. The site:

1. explains the app and gets students to try it (the APK download once it exists);
2. carries what Google brand verification needs, so Google's sign-in shows "Sandipani" instead of the Supabase address: the home page, a privacy policy, terms, and contact details;
3. says who runs Sandipani (the owner's company) and how to reach support or ask for an account to be deleted.

Success means a student understands it and knows what to do within one screen, and Google's review passes the first time.

## Positioning

Daily practice for ICAN exams that works like a game and is built only for ICAN:

- every level of ICAN's two syllabuses, paper by paper;
- Nepal's context in the questions (Rs., 13% VAT, Income Tax Act 2058);
- mastery measured from accuracy and speed on the last 40 answers;
- an 18-rank Elo ladder;
- Mastery Sprints planned back from the student's exam date.

## Operating Context

- **The app's journey:** sign up (Google, or email and password, with codes sent by email), then a two-minute survey, then a 72-hour free trial of everything on every level starts on its own, with no payment details asked.
- **Modes:** Zen, Beat the Clock, Mistake review, Heavyweight. The rest: daily box, quests, streaks with freezes, badges, a weekly leaderboard, a store (no loot boxes), Insights, and Mastery Sprints.
- **Saving:** progress is saved on the phone and backed up to the account through Supabase (servers in Mumbai, India).
- **Support email:** sandipanisupport@gmail.com.

## Capabilities and Constraints

- **Plans** (confirmed by the owner for the site, 2026-11-10: "Show them now"):
  - a 72-hour free trial for every level;
  - then 10 free questions a day;
  - Premium at NPR 999 a year per level.
  Payments are not connected yet, so the site says Premium payments open soon.
- **Levels on the site** (the owner, 2026-11-17): all six levels and their papers are listed with no ready or coming-soon status, because all six will have their questions by launch. Today the app has only CA Foundation's Assurance and Information Systems and Law and Taxation; before the site goes live, `npm run levels` must show every paper ready.
- **Sample questions** are three live NEW QB questions from the app (CA Foundation), asked the app's way (pick, then Check).
- **App screenshots** in `public/screens/` were captured on 2026-11-11, before the app's question bank changed; captions say "captured during testing" and claim no level. Recapture them from the launch build.
- **Not affiliated with ICAN.** The site must say so and must not use ICAN's logo or suggest endorsement.
- **Official ICAN questions are not advertised.** The app contains official ICAN Question Bank items, but written permission from ICAN is needed before publishing, so the site doesn't mention them until the owner confirms permission.
- **Company name:** the owner's company runs Sandipani (the owner's answer, 2026-11-10). Its registered name, address and registration number are not given yet; they sit in one placeholder in `src/lib/site.ts`.
- **Domain:** not bought yet (likely a `.com.np`). The site must not depend on a fixed address.
- **The Android download** is not available yet. Apple and Play Store listings are not planned at launch.
- **Account deletion:** there's no in-app delete button yet. Students email support, and the site explains how.

## Brand Commitments

- **Name:** "Sandipani", spelled exactly, matching Google's consent screen.
- **The website has its own look (the owner, 2026-11-21).** They found the old site "extremely dull… not lively" and asked for an extremely premium, lively site with many features, explicitly *not* in the app's colour scheme:
  - the site gets its own palette, type and motion, chosen in the 2026-11-21 direction round and recorded in DESIGN.md;
  - it gets a **new wordmark** and small mark of its own (the owner's choice), which the app may adopt later.
- **Kept from the app, as facts rather than looks:** the name, the voice, every rule and price, and the app's real screens shown as they are.
- **The app's own brand, for reference only:**
  - **Wordmark:** "Sandipani" in Cormorant Garamond SemiBold on the launch splash.
  - **Colours:** Deep Night Blue #1A1B2E, Muted Twilight Blue #42426F, Dusk Purple #6D5BA6, Warm Pink #F08ABA, Soft Peach #FFD6C9.
  - **Themes:** DuskLight and Dusk.
  - **Type:** Plus Jakarta Sans.
  - **Look:** Premium in purple into pink; gold for the Store.
  - The website no longer wears any of these.
- **Tagline in the app:** "ICAN exam prep that feels like a game."
- **Voice:** plain, warm and short. "Practice" is the only spelling. Never say "new syllabus" or "old syllabus".
- **Features the owner chose for the site (2026-11-21):**
  - **Playable demos:** a real question against the clock with Elo going up, a flash-card deck to swipe, and the daily gift box.
  - **Planners and explorers:** a Sprint plan from your exam date, all levels and papers to browse, the 18-gem ladder.
  - **A real app showcase:** fresh screens and short screen recordings.
- **Artwork costs nothing (the owner, 2026-11-21: "no extra payments"). It comes from:**
  - offline 3D renders;
  - the free daily allowance of Cloudflare Workers AI's FLUX.1 schnell (Apache 2.0), set up with the owner's free account;
  - the app's own screens;
  - code-drawn art;
  - free stock photos.
  - Every raster carries its provenance.

## Evidence on Hand

- **The app itself:** every screen can be rendered from a web export (`~/sandipani`, `npx expo export --platform web`) and captured in headless Chrome. Ten real screens were captured on 2026-11-11 (`public/screens/`). A sample student played a week of real sessions on CA Application, with only the app's own questions switched on.
- **Question counts per level:** from `~/sandipani/src/data`. Our own questions (prototype-written, Nepal context) can be quoted and shown as samples.
- **No logo yet:** the app icon is still Expo's placeholder.
- **None of these exist, and none may be invented:** testimonials, student numbers, ratings, press, pass rates and partner logos.

## Product Principles

- **Show the app working before describing it.** A sample question beats a feature list.
- **Plain and honest.** State the price, the trial and the limits exactly as the app enforces them, and never claim what the app doesn't do yet.
- **Same product, its own look.** The site's facts, words and screens match the app exactly; its visual world is its own (the owner, 2026-11-21).
- **Lively and premium, never heavy.** Rich motion, renders and recordings, held to budgets, with still fallbacks for slow connections, weak phones and reduced motion.
- **Legal pages are written to be read:** short sections, plain words, and every data use named.

## Accessibility & Inclusion

- Text contrast is 4.5:1 or better on the night ground and its surfaces, as in the app.
- Readable on low-end Android phones at 360px wide over a slow connection. Media loads lazily, videos fall back to posters with Save-Data or on weak phones, and nothing important depends on motion.
- English for now; Nepali (Devanagari) may follow.
