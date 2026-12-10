#!/usr/bin/env node
/**
 * Free artwork from FLUX.1 schnell (Apache 2.0) on Cloudflare Workers AI,
 * inside the owner's free daily allowance. No payments, ever: the script
 * keeps its own count of the day's spend and stops well before the allowance.
 *
 * Setup once:  sh scripts/art/setup-cloudflare.sh   (keeps the token outside the site)
 *
 * One image:
 *   node scripts/art/flux.mjs --prompt "…" --out public/media/art/hero-ridge [--steps 6] [--seed 7] [--quality 84] [--width 1600]
 * A batch (an array of { prompt, out, steps?, seed?, quality?, width? }):
 *   node scripts/art/flux.mjs --batch scripts/art/prompts/hero.json
 *
 * Each image is saved as WebP (cwebp) with a provenance note beside it
 * (<name>.webp.json: prompt, model, seed, steps, date), like public/screens/.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';

const MODEL = '@cf/black-forest-labs/flux-1-schnell';
const ENV = join(homedir(), '.config/sandipani/cloudflare.env');
const LEDGER = join(homedir(), '.config/sandipani/flux-usage.json');
/** Cloudflare's free allowance is 10,000 neurons a day (reset 00:00 UTC). We stop at 8,000. */
const DAILY_STOP = 8000;
/** flux-1-schnell's published rates: 4.8 neurons per 512×512 tile and 9.6 per step. */
const estimate = (steps) => 4 * 4.8 + steps * 9.6;

function args(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a.startsWith('--')) out[a.slice(2)] = argv[i + 1]?.startsWith('--') || argv[i + 1] === undefined ? true : argv[(i += 1)];
  }
  return out;
}

function credentials() {
  if (!existsSync(ENV)) {
    console.error(`No Cloudflare details yet. Run: sh scripts/art/setup-cloudflare.sh`);
    process.exit(2);
  }
  const env = Object.fromEntries(
    readFileSync(ENV, 'utf8')
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith('#') && l.includes('='))
      .map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)])
  );
  if (!env.CF_ACCOUNT_ID || !env.CF_AI_TOKEN) {
    console.error('The Cloudflare file is missing CF_ACCOUNT_ID or CF_AI_TOKEN. Run the setup again.');
    process.exit(2);
  }
  return env;
}

function ledger() {
  const day = new Date().toISOString().slice(0, 10);
  let data = {};
  try {
    data = JSON.parse(readFileSync(LEDGER, 'utf8'));
  } catch {}
  return {
    day,
    spent: data[day] ?? 0,
    add(n) {
      data = { [day]: (data[day] ?? 0) + n };
      writeFileSync(LEDGER, JSON.stringify(data, null, 1), { mode: 0o600 });
      this.spent = data[day];
    },
  };
}

async function generate(job, env, book) {
  const steps = Math.min(8, Math.max(1, Number(job.steps ?? 6)));
  const seed = Number(job.seed ?? Math.floor(Math.random() * 1e9));
  const cost = estimate(steps);
  if (book.spent + cost > DAILY_STOP) {
    console.error(`Stopping: today's estimated spend is ${Math.round(book.spent)} of the ${DAILY_STOP} we allow ourselves (free allowance 10,000, resets 00:00 UTC).`);
    process.exit(3);
  }
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/ai/run/${MODEL}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.CF_AI_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt: job.prompt, steps, seed }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || !body?.result?.image) {
    const why = body?.errors?.map((e) => `${e.code}: ${e.message}`).join('; ') || `HTTP ${res.status}`;
    throw new Error(`Cloudflare refused "${job.out}": ${why}`);
  }
  book.add(cost);

  const out = resolve(job.out.replace(/\.(webp|jpe?g|png)$/i, ''));
  mkdirSync(dirname(out), { recursive: true });
  const raw = join(tmpdir(), `flux-${process.pid}-${Date.now()}.jpg`);
  writeFileSync(raw, Buffer.from(body.result.image, 'base64'));
  const cw = ['-quiet', '-q', String(job.quality ?? 84), '-m', '6', '-sharp_yuv'];
  if (job.width) cw.push('-resize', String(job.width), '0');
  execFileSync('cwebp', [...cw, raw, '-o', `${out}.webp`]);
  if (job.keepJpeg) writeFileSync(`${out}.jpg`, readFileSync(raw));
  rmSync(raw, { force: true });
  writeFileSync(
    `${out}.webp.json`,
    JSON.stringify(
      {
        kind: 'generated',
        tool: 'Cloudflare Workers AI (free daily allowance)',
        model: MODEL,
        licence: 'FLUX.1 [schnell] is Apache-2.0; outputs may be used commercially',
        prompt: job.prompt,
        steps,
        seed,
        created: new Date().toISOString(),
      },
      null,
      2
    ) + '\n'
  );
  console.log(`✓ ${job.out}.webp  (seed ${seed}, ~${Math.round(cost)} neurons; today ~${Math.round(book.spent)})`);
}

const a = args(process.argv.slice(2));
const jobs = a.batch ? JSON.parse(readFileSync(a.batch, 'utf8')) : [{ prompt: a.prompt, out: a.out, steps: a.steps, seed: a.seed, quality: a.quality, width: a.width, keepJpeg: a.jpeg }];
if (!jobs.length || jobs.some((j) => !j.prompt || !j.out)) {
  console.error('Each image needs --prompt and --out (or a --batch file).');
  process.exit(1);
}
const env = credentials();
const book = ledger();
for (const job of jobs) {
  try {
    await generate(job, env, book);
  } catch (e) {
    console.error(String(e.message ?? e));
    process.exitCode = 1;
  }
}
