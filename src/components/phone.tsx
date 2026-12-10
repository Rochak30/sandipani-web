/**
 * A phone, to hold the app's real screens and recordings (public/media/app,
 * captured from the app itself by scripts/screens/play.mjs): an ink body, a
 * slim bezel and the screen at the app's own 390 × 844 shape.
 */
export function Phone({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative aspect-[390/844] rounded-[17%/8%] bg-ink p-[2.6%] shadow-[0_2px_0_rgb(255_255_255/0.08)_inset,0_34px_60px_-30px_rgb(18_18_18/0.65),0_10px_20px_-12px_rgb(18_18_18/0.35)] ${className}`}>
      <span className="absolute top-[18%] -left-[1.2%] h-[7%] w-[1.6%] rounded-l-sm bg-ink" aria-hidden="true" />
      <span className="absolute top-[28%] -left-[1.2%] h-[11%] w-[1.6%] rounded-l-sm bg-ink" aria-hidden="true" />
      <span className="absolute top-[24%] -right-[1.2%] h-[13%] w-[1.6%] rounded-r-sm bg-ink" aria-hidden="true" />
      <div className="relative h-full w-full overflow-hidden rounded-[14.5%/6.8%] bg-paper">{children}</div>
    </div>
  );
}

/** A still from the app, filling the phone's screen. */
export function Screen({ name, alt, eager = false }: { name: string; alt: string; eager?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/media/app/${name}.webp`} alt={alt} width={640} height={1384} className="block h-full w-full object-cover object-top" loading={eager ? 'eager' : 'lazy'} decoding="async" />
  );
}
