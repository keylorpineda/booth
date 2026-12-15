import { m } from 'motion/react';

import { StallFrame } from './closed-stall';

const GOODS = [
  { id: 'loaf', d: 'M46 96c0-9 6-14 13-14s13 5 13 14Z' },
  { id: 'cup', d: 'M82 80h16v10a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6Zm16 4h3a4 4 0 0 1 0 8h-3' },
  { id: 'jar', d: 'M108 78h10v4l3 4v10h-16V86l3-4Z' },
];

/** An open stall whose goods land on the counter one by one. */
export function OpenStallIllustration({ className = 'size-40' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 140" className={className} aria-hidden="true" fill="none">
      <StallFrame />
      <path d="M32 100h96" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      {GOODS.map((good, index) => (
        <m.path
          key={good.id}
          d={good.d}
          fill="var(--brand-soft)"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinejoin="round"
          initial={{ y: -12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.35 + index * 0.18, type: 'spring', stiffness: 260, damping: 16 }}
        />
      ))}
    </svg>
  );
}
