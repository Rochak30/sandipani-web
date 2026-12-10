// Drives the app's web build as a sample student. node play.mjs <script.json>
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import WebSocket from '/Users/mac/sandipani/node_modules/ws/index.js';

const HERE = path.dirname(new URL(import.meta.url).pathname);
const dir = path.join(HERE, 'appweb');
const plan = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const outdir = path.join(HERE, plan.out ?? 'appshots');
mkdirSync(outdir, { recursive: true });
const ANSWERS = JSON.parse(readFileSync(path.join(HERE, 'answers-by-options.json'), 'utf8'));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.ttf': 'font/ttf', '.json': 'application/json', '.wav': 'audio/wav', '.ico': 'image/x-icon' };
const server = createServer((req, res) => {
  const p = decodeURIComponent(req.url.split('?')[0]);
  const c = [p, p + '.html', path.join(p, 'index.html')];
  const dyn = p.match(/^\/(subject|topic|sprint)\/[^/]+$/);
  if (dyn) c.push(`/${dyn[1]}/[id].html`);
  c.push('/index.html');
  for (const x of c) { const f = path.join(dir, x); if (existsSync(f) && statSync(f).isFile()) { res.writeHead(200, { 'content-type': TYPES[path.extname(f)] ?? 'application/octet-stream' }); res.end(readFileSync(f)); return; } }
  res.writeHead(404); res.end();
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}`;
const PORT = 9333 + Math.floor(Math.random() * 500);
const profileDir = path.join(HERE, plan.profile ?? 'play-profile');
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profileDir}`, '--no-first-run', '--hide-scrollbars', '--autoplay-policy=no-user-gesture-required', '--mute-audio', 'about:blank']);
let v; for (let i = 0; i < 50 && !v; i++) { await new Promise((r) => setTimeout(r, 200)); v = await fetch(`http://127.0.0.1:${PORT}/json/version`).then((r) => r.json()).catch(() => null); }
const ws = new WebSocket(v.webSocketDebuggerUrl); await new Promise((r) => ws.on('open', r));
let id = 0; const pend = new Map(); const logs = [];
ws.on('message', (m) => { const x = JSON.parse(m); if (x.id && pend.has(x.id)) { pend.get(x.id)(x); pend.delete(x.id); } else if (x.method === 'Runtime.exceptionThrown') logs.push('exception: ' + (x.params.exceptionDetails.exception?.description ?? x.params.exceptionDetails.text).slice(0, 300)); else if (x.method === 'Runtime.consoleAPICalled' && x.params.type === 'error') logs.push('error: ' + x.params.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 200)); });
const send = (method, params = {}, sessionId) => new Promise((res, rej) => { const n = ++id; pend.set(n, (x) => (x.error ? rej(new Error(method + ': ' + x.error.message)) : res(x.result))); ws.send(JSON.stringify({ id: n, method, params, sessionId })); });
const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
const s = (m, p) => send(m, p, sessionId);
await s('Page.enable'); await s('Runtime.enable');
const W = plan.width ?? 390, H = plan.height ?? 844;
await s('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 2, mobile: true });
await s('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: plan.theme ?? 'light' }, { name: 'prefers-reduced-motion', value: plan.motion ? 'no-preference' : 'reduce' }] });
// A clock the plan can move: whole days back (__dayoff) and a speed-up (__speed) so short runs read as real study time.
await s('Page.addScriptToEvaluateOnNewDocument', { source: `(() => { const R = Date; const off = Number(localStorage.getItem('__dayoff') || 0) * 86400000 + Number(localStorage.getItem('__houroff') || 0) * 3600000; const sp = Number(localStorage.getItem('__speed') || 1); const t0 = R.now(); const now = () => t0 + (R.now() - t0) * sp + off; class D extends R { constructor(...a) { if (a.length === 0) super(now()); else super(...a); } static now() { return now(); } } window.Date = D; })();` });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const evaluate = async (expr) => { const r = await s('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) console.log('  ! eval error:', (r.exceptionDetails.exception?.description ?? r.exceptionDetails.text).slice(0, 300)); return r.result.value; };
const CLICK = `(want, exact) => { const all = [...document.querySelectorAll('[role=button],button,a,[tabindex],[role=tab],[role=switch],[role=radio]')]; const t = (e) => (e.innerText || e.getAttribute('aria-label') || '').trim(); const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; }; let el = exact ? all.findLast((e) => t(e) === want && vis(e)) : (all.findLast((e) => t(e).startsWith(want) && vis(e)) || all.findLast((e) => t(e).includes(want) && vis(e))); if (!el) return false; el.scrollIntoView({ block: 'center' }); const r = el.getBoundingClientRect(); const o = { bubbles: true, cancelable: true, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2, pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0, buttons: 1 }; el.dispatchEvent(new PointerEvent('pointerdown', o)); el.dispatchEvent(new MouseEvent('mousedown', o)); el.dispatchEvent(new PointerEvent('pointerup', { ...o, buttons: 0 })); el.dispatchEvent(new MouseEvent('mouseup', { ...o, buttons: 0 })); el.dispatchEvent(new MouseEvent('click', { ...o, buttons: 0 })); return true; }`;
const click = async (want, exact = false) => { const ok = await evaluate(`(${CLICK})(${JSON.stringify(want)}, ${exact})`); if (!ok) console.log('  ! no button', want); await sleep(plan.clickWait ?? 900); return ok; };
let rec = null;
ws.on('message', (m) => { const x = JSON.parse(m); if (x.method === 'Page.screencastFrame' && rec) { rec.frames.push({ data: x.params.data, t: x.params.metadata.timestamp }); send('Page.screencastFrameAck', { sessionId: x.params.sessionId }, sessionId).catch(() => {}); } });
const recStart = async (name) => { rec = { name, frames: [] }; await s('Page.startScreencast', { format: 'jpeg', quality: 90, maxWidth: W * 2, maxHeight: H * 2, everyNthFrame: 1 }); console.log('  rec start', name); };
const recStop = async () => {
  await s('Page.stopScreencast'); const r = rec; rec = null; if (!r || r.frames.length < 2) { console.log('  ! no frames'); return; }
  const fdir = path.join(outdir, r.name + '-frames'); mkdirSync(fdir, { recursive: true });
  let list = 'ffconcat version 1.0\n';
  r.frames.forEach((f, i) => { const fn = path.join(fdir, String(i).padStart(5, '0') + '.jpg'); writeFileSync(fn, Buffer.from(f.data, 'base64')); const next = r.frames[i + 1]; const d = next ? Math.max(0.001, next.t - f.t) : 0.6; list += `file '${fn}'\nduration ${d.toFixed(4)}\n`; });
  list += `file '${path.join(fdir, String(r.frames.length - 1).padStart(5, '0') + '.jpg')}'\n`;
  writeFileSync(path.join(fdir, 'list.ffconcat'), list);
  console.log('  rec stop', r.name, r.frames.length, 'frames,', (r.frames.at(-1).t - r.frames[0].t).toFixed(2), 's');
};
const shot = async (name) => { const { data } = await s('Page.captureScreenshot', { format: 'png' }); writeFileSync(path.join(outdir, name + '.png'), Buffer.from(data, 'base64')); console.log('  shot', name); };
const buttons = async () => evaluate(`[...document.querySelectorAll('[role=button],button,a,[tabindex]')].map((e) => (e.innerText || e.getAttribute('aria-label') || '').trim().replace(/\\s+/g, ' ').slice(0, 50)).filter(Boolean)`);
// Answer the question on screen: right unless told to miss it.
const answer = async (miss) => {
  const r = await evaluate(`(() => {
    const A = ${JSON.stringify(ANSWERS)};
    const norm = (t) => String(t).replace(/\\s+/g, ' ').trim();
    const vis = (e) => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0; };
    const opts = [...document.querySelectorAll('[role=button]')].filter((e) => vis(e) && /^[A-D]\\s/.test((e.innerText || '').trim()));
    const text = (e) => norm(e.innerText.trim().replace(/^[A-D]\\s+/, ''));
    if (opts.length < 2) return 'no options on screen';
    const key = opts.map(text).sort().join('|');
    const cands = A[key];
    if (!cands) return 'options not in map: ' + key.slice(0, 120);
    const body = norm(document.body.innerText);
    const hit = cands.length === 1 ? cands[0] : (cands.find((c) => body.includes(c[0])) ?? cands[0]);
    const right = hit[1];
    const norm2 = text;
    const el = ${miss} ? opts.find((e) => norm2(e) !== right) : opts.find((e) => norm2(e) === right);
    if (!el) return 'option not found: ' + right + ' among ' + opts.map(norm2).join(' / ');
    const b = el.getBoundingClientRect();
    const o = { bubbles: true, cancelable: true, clientX: b.x + b.width / 2, clientY: b.y + b.height / 2, pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0, buttons: 1 };
    el.dispatchEvent(new PointerEvent('pointerdown', o)); el.dispatchEvent(new MouseEvent('mousedown', o)); el.dispatchEvent(new PointerEvent('pointerup', { ...o, buttons: 0 })); el.dispatchEvent(new MouseEvent('mouseup', { ...o, buttons: 0 })); el.dispatchEvent(new MouseEvent('click', { ...o, buttons: 0 }));
    return 'ok';
  })()`);
  if (r !== 'ok') console.log('  ! answer', r);
  await sleep(plan.pickWait ?? 450);
  if (r === 'ok') await click('Check', true);
  await sleep(700);
  return r === 'ok';
};
for (const step of plan.steps) {
  const [kind, ...rest] = Array.isArray(step) ? step : [step];
  if (kind === 'seed') { await s('Page.navigate', { url: BASE + '/favicon.ico' }); await sleep(500); await evaluate(`(() => { localStorage.clear(); const o = ${JSON.stringify(rest[0])}; for (const [k, v] of Object.entries(o)) localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); return true; })()`); }
  else if (kind === 'dump') { const d = await evaluate(`JSON.stringify(Object.fromEntries(Object.keys(localStorage).map((k) => [k, localStorage.getItem(k)])))`); writeFileSync(path.join(HERE, rest[0]), d); console.log('  dumped', d.length); }
  else if (kind === 'seedfile') { await s('Page.navigate', { url: BASE + '/favicon.ico' }); await sleep(500); const d = readFileSync(path.join(HERE, rest[0]), 'utf8'); await evaluate(`(() => { localStorage.clear(); const o = ${d}; for (const [k, v] of Object.entries(o)) localStorage.setItem(k, v); return true; })()`); }
  else if (kind === 'clock') await evaluate(`(() => { localStorage.setItem('__dayoff', ${JSON.stringify(String(rest[0]))}); localStorage.setItem('__speed', ${JSON.stringify(String(rest[1] ?? 1))}); localStorage.setItem('__houroff', ${JSON.stringify(String(rest[2] ?? 0))}); return 1; })()`);
  else if (kind === 'go') { await s('Page.navigate', { url: BASE + rest[0] }); await sleep(rest[1] ?? 3000); }
  else if (kind === 'click') await click(rest[0], rest[1] ?? false);
  else if (kind === 'session') {
    const [subject, topic, mode, n, misses = []] = rest;
    await click('Practice', true); await click(subject); await click(topic); await click(mode); await sleep(1500);
    for (let i = 0; i < n; i++) { await answer(misses.includes(i)); await sleep(400); if (!(await click('Continue', true))) await click('Finish session', true); }
    await sleep(1500);
    const txt = await evaluate('document.body.innerText');
    if (txt.includes('See full results')) await click('See full results');
    await sleep(800);
    if (!plan.keepPromotion && (await evaluate('document.body.innerText')).match(/You reached|PROMOTED|Promoted|promoted|New rank/)) await click('Continue', true);
    await sleep(1200);
  }
  else if (kind === 'answer') { for (let i = 0; i < rest[0]; i++) { const miss = (rest[1] ?? []).includes(i); await answer(miss); await sleep(rest[2] ?? 500); if (!(await click('Continue', true))) await click('See results'); } }
  else if (kind === 'answer1') await answer(rest[0] === 'miss');
  else if (kind === 'wait') await sleep(rest[0]);
  else if (kind === 'shot') await shot(rest[0]);
  else if (kind === 'rec') await recStart(rest[0]);
  else if (kind === 'recstop') await recStop();
  else if (kind === 'buttons') console.log('  buttons:', JSON.stringify(await buttons()));
  else if (kind === 'text') console.log('  text:', (await evaluate('document.body.innerText')).slice(0, rest[0] ?? 1500).replace(/\n+/g, ' | '));
  else if (kind === 'eval') console.log('  eval:', await evaluate(rest[0]));
  else if (kind === 'scroll') { await evaluate(`(() => { const els = [...document.querySelectorAll('div')].filter((d) => d.scrollHeight > d.clientHeight + 20 && getComputedStyle(d).overflowY !== 'visible'); const el = els.sort((a, b) => b.scrollHeight - a.scrollHeight)[0]; if (el) el.scrollBy(0, ${Number(rest[0])}); else window.scrollBy(0, ${Number(rest[0])}); return !!el; })()`); await sleep(600); }
  else if (kind === 'state') console.log('  state:', (await evaluate(`localStorage.getItem('sandipani-progress-v2')`))?.slice(0, rest[0] ?? 600));
  console.log('step', kind, rest.length ? JSON.stringify(rest).slice(0, 60) : '');
}
if (logs.length) console.log('CONSOLE:\n' + [...new Set(logs)].slice(0, 15).join('\n'));
chrome.kill(); server.close(); process.exit(0);
