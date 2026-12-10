/**
 * A part of the home page, on the wall beside the patro: a heading that stands
 * on its own (no eyebrow), a short intro beside it on wide screens, then the
 * part itself. Every section keeps the same vertical rhythm.
 */
export function Section({
  id,
  title,
  intro,
  children,
  className = '',
}: {
  id?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`rhythm ${className}`}>
      <div className="shell">
        <div className="section-rule grid gap-5 pt-7 sm:pt-9 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 data-split className="max-w-[16ch] text-[40px] leading-[0.98] font-black tracking-[-0.035em] text-ink sm:text-[54px] lg:text-[64px]">{title}</h2>
          {intro ? <div className="max-w-[52ch] text-[18px] leading-[1.55] text-ink-2 lg:pb-2">{intro}</div> : null}
        </div>
        <div className="mt-10 sm:mt-14">{children}</div>
      </div>
    </section>
  );
}
