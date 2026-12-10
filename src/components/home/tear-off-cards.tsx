'use client';

import { useRef, useState } from 'react';
import { Icon } from '@/components/icon';
import { SAMPLE_CARDS } from '@/data/flashcards';
import { reducedMotion } from '@/lib/motion';

type Verdict = 'knew' | 'missed';

/**
 * The app's flash cards as a desk patro's tear-off pad: each leaf is a real card
 * from the app's deck. Tap (or Space) to turn it over; then swipe or drag it off
 * to the right if you knew it, to the left if not, or use the buttons (← and →
 * work too). Past a third of the way, or with a flick, the leaf tears away.
 */
export function TearOffCards() {
  const [index, setIndex] = useState(0);
  const [turned, setTurned] = useState(false);
  const [verdicts, setVerdicts] = useState<Verdict[]>([]);
  const [dx, setDx] = useState(0);
  const [leaving, setLeaving] = useState<Verdict | null>(null);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ x: number; t: number; id: number } | null>(null);
  const leaf = useRef<HTMLDivElement>(null);

  const done = index >= SAMPLE_CARDS.length;
  const card = SAMPLE_CARDS[index];
  const knew = verdicts.filter((v) => v === 'knew').length;

  const tear = (v: Verdict) => {
    if (!turned || leaving) return;
    setLeaving(v);
    const ms = reducedMotion() ? 0 : 380;
    window.setTimeout(() => {
      setVerdicts((all) => [...all, v]);
      setIndex((i) => i + 1);
      setTurned(false);
      setDx(0);
      setLeaving(null);
    }, ms);
  };

  const onDown = (e: React.PointerEvent) => {
    if (!turned || leaving) return;
    drag.current = { x: e.clientX, t: performance.now(), id: e.pointerId };
    setDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current || drag.current.id !== e.pointerId) return;
    setDx(e.clientX - drag.current.x);
  };
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    setDragging(false);
    if (!d) return;
    const width = leaf.current?.offsetWidth ?? 360;
    const moved = e.clientX - d.x;
    const speed = Math.abs(moved) / Math.max(1, performance.now() - d.t);
    if (Math.abs(moved) < 6) {
      setDx(0);
      return;
    }
    if (Math.abs(moved) > width * 0.33 || speed > 0.8) tear(moved > 0 ? 'knew' : 'missed');
    else setDx(0);
  };

  const restart = () => {
    setIndex(0);
    setVerdicts([]);
    setTurned(false);
    setDx(0);
  };

  const offset = leaving ? (leaving === 'knew' ? 1 : -1) * 640 : dx;
  const tilt = Math.max(-14, Math.min(14, offset / 22));
  const lean = Math.max(-1, Math.min(1, dx / 160));

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-16">
      <div className="mx-auto w-full max-w-[520px]">
        {/* The pad: a board, the glued gold strip, the leaves under the top one */}
        <div className="sr-fan relative pt-5">
          <div className="foil absolute inset-x-6 top-0 z-30 h-7 rounded-t-[6px] shadow-[0_4px_8px_-4px_rgb(58_36_0/0.5)]" aria-hidden="true" />
          <div className="absolute inset-x-2 top-5 bottom-[-14px] rounded-[6px] bg-[#7a6a52] shadow-[0_26px_50px_-26px_rgb(58_36_0/0.7)]" aria-hidden="true" />
          {[3, 2, 1].map((n) =>
            SAMPLE_CARDS.length - index - 1 >= n ? (
              <div key={n} className="absolute inset-x-3 top-6 rounded-[4px] bg-paper ring-1 ring-rule" style={{ bottom: `-${n * 4}px` }} aria-hidden="true" />
            ) : null
          )}

          {done ? (
            <div className="relative z-20 mx-3 mt-1 grid min-h-[340px] place-items-center rounded-[4px] bg-paper p-8 text-center ring-1 ring-rule sm:min-h-[380px]">
              <div>
                <p className="num text-[44px] leading-none font-black tracking-[-0.03em] text-ink">
                  {knew} of {SAMPLE_CARDS.length}
                </p>
                <p className="mt-2 text-[18px] font-extrabold text-ink">{knew === SAMPLE_CARDS.length ? 'You knew every one.' : 'cards you knew'}</p>
                <p className="mx-auto mt-3 max-w-[34ch] text-[16px] leading-relaxed text-ink-2">
                  In the app, the ones you didn&rsquo;t know come back first, and a card you know three times running is learned.
                </p>
                <button type="button" className="btn-paper mt-6 h-12 px-6 text-[16px]" onClick={restart}>
                  <Icon name="refresh" size={18} />
                  Go through them again
                </button>
              </div>
            </div>
          ) : card ? (
            <div
              ref={leaf}
              className="relative z-20 mx-3 mt-1 [perspective:1400px] select-none"
              style={{
                transform: `translateX(${offset}px) rotate(${tilt}deg)`,
                transition: dragging ? 'none' : `transform ${leaving ? 380 : 260}ms cubic-bezier(0.23,1,0.32,1), opacity 380ms`,
                opacity: leaving ? 0 : 1,
                touchAction: turned ? 'pan-y' : 'auto',
              }}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={() => {
                drag.current = null;
                setDragging(false);
                setDx(0);
              }}>
              <button
                key={card.id}
                type="button"
                className="leaf-lift relative block min-h-[340px] w-full cursor-pointer rounded-[4px] text-left sm:min-h-[380px]"
                aria-label={turned ? `Answer: ${card.back}` : `${card.front} Turn the card to see the answer.`}
                onClick={() => {
                  if (Math.abs(dx) < 6) setTurned((t) => !t);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') tear('knew');
                  if (e.key === 'ArrowLeft') tear('missed');
                }}>
                <div
                  className="relative min-h-[340px] w-full transition-transform duration-500 ease-(--ease-out-strong) [transform-style:preserve-3d] motion-reduce:transition-none sm:min-h-[380px]"
                  style={{ transform: turned ? 'rotateY(180deg)' : 'none' }}>
                  {/* Front: the prompt */}
                  <div className="absolute inset-0 flex flex-col rounded-[4px] bg-paper px-6 pt-8 pb-6 ring-1 ring-rule [backface-visibility:hidden] sm:px-8">
                    <span className="absolute inset-x-4 top-3 h-2 bg-[radial-gradient(circle,var(--rule-2)_1.8px,transparent_2.2px)] bg-[length:10px_8px] bg-repeat-x" aria-hidden="true" />
                    <div className="flex items-center justify-between gap-3">
                      <span className="truncate rounded-full bg-paper-2 px-3 py-1 text-[13.5px] font-extrabold text-ink-2 ring-1 ring-rule">{card.topic}</span>
                      <span className="num shrink-0 text-[14px] font-extrabold text-muted">
                        {index + 1} / {SAMPLE_CARDS.length}
                      </span>
                    </div>
                    <p className="my-auto py-6 text-center text-[24px] leading-[1.25] font-black tracking-[-0.015em] text-ink sm:text-[27px]">{card.front}</p>
                    <p className="flex items-center justify-center gap-2 text-[14.5px] font-bold text-muted">
                      <Icon name="refresh" size={16} />
                      Tap to turn it over
                    </p>
                  </div>
                  {/* Back: the answer, and where it is in the textbook */}
                  <div className="absolute inset-0 flex flex-col rounded-[4px] bg-paper px-6 pt-8 pb-6 ring-1 ring-blue [backface-visibility:hidden] [transform:rotateY(180deg)] sm:px-8">
                    <span className="absolute inset-x-4 top-3 h-2 bg-[radial-gradient(circle,var(--rule-2)_1.8px,transparent_2.2px)] bg-[length:10px_8px] bg-repeat-x" aria-hidden="true" />
                    <p className="text-[14px] font-extrabold text-blue">Answer</p>
                    <p className="my-auto py-5 text-[19px] leading-[1.5] font-semibold text-ink sm:text-[20px]">{card.back}</p>
                    <p className="flex items-center gap-2 text-[13.5px] font-bold text-muted">
                      <Icon name="book" size={15} />
                      {card.ref}
                    </p>
                  </div>
                </div>
                {/* The verdict the leaf is heading for */}
                <span
                  className="pointer-events-none absolute top-6 left-6 rotate-[-8deg] rounded-[6px] border-[3px] border-green px-3 py-1 text-[18px] font-black text-green"
                  style={{ opacity: Math.max(0, lean) }}
                  aria-hidden="true">
                  Knew it
                </span>
                <span
                  className="pointer-events-none absolute top-6 right-6 rotate-[8deg] rounded-[6px] border-[3px] border-red px-3 py-1 text-[18px] font-black text-red-text"
                  style={{ opacity: Math.max(0, -lean) }}
                  aria-hidden="true">
                  Not yet
                </span>
              </button>
            </div>
          ) : null}
        </div>

        {!done ? (
          <div className="mt-8 grid grid-cols-2 gap-3 px-3">
            <button type="button" className="btn-paper h-14 text-[16.5px]" disabled={!turned} onClick={() => tear('missed')}>
              <Icon name="refresh" size={18} />
              Not yet
            </button>
            <button type="button" className="btn-red h-14 text-[16.5px]" disabled={!turned} onClick={() => tear('knew')}>
              <Icon name="check" size={18} strokeWidth={2.8} />
              Knew it
            </button>
          </div>
        ) : null}
      </div>

      <div>
        <div className="flex gap-1.5" role="img" aria-label={`${knew} known, ${verdicts.length - knew} not yet`}>
          {SAMPLE_CARDS.map((_, i) => (
            <span key={i} className={`h-2.5 flex-1 rounded-full ${verdicts[i] === 'knew' ? 'bg-green' : verdicts[i] === 'missed' ? 'bg-red' : i === index ? 'bg-ink/60' : 'bg-rule'}`} />
          ))}
        </div>
        <ul className="mt-8 grid gap-5 text-[17px] leading-relaxed text-ink-2">
          <li className="flex gap-3">
            <Icon name="refresh" size={20} className="mt-0.5 shrink-0 text-blue" />
            <span>
              <strong className="font-extrabold text-ink">Turn it.</strong> Every card is the short, exact answer, with the textbook page to check it against.
            </span>
          </li>
          <li className="flex gap-3">
            <Icon name="check" size={20} className="mt-0.5 shrink-0 text-green" />
            <span>
              <strong className="font-extrabold text-ink">Sort it.</strong> Swipe right if you knew it, left if not. The ones you didn&rsquo;t know come back first.
            </span>
          </li>
          <li className="flex gap-3">
            <Icon name="star" size={20} className="mt-0.5 shrink-0 text-gold-text" />
            <span>
              <strong className="font-extrabold text-ink">Learn it.</strong> Know a card three times running and it&rsquo;s learned. Cards never cost your free questions.
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
