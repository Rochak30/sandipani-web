---
name: Sandipani (website)
description: The public home of Sandipani, printed as a Nepali wall calendar (patro) with your exam day circled in red pen.
colors:
  wall: "#f1ede4"
  paper: "#ffffff"
  paper-2: "#f8f6f1"
  ink: "#121212"
  ink-2: "#3b3b3b"
  muted: "#666666"
  rule: "#e7e1d4"
  rule-2: "#d8d0bf"
  patro-red: "#e03131"
  patro-red-hover: "#d02a2a"
  red-text: "#c92a2a"
  red-deep: "#9e1d1d"
  red-soft: "#fdecec"
  pen: "#d42222"
  today-blue: "#1c4e9c"
  blue-soft: "#eef3fc"
  ochre: "#d9a441"
  ochre-hi: "#f0d283"
  ochre-lo: "#b9822a"
  ochre-ink: "#3a2400"
  ochre-text: "#8a5a00"
  green: "#1f7a4d"
  green-soft: "#e8f5ee"
typography:
  display:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(46px, 6vw, 88px)"
    fontWeight: 900
    lineHeight: 0.94
    letterSpacing: "-0.038em"
  headline:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(40px, 5vw, 64px)"
    fontWeight: 900
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  page-title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(38px, 4.5vw, 54px)"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  lede:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 800
    lineHeight: 1.3
  number:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontWeight: 900
    fontFeature: "\"tnum\" 1, \"lnum\" 1"
  patro-date:
    fontFamily: "Mukta, Schibsted Grotesk, Noto Sans Devanagari, sans-serif"
    fontSize: "31px"
    fontWeight: 800
    lineHeight: 1
  patro-month:
    fontFamily: "Mukta, Schibsted Grotesk, Noto Sans Devanagari, sans-serif"
    fontSize: "34px"
    fontWeight: 800
    lineHeight: 1
rounded:
  leaf: "4px"
  sheet: "6px"
  answer: "8px"
  button: "10px"
  pill: "999px"
spacing:
  gutter-phone: "16px"
  gutter-tablet: "28px"
  gutter-desktop: "48px"
  shell-max: "1280px"
  rhythm: "clamp(76px, 10vw, 136px)"
  section-head-to-body: "56px"
components:
  button-red:
    backgroundColor: "{colors.patro-red}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "0 28px"
    height: "58px"
  button-red-hover:
    backgroundColor: "{colors.patro-red-hover}"
    textColor: "{colors.paper}"
  button-red-disabled:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.muted}"
  button-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "0 24px"
    height: "48px"
  button-paper-hover:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "40px"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
  header-band:
    backgroundColor: "{colors.ochre}"
    textColor: "{colors.ochre-ink}"
    height: "86px"
  calendar-sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
  ruled-panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
    padding: "28px"
  answer-option:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.answer}"
    padding: "12px 56px 12px 12px"
    height: "56px"
  answer-option-picked:
    backgroundColor: "{colors.blue-soft}"
    textColor: "{colors.ink}"
  answer-option-right:
    backgroundColor: "{colors.green-soft}"
    textColor: "{colors.ink}"
  answer-option-wrong:
    backgroundColor: "{colors.red-soft}"
    textColor: "{colors.ink}"
  get-app-band:
    backgroundColor: "{colors.patro-red}"
    textColor: "{colors.paper}"
---

# Design System: Sandipani (website)

## Overview

**Creative North Star: "The Patro"**

The site is a Nepali bank wall calendar. Sandipani plans every day back from a student's exam, so the page is printed like the patro on the family wall: white calendar paper, a flat ochre header band punched with a row of holes, black type, Saturdays and holidays in patro red, today ringed in blue, Sprint checks as ochre diamonds, and one red ballpoint that circles the exam day and marks answers. Everything a student sees is something a patro would carry, or something a student would draw on one with a pen.

The world is light, printed and tactile, never glossy. Depth comes from paper on a wall: the hung hero sheet and the inner-page sheets cast a soft, warm fall of shadow onto the limewashed wall, and pressables lift gently off the paper on blurred shadows. Type is heavy and tight in English and bold Devanagari for the calendar itself, so headlines read like a printer's display line and the dates read like a real patro. Density is generous: one measured section rhythm, wide gutters, two-column spreads on desktop that stack to one column at 360px.

Liveliness comes from the calendar's own behaviour, not decoration: the page flips to your exam's month, the pen draws its circle, the daily box floats and bursts, flash cards tear off a pad. All of it stops under reduced motion, and the heavy parts (screen recordings) fall back to stills on Save-Data and weak phones. The site deliberately does not wear the app's dusk purple, pink or Plus Jakarta Sans; it shares the app's facts, words and real screens, not its colours.

**Key Characteristics:**
- White calendar paper as the page ground; the warm wall shows only around hung sheets.
- Flat printed ochre header band with punched holes, carrying the logo and this month in Bikram Sambat.
- Black Schibsted Grotesk at weight 900 for headlines; Mukta ExtraBold for every Devanagari date, month and weekday.
- Patro semantics in colour: red for Saturdays, the exam and the main action; blue for today; ochre for checks.
- One red ballpoint, used sparingly, that draws itself in.
- Sections open on a 2px ink printed rule, never on an eyebrow label.

## Colors

A printed calendar's inks on white stock: black, patro red, today blue and ochre, with a warm limewash wall behind.

### Primary
- **Patro Red** (#e03131): the main action (the red button and the get-app band), Saturday and exam numerals, the weekday "शनि". White on it reads 4.51:1, so it carries only bold 17px+ labels. Hover deepens to **Pressed Red** (#d02a2a).
- **Red Ink for text** (#c92a2a): every small red word (topic names, mode facts, list markers, Devanagari month names in grid cells). 5.46:1 on paper, 4.78:1 on Red Wash.
- **Deep Red** (#9e1d1d): only inside the red button's shadow.
- **Red Wash** (#fdecec): a wrong answer's fill and the Premium column of the price table (at 50%).

### Secondary
- **Today Blue** (#1c4e9c): today's ring and numeral, the picked answer, the current rank, links in read pages, the focus ring. 7.2:1 on **Blue Wash** (#eef3fc), which fills today's cell and the current rank row.

### Tertiary
- **Ochre** (#d9a441): the header band, check diamonds on the patro, quest credit pills, the theme colour. Text on it is always **Ochre Ink** (#3a2400, 6.52:1). **Ochre Text** (#8a5a00) sets check labels on white (5.93:1). **Ochre Light** (#f0d283) is the text selection and the gift box bow; **Ochre Shade** (#b9822a) outlines the bow.
- **Ledger Green** (#1f7a4d) on **Green Wash** (#e8f5ee): a right answer, plan ticks in the price table, "Knew it" stamps. 4.74:1 on its wash.

### Pen
- **Ballpoint Red** (#d42222): stroke colour of every pen mark, never a fill and never text.

### Neutral
- **Calendar Paper** (#ffffff): the page ground and every sheet.
- **Back of the Sheet** (#f8f6f1): explanation panels, the price table's foot, past days in the patro, hover on paper buttons.
- **Limewash Wall** (#f1ede4): only behind the hung hero sheet and around inner-page sheets.
- **Printer's Black** (#121212): headings, numerals, the 1.5px outlines of panels and buttons, the 2px section rules, the selected chip.
- **Body Ink** (#3b3b3b): running text and ledes.
- **Pencil Grey** (#666666): meta lines and captions; 5.74:1 on paper, 4.91:1 on the wall, so captions may sit on the wall.
- **Grid Hairline** (#e7e1d4): date grid lines, table rows, sheet edges. **Darker Hairline** (#d8d0bf): unselected chip outlines, punched-hole shading on leaves.

### Named Rules
**The Patro Semantics Rule.** Red means Saturday, the exam, or the one action to take; blue means today or your current choice; ochre means a check or a reward. Never swap them for decoration.

**The White Paper Rule.** The page ground is white calendar paper. The Limewash Wall shows only where a sheet hangs on it (the hero sheet and inner-page sheets); sections below the hero sit on paper, not wall.

**The 4.5 Rule.** Every text pairing is 4.5:1 or better on the surface it sits on. Use Red Ink for small red words, Ochre Text for ochre words on white, and Ochre Ink on the band; raw Patro Red and raw Ochre are not text colours on white.

## Typography

**Display Font:** Schibsted Grotesk (variable, 400–900, self-hosted Latin subset; fallback ui-sans-serif, system-ui)
**Body Font:** Schibsted Grotesk
**Devanagari Font:** Mukta ExtraBold 800 (self-hosted Devanagari subset; fallback Noto Sans Devanagari)

**Character:** A heavy, tightly tracked grotesk set like a printer's display line, beside the bold rounded Devanagari of a real patro. English carries the argument; Devanagari carries the calendar.

### Hierarchy
- **Display** (900, 46px phone → 68px tablet → 88px wide, line-height 0.94, -0.038em): the home hero headline only.
- **Headline** (900, 40 → 54 → 64px, line-height 0.98, -0.035em, max 16ch): every home section heading, standing alone over its printed rule.
- **Page title** (900, 38 → 54px, line-height 1.02, -0.035em): inner pages' h1 inside PageShell.
- **Title** (900, 22–38px, line-height 1–1.15, -0.015 to -0.03em): card and panel headings (rank name, plan name, mode name at 34–44px).
- **Body** (400, 17px, line-height 1.55–1.65, 46–68ch): running text; read pages use 17px/1.65 at 68ch.
- **Lede** (400, 18–19.5px, line-height 1.55, 34–52em): hero lede and section intros beside the heading.
- **Label** (700–800, 14–16px): meta lines, button labels, chip labels, captions in Pencil Grey or Red Ink. Sentence case, no tracking, never uppercase.
- **Patro date** (Mukta 800, 21px phone / 31px wide, line-height 1): Bikram Sambat day numerals in the grid; the English date sits small (12px, 700, Pencil Grey) in the cell's corner.
- **Patro month** (Mukta 800, 28–34px; 24–28px in the header band): the BS month span above the grid and "मंसिर २०८३" in the band.

### Named Rules
**The Two Scripts Rule.** Devanagari (Mukta ExtraBold, `lang="ne"`) is for patro dates, month and weekday names, and "आज". Everything else is Schibsted Grotesk. Bikram Sambat dates always come from `src/lib/bs-date.ts`, never hand-written.

**The Pure Number Rule.** Tabular lining figures apply only to pure numbers that count or tick (Elo, timers, scores, "P5", step digits in circles). Never to prose with commas or words around the figure.

**The No Kicker Rule.** No eyebrow or kicker label above a heading. A meta line (paper, date, "Your rank") goes under the heading or beside it.

## Layout

One shell: full width to 1280px, side gutters of 16px (phone), 28px (≥640px) and 48px (≥1024px). Every home section uses the same vertical rhythm (`clamp(76px, 10vw, 136px)` top and bottom) and opens with a 2px Printer's Black rule, then a two-column head on wide screens (headline 1.15fr, intro 1fr, bottom-aligned, 64px gap) and the body 40–56px below.

The hero is one calendar sheet hung on the wall: left column the promise (headline, lede, CTA, trial line, the torn today leaf), right column the patro (exam chips, month span, weekday row, 5–6 week date grid, the plan sentence), split 1fr / 1.2fr with a hairline between. On phones a compact patro page (38px cells) sits right under the headline so today and the circled exam make the first screen, and the full grid follows.

Content spreads are asymmetric two-column grids on desktop (roughly 0.8–1.2fr pairs, 48–80px gaps) and stack to one column below 1024px. Inner pages hang one sheet on the wall; long pages put a sticky contents list (230px, left ink rule) beside the text, and others may put a 320px aside on the right. Everything holds at 360px wide.

## Elevation & Depth

Paper on a wall, lit softly from above. Depth is ambient and warm (shadows tinted with Ochre Ink, rgb 58 36 0), never hard. Sheets sit on a 1px hairline ring plus a long soft fall; pressables lift on blurred shadows and settle into a tighter one when pressed (2px down). Flat outlined panels (1.5px ink border) carry no shadow at all.

### Shadow Vocabulary
- **Sheet** (`box-shadow: 0 0 0 1px #e7e1d4, 0 1px 0 rgb(18 18 18 / 0.04), 0 22px 44px -24px rgb(58 36 0 / 0.32)`): calendar sheets, the question slip, the price table, the rank list.
- **Lift** (`box-shadow: 0 30px 60px -30px rgb(58 36 0 / 0.45)`): a sheet pulled forward.
- **Press, red** (`box-shadow: 0 3px 8px -2px rgb(158 29 29 / 0.45), 0 14px 26px -14px rgb(158 29 29 / 0.6)`; pressed `0 1px 3px rgb(158 29 29 / 0.45)`): the red button.
- **Press, paper** (`box-shadow: 0 2px 6px -1px rgb(18 18 18 / 0.2), 0 10px 20px -12px rgb(18 18 18 / 0.32)`; pressed `0 1px 2px rgb(18 18 18 / 0.25)`): paper buttons, idle answer options, the mobile contents disclosure.
- **Phone** (`box-shadow: 0 2px 0 rgb(255 255 255 / 0.08) inset, 0 34px 60px -30px rgb(18 18 18 / 0.65), 0 10px 20px -12px rgb(18 18 18 / 0.35)`): the ink phone holding app screens.

### Named Rules
**The Soft Press Rule.** Pressables use soft blurred shadows (Press red, Press paper) and sink 2px on press. Never a hard zero-blur offset lip.

**The Hung Sheet Rule.** Only a sheet hung on the wall (and the leaves, pads and phone placed on it) casts a long fall; outlined panels on paper stay flat.

## Shapes

Printed stock with barely softened corners: torn leaves and slips 4px, sheets and outlined panels 6px, answer options and fields 8px, buttons 10px, chips and progress tracks fully round. Borders are ink: 1.5px around panels, buttons, answers and fields; 2px for section rules, the patro's month rule and table heads; 1px hairlines for grids and rows. Circular marks carry meaning: hollow ring for a practice day, filled dot for today, a 45° rotated square (diamond) for a check, a star for the exam. Leaves and pads show a row of small punched dots along their top edge; placed leaves tilt 1.5–1.6° off true.

## Components

### Buttons
Printed, firm, pressable.
- **Shape:** gently squared (10px).
- **Red (primary):** Patro Red with white 800-weight label, 52–58px tall, 24–28px side padding, optional trailing chevron; one per view. Hover: Pressed Red and 1px lift. Active: 2px down onto Press red, pressed. Disabled: Back of the Sheet with Pencil Grey label, a 1.5px Darker Hairline inset outline, no shadow.
- **Paper (secondary):** white with a 1.5px ink border, 700 label, Press paper shadow; hover fills Back of the Sheet. On the red band it inverts to a white border with Red Ink text. Disabled goes to 35% and flat. Square 44px variants carry the patro's ‹ › page arrows.
- **Text link action:** 800 weight ink with a 2px underline at 6px offset, turning Today Blue on hover ("See how it works").
- **Wording:** the primary CTA follows `site.download.available`: "Get Sandipani for Android" when the APK is live, "Get it first on Android" (and "Tell me when it's out") until then.
- **Focus:** a 2.5px Today Blue outline at 3px offset on every focusable element.

### Chips
- **Style:** fully round, 40px tall (36px on wide patro), 1.5px Darker Hairline outline, white, 15px 700 Body Ink.
- **State:** hover darkens the outline to ink; selected (`aria-pressed`/`aria-selected`) fills Printer's Black with white text. Used for exam-date shortcuts and level/paper choices.

### Cards / Containers
- **Calendar sheet:** white, 6px, Sheet shadow, used for anything hung or laid as paper (hero, question slip, price table, rank list, daily box stage).
- **Ruled panel:** white, 6px, 1.5px ink border, no shadow, 20–32px padding (scoreboard, quests, mastery, mobile patro).
- **Back panel:** Back of the Sheet, 6px, no border: the answer explanation, the price table foot. A key point gets a 2px red left rule.

### Inputs / Fields
- **Style:** 48px tall, 8px, 1.5px ink border, white, 16px 600 ink, Pencil Grey placeholder, optional leading icon.
- **Focus:** the Today Blue 2px outline. Caret and native accents (range sliders, date pickers) are Patro Red.

### Navigation
- **Header band:** flat Ochre, 76px (phone) / 86px tall, rounded 6px at the top of the sheet, a 2px Ochre Ink rule (60%) under it, a row of punched holes (wall showing through, 20px pitch) along its top edge. Left: the logo, 38px tall (44px from 640px). Right: links in 15.5px 700 Ochre Ink (underline on hover), this month in Bikram Sambat (Mukta, 24–28px), and a paper "Get the app" button with an Ochre Ink border. Below 1024px the links fold into a menu; below 400px the button hides.
- **Footer:** a 3px Patro Red top rule on paper, the logo (48px tall), tagline and support email; links in two columns (min 44px tall); the not-affiliated-with-ICAN line in small print.

### The Patro (signature)
A date grid of whole weeks starting Sunday, hairline cells (56px phone / 80px wide). Each cell: the BS numeral large (Mukta), the English date small at top-right, the BS month name in Red Ink where a month begins, and a plan mark at the foot (ring + "20 min", ochre diamond + "Check"/"Final check"/"Mastery check" in Ochre Text, star + "Exam" in Red Ink). Saturday numerals are red; past days fade on Back of the Sheet; today is Blue Wash inside a 2px blue ring inset 3px. The exam numeral is circled by the pen. Above it: exam chips ("Exam in 14/30/45/60/90 days", "Pick a date"), the month span in Devanagari with its English line, ‹ › page buttons, and a 2px ink rule. The plan follows the app's own Sprint rules.

### Red Ballpoint
SVG strokes in Ballpoint Red, round caps, non-scaling stroke 3–5px, a slightly open hand-drawn loop or tick that traces itself in once (`pen-draw`, 520–900ms). Reserved for: "circled." in the hero, the exam day, the tick / cross / ring on a checked answer, NPR 999 on the price table (drawn static), the active mode's underline, and ticks on ranks already passed.

### Tear-off leaves
Today's leaf (hero) and the flash-card pad: white leaves on 4px corners with a punched-dot row along the top, slightly tilted, stacked sheets peeking below; cards turn with a 3D flip and tear away by swipe or buttons, stamped "Knew it" (green) or "Not yet" (red) in a tilted 3px-bordered box.

### Phone
An ink body (aspect 390 × 844, corners 17%/8%) with side buttons, holding the app's real screens or recordings. Recordings load only near view, play while visible, and fall back to their still posters under reduced motion, Save-Data, 2G, ≤2 GB memory or ≤2 cores.

### Logo
The owner's logo (2026-11-22): a yantra (a stepped frame, two purple circles, eight lotus petals, a ringed disc, an interlaced pink star, a peach triangle and a dot) beside "Sandipani" in a heavy geometric sans. It replaced the calendar-leaf wordmark. The files in `public/brand/` (`sandipani-logo.png` for light grounds, `sandipani-logo-on-dark.png` for dark) are the owner's PNGs trimmed and sized by the app's `scripts/brand/make-brand-images.mjs`, which also writes `src/app/icon.svg` (the yantra's heart on a night-blue tile, legible at 16px) and `apple-icon.png`. Use the files as they are: no recolouring, no redrawing, no Devanagari line under it.

### Motion
Rich but tasteful (the owner, 2026-11-22): scroll-linked motion you can feel, nothing looping that doesn't need to, no pinned scenes or smooth-scroll library.

**The gate.**
- A few lines in the page head (`MOTION_GATE`, src/lib/motion.ts) decide before the first paint: `<html data-motion="rich">` only without reduced motion, Save-Data, 2G, ≤2 GB memory or ≤2 cores; otherwise `"off"`.
- Hidden or offset states exist only under `[data-motion='rich']`, and scroll-linked ones also only inside `@supports (animation-timeline: view())`. Without JavaScript, on weak phones and under reduced motion, the page is complete and still.
- On "off", cross-page view transitions are skipped (`pageswap`/`pagereveal`).

**Easing.**
- Everyday motion uses `cubic-bezier(0.23, 1, 0.32, 1)`: 140ms presses, 300–420ms rises.
- `--ease-spring` (`cubic-bezier(0.34, 1.56, 0.64, 1)`) is only for wins and the tear-off lift.
- Transform, opacity and clip-path only; never layout properties.

**The hero's one authored moment** runs once per visit, on the home page only (`data-intro="first"`, sessionStorage), in about 1.35s:
1. the header band drops in (420ms);
2. the headline settles up 0.18em (600ms). It is never clipped or faded, because it's the page's largest paint;
3. the lede and button rise (420ms at 300, 360 and 420ms);
4. the calendar days print in a diagonal wave (340ms each, at 200ms plus (row + column) × 18ms);
5. the pen circles "circled." (from 600ms);
6. the pen circles the exam day (from 900ms).

The "today" leaf tilts toward a real mouse pointer (values written on the leaf only).

**Scroll-linked (CSS, no JavaScript):**
- a 3px pen-red reading-progress line along the top (`scroll(root)`);
- each section's 2px rule draws left to right as it enters;
- the modes phone turns ±9° across the modes list (named timeline `--modes`), and its screens swap with a clip-path wipe;
- the rank gems light up from Coal upward on one shared timeline (`--ranks`). The names never dim;
- the tear-off pad fans in;
- the closing red band wipes up and its QR card swings in.

**GSAP, on demand:**
- GSAP core plus SplitText (about 31 KB gz), fetched after idle and only when the gate is rich, never in the first load.
- Headings marked `data-split` rise line by line out of a mask (0.6s, 0.06s stagger, `expo.out`) when they enter, then revert to plain text. The split waits for fonts and re-splits on resize.
- Headings already on screen are left alone.

**Drawn once on view:** pen marks marked `data-pen-on-view` (the circle round NPR 999) draw themselves once at 50% visible, never scrubbed.

**State changes:**
- Switching level slides only the level's section, like a phone's paged view (the owner's choice, 2026-11-24, after a tilt-and-fade and then a 3D page turn were both turned down): the tabs and search stay still; inside the section's frame (`.page-stack`, clipped) the old level slides out (`.page-out`) as the new one slides in beside it (`.page-in`), left going forward through the levels and right going back, 440 ms on the iOS curve. The new level is the live panel from the tap; the section eases to its height afterwards. Rich-motion gate only.
- Between pages, the header band holds still (`site-header`) while the sheet fades and rises.

**The world's other moments:**
- the patro page flips down from its binding (rotateX -82° → 0, 620ms) when it turns to a later page;
- a right answer pops (380ms) and a wrong one shakes;
- the gift box floats, wiggles, and has gold sparkles twinkling around it, with a breathing shadow; it shakes on open, its lid flies, the pick springs in, with paper confetti for the win.

**Budgets (measured 2026-11-22):**
- Lighthouse mobile performance 93 and accessibility 100; LCP 3.1s on simulated slow 4G; CLS 0.
- A phone viewport at 6× CPU scrolls at a steady 17ms per frame.

## Do's and Don'ts

### Do:
- **Do** set the page ground in Calendar Paper (#ffffff) and show the Limewash Wall (#f1ede4) only behind the hung hero sheet and around inner-page sheets.
- **Do** print the header band in flat Ochre (#d9a441) with Ochre Ink (#3a2400) text and a row of punched holes along its top.
- **Do** open every home section on a 2px Printer's Black rule, with the heading standing alone and any meta line under it.
- **Do** keep Devanagari (Mukta ExtraBold) for patro dates, month and weekday names, and take every BS date from `src/lib/bs-date.ts`.
- **Do** use tabular figures (`num`) only on pure numbers.
- **Do** reserve the red ballpoint for its listed marks: "circled." in the hero, the exam day, ticks and crosses on a checked answer, NPR 999, the active mode underline, passed ranks.
- **Do** give pressables the soft Press red / Press paper shadows and a 2px sink on press.
- **Do** keep every text pairing at 4.5:1 or better, using Red Ink (#c92a2a) and Ochre Text (#8a5a00) for small coloured words.
- **Do** turn every animation off under reduced motion, and let screen recordings fall back to posters on Save-Data and weak phones.
- **Do** gate any new hidden or offset state behind `[data-motion='rich']` (and `@supports` for scroll-linked ones), so the still page is always complete.
- **Do** keep the page's largest paint (the hero headline) painted from the first frame; animate it with transform only.
- **Do** word the main CTA from `site.download.available`.

### Don't:
- **Don't** put an eyebrow or kicker label above a heading.
- **Don't** give the header band a foil shine, gradient or imitation wire binding; it is flat printed ink with punched holes.
- **Don't** use hard zero-blur offset shadows (lips) on any pressable.
- **Don't** use the pen as decoration, a fill or a text colour, or add pen marks beyond the reserved set.
- **Don't** apply tabular figures to prose with commas or words.
- **Don't** set English in Mukta or Devanagari in Schibsted Grotesk.
- **Don't** wear the app's palette or type (Dusk Purple, Warm Pink, Deep Night Blue, Plus Jakarta Sans) on the site.
- **Don't** use raw Patro Red (#e03131) or raw Ochre (#d9a441) for small text on white.
