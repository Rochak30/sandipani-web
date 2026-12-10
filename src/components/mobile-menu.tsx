'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '@/components/icon';

/**
 * The header's links on phones, where they don't fit beside "Get the app": a
 * quiet menu button that opens a small panel under it. Escape, a tap outside
 * or choosing a link closes it.
 */
export function MobileMenu({ items }: { items: readonly { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const panel = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  return (
    <div ref={root} className="relative lg:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panel}
        aria-label={open ? 'Close menu' : 'Menu'}
        onClick={() => setOpen((o) => !o)}
        className="btn-paper size-11 border-gold-ink px-0">
        <Icon name={open ? 'x' : 'menu'} size={20} />
      </button>
      {open ? (
        <nav
          id={panel}
          aria-label="Menu"
          className="rise-in absolute top-[calc(100%+14px)] right-0 z-50 w-64 rounded-[10px] border-[1.5px] border-ink bg-paper p-2 shadow-[0_24px_48px_-20px_rgb(58_36_0/0.55)]">
          <ul>
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center justify-between rounded-md px-3.5 text-[16.5px] font-bold text-ink-2 transition-colors hover:bg-paper-2 hover:text-ink">
                  {item.label}
                  <Icon name="chevron-right" size={18} className="text-muted" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}
