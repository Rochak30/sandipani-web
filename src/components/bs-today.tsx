'use client';

import { useSyncExternalStore } from 'react';
import { BS_MONTHS_EN, bsMonthLabel, toBs } from '@/lib/bs-date';

const subscribe = () => () => {};

/**
 * This month in Bikram Sambat ("मंसिर २०८३"), as a patro prints it in its
 * header. The site is built ahead of time, so the month is read from the
 * visitor's own clock in the browser; the build renders nothing in its place.
 */
export function BsToday({ className = '' }: { className?: string }) {
  const label = useSyncExternalStore(
    subscribe,
    () => {
      const bs = toBs(new Date());
      return bs ? `${bs.year}:${bs.month}` : '';
    },
    () => ''
  );
  if (!label) return <span className={className} aria-hidden="true" />;
  const [y, m] = label.split(':').map(Number) as [number, number];
  return (
    <span className={`deva leading-none ${className}`} lang="ne" title={`${BS_MONTHS_EN[m]} ${y} in the Nepali calendar`}>
      {bsMonthLabel(y, m)}
    </span>
  );
}
