'use client';

import { useEffect } from 'react';
import { richMotion } from '@/lib/motion';

type Split = { lines: Element[]; revert: () => void };

/**
 * The few things CSS can't do, run once the page is up and only when the motion
 * gate says "rich":
 * - pen marks marked `data-pen-on-view` draw themselves once, when half seen
 *   (until then CSS keeps their stroke undrawn, only under the gate);
 * - headings marked `data-split` rise line by line out of a mask as they come
 *   into view (GSAP SplitText, fetched on idle; a heading already on screen when
 *   it loads is left alone, so nothing ever flashes or hides content).
 */
export function MotionRoot() {
  useEffect(() => {
    if (!richMotion()) return;
    let cancelled = false;
    const cleanups: (() => void)[] = [];

    // Pen marks: draw once, the first time they're half in view.
    const pens = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('pen-draw');
          pens.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );
    document.querySelectorAll('[data-pen-on-view]').forEach((el) => pens.observe(el));
    cleanups.push(() => pens.disconnect());

    // Headlines: SplitText, after the fonts have loaded so the lines are the real ones.
    const start = async () => {
      const [{ gsap }, { SplitText }] = await Promise.all([import('gsap'), import('gsap/SplitText')]);
      await document.fonts.ready;
      if (cancelled) return;
      gsap.registerPlugin(SplitText);
      const splits = new Map<Element, Split>();
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            io.unobserve(entry.target);
            const split = splits.get(entry.target);
            if (!split) continue;
            gsap.to(split.lines, {
              yPercent: 0,
              duration: 0.6,
              ease: 'expo.out',
              stagger: 0.06,
              onComplete: () => {
                split.revert();
                splits.delete(entry.target);
              },
            });
          }
        },
        { rootMargin: '0px 0px -12% 0px' }
      );
      for (const el of document.querySelectorAll<HTMLElement>('[data-split]')) {
        // Already on screen (or passed): leave it as it is.
        if (el.getBoundingClientRect().top < window.innerHeight) continue;
        const split = SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'split-line',
          autoSplit: true,
          // Re-split on resize or rotation, keeping the lines down until revealed.
          onSplit: (self: { lines: Element[] }) => {
            gsap.set(self.lines, { yPercent: 105 });
          },
        }) as unknown as Split;
        splits.set(el, split);
        io.observe(el);
      }
      cleanups.push(() => io.disconnect());
    };

    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(() => void start(), { timeout: 1500 });
    else setTimeout(() => void start(), 400);

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
