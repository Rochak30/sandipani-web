import Link from 'next/link';
import { Icon } from '@/components/icon';
import { site } from '@/lib/site';

type Row = { label: string; trial: string | boolean; free: string | boolean; premium: string | boolean };

/** What each plan gives, exactly as the app enforces it (src/lib/plans.ts and app_settings). */
const ROWS: Row[] = [
  { label: 'Questions a day', trial: 'No limit', free: `${site.plans.freeQuestionsPerDay}`, premium: 'No limit' },
  { label: 'Zen and Heavyweight', trial: 'Unlimited', free: 'Sets of 10', premium: 'Unlimited' },
  { label: 'Beat the Clock, Mistake review, exams', trial: true, free: true, premium: true },
  { label: 'Mastery Sprints to your exam', trial: true, free: false, premium: true },
  { label: 'Change level', trial: 'Any time, all six', free: 'Every 30 days', premium: 'Any time' },
  { label: 'Flash cards, ranks, Insights, cloud save', trial: true, free: true, premium: true },
];

function Cell({ value }: { value: string | boolean }) {
  if (value === true) return <Icon name="check" size={22} strokeWidth={2.8} className="text-green" />;
  if (value === false) return <Icon name="lock" size={20} className="text-muted" />;
  return <span className={`text-[15.5px] font-extrabold text-ink ${/^\d+$/.test(value) ? 'num' : ''}`}>{value}</span>;
}

const PLANS = [
  { key: 'trial', name: 'Free trial', price: `${site.plans.trialHours / 24} days`, note: 'Everything, on every level, as soon as you sign up. No payment details.' },
  { key: 'free', name: 'Free', price: 'Rs 0', note: `${site.plans.freeQuestionsPerDay} questions a day, for good, on your level.` },
  { key: 'premium', name: 'Premium', price: `NPR ${site.plans.premiumPriceNpr}`, note: `A year on one level, about Rs ${Math.round(site.plans.premiumPriceNpr / 12)} a month.` },
] as const;

/**
 * The prices, printed like the tariff on a patro's back page: three columns, the
 * facts in rows, Premium's price circled in red pen.
 */
export function Prices() {
  const header = (plan: (typeof PLANS)[number], compact = false) => (
    <>
      <p className={`text-[22px] leading-tight font-black tracking-[-0.015em] ${plan.key === 'premium' ? 'text-red-text' : 'text-ink'}`}>{plan.name}</p>
      <p className={`relative mt-2 inline-block leading-none font-black tracking-[-0.03em] text-ink ${compact ? 'text-[40px]' : 'text-[40px] xl:text-[46px]'}`}>
        {plan.price}
        {plan.key === 'premium' ? (
          <svg viewBox="0 0 220 80" preserveAspectRatio="none" className="pointer-events-none absolute -inset-x-4 -inset-y-3 h-[calc(100%+24px)] w-[calc(100%+32px)] overflow-visible" aria-hidden="true">
            <path data-pen-on-view className="pen-stroke" style={{ ['--len' as string]: 900, ['--pen-ms' as string]: '700ms' }} strokeWidth="3.6" vectorEffect="non-scaling-stroke" d="M196 22C170 4 50 2 20 22 2 35 8 62 52 70c50 9 140 4 158-18 12-15-4-30-36-36-26-5-66-5-94-2" />
          </svg>
        ) : null}
      </p>
      <p className="mt-4 max-w-[28ch] text-[15.5px] leading-relaxed font-normal text-ink-2">{plan.note}</p>
    </>
  );
  return (
    <div className="sheet overflow-hidden rounded-[6px]">
      {/* Phones: the three plans first, then the facts row by row */}
      <div className="grid sm:hidden">
        {PLANS.map((plan) => (
          <div key={plan.key} className={`px-5 pt-6 pb-5 ${plan.key === 'premium' ? 'bg-red-soft/50' : 'border-b border-rule'}`}>
            {header(plan, true)}
          </div>
        ))}
      </div>
      <table className="w-full border-t-2 border-ink text-left sm:border-t-0">
        <caption className="sr-only">What each plan includes</caption>
        <thead className="hidden sm:table-header-group">
          <tr className="border-b-2 border-ink">
            <th scope="col" className="w-[31%] px-7 pt-7 pb-6 text-left align-bottom text-[15px] font-bold text-muted">What you get</th>
            {PLANS.map((plan) => (
              <th key={plan.key} scope="col" className={`px-6 pt-7 pb-6 align-top xl:px-7 ${plan.key === 'premium' ? 'bg-red-soft/50' : 'border-r border-rule'}`}>
                {header(plan)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row) => (
            <tr key={row.label} className="border-b border-rule last:border-b-0">
              <th scope="row" className="block px-5 pt-4 text-[16px] font-bold text-ink-2 sm:table-cell sm:px-7 sm:py-4">
                {row.label}
              </th>
              {(['trial', 'free', 'premium'] as const).map((k) => (
                <td key={k} className={`inline-flex w-1/3 items-center px-5 pt-2 pb-4 align-middle sm:table-cell sm:w-auto sm:px-6 sm:py-4 xl:px-7 ${k === 'premium' ? 'sm:bg-red-soft/50' : 'sm:border-r sm:border-rule'}`}>
                  <span className="mr-2 text-[12.5px] font-bold text-muted sm:hidden">{k === 'trial' ? 'Trial' : k === 'free' ? 'Free' : 'Premium'}</span>
                  <Cell value={row[k]} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex flex-col gap-4 border-t-2 border-ink bg-paper-2 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <p className="max-w-[60ch] text-[15.5px] leading-relaxed text-ink-2">
          {site.plans.paymentsLive ? 'Premium is bought per level, for a year.' : 'Premium payments open soon. Until then, everyone starts with the free trial of every level.'}
        </p>
        <Link href="/download/" className="btn-red h-12 shrink-0 px-6 text-[16px]">
          Start the free trial
        </Link>
      </div>
    </div>
  );
}

const FAQ: readonly [string, React.ReactNode][] = [
  ['Is Sandipani from ICAN?', 'No. Sandipani is an independent practice app. It is not affiliated with, endorsed by or connected to the Institute of Chartered Accountants of Nepal.'],
  ['Which levels does it cover?', 'All six: CA Foundation, CA Application and CA Advisory, and CAP I, CAP II and CAP III, paper by paper. You choose your level when you sign up and can change it later.'],
  ['What happens after the free trial?', `You keep the app free: ${site.plans.freeQuestionsPerDay} questions a day on your level, with every mode, your Mistake Book, ranks and Insights. Premium removes the daily limit and adds Mastery Sprints.`],
  ['Does it work without internet?', 'Your questions live on your phone, so practice works offline. Your progress is backed up to your account whenever you are online.'],
  ['Is there an iPhone app?', 'Not at launch. Sandipani starts on Android.'],
];

/** Short answers to what students ask before they install. */
export function Faq() {
  return (
    <div className="divide-y divide-rule border-y-2 border-ink">
      {FAQ.map(([q, a]) => (
        <details key={q} className="group">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-[19px] font-extrabold text-ink [&::-webkit-details-marker]:hidden">
            {q}
            <span className="grid size-9 shrink-0 place-items-center rounded-full border-[1.5px] border-ink transition-transform duration-200 group-open:rotate-45">
              <Icon name="plus" size={18} strokeWidth={2.6} />
            </span>
          </summary>
          <p className="max-w-[64ch] pb-6 text-[17px] leading-relaxed text-ink-2">{a}</p>
        </details>
      ))}
    </div>
  );
}
