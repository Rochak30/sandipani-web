# Retaking the app screens and recordings

`public/media/app/` holds real screens (`*.webp`) and short recordings (`*.mp4` with a `*-poster.webp`) from the app. Headless Chrome played real sessions as a sample student ("Aarati Shrestha", CA Foundation) on a web build of the app, with NEW QB questions only. Each file has a `.json` note beside it saying where it came from.

To retake them (for example from the launch build):

1. **Build the app for the web from a copy**, so the running app isn't touched.
   - Copy `app.json`, `package*.json`, `tsconfig.json`, `expo-env.d.ts`, `assets` and `src` from `~/sandipani` into a scratch folder (e.g. `appcopy/`), and link `node_modules`.
   - Run `EXPO_NO_DOTENV=1 npx expo export --platform web --output-dir ../appweb`. `EXPO_NO_DOTENV=1` leaves the cloud keys out, so the build runs without sign-in.
2. **Write the answer list** the player uses: from `~/sandipani`, run `node <this folder>/answers-from-app.mjs`. It writes `answers-by-options.json`, which finds a question's right option by its four options.
3. **Play, in order** (from the folder holding `play.mjs`, `appweb/` and `answers-by-options.json`):
   - `node play.mjs plan-days.json` plays six days of Beat the Clock and saves `student-after-days.json`.
   - `node play.mjs plan-today.json` captures today's screens and the box, answer and results recordings.
   - `node play.mjs plan-more.json` captures flash cards, Insights and an exam.
   - `node play.mjs plan-modes.json` captures the Mistake Book, Beat the Clock, Heavyweight and Profile.
   - `node play.mjs plan-sprint.json` captures "Plan it for me" and the Sprint tab.
4. **Convert:**
   - Screens: `cwebp -q 82 -m 6 -resize 640 0 in.png -o public/media/app/name.webp`.
   - Recordings: each `rec` step leaves its frames and a `list.ffconcat`. Turn them into a loop with `ffmpeg -f concat -safe 0 -i list.ffconcat -vf "fps=30,scale=600:-2,format=yuv420p" -c:v libx264 -crf 27 -movflags +faststart -an name.mp4`.
   - Then update the alt text in `src/components/phone-shot.tsx` and `src/components/home/modes.tsx`.

How `play.mjs` works:
- It drives Chrome through its debugging port and borrows the `ws` package from `~/sandipani/node_modules`.
- It fakes the clock (`clock` steps), so a few minutes of play spread over several days.
- It answers the app's way: pick, then Check.
- `"motion": true` in a plan turns the app's animations on for recordings.

`cards-from-app.mjs` copies the eight flash cards in `src/data/flashcards.ts` from the app's deck.
