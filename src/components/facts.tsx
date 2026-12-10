/** A still card of short facts: a muted term over its value, one per row. */
export function FactCard({ title, facts, children }: { title: string; facts: readonly [term: string, value: React.ReactNode][]; children?: React.ReactNode }) {
  return (
    <div className="card p-5 sm:p-6">
      <h2 className="text-[17px] font-bold text-ink">{title}</h2>
      <dl className="mt-4 grid gap-3.5">
        {facts.map(([term, value]) => (
          <div key={term} className="border-t border-hairline pt-3 first:border-t-0 first:pt-0">
            <dt className="text-[13px] font-semibold text-muted">{term}</dt>
            <dd className="mt-0.5 text-[15px] leading-snug text-ink">{value}</dd>
          </div>
        ))}
      </dl>
      {children}
    </div>
  );
}
