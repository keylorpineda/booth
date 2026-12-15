import { m } from 'motion/react';

/** A receipt torn in two: the tracking link leads nowhere. */
export function TornReceiptIllustration({ className = 'size-40' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 140" className={className} aria-hidden="true" fill="none">
      <g stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M36 70V20h68v50l-11-7-12 9-11-9-12 9-11-9Z" fill="var(--brand-soft)" />
        <path d="M52 34h36M52 46h24" opacity="0.45" />
        <m.g
          initial={{ y: 0, rotate: 0 }}
          animate={{ y: 12, rotate: -5 }}
          transition={{ delay: 0.4, type: 'spring', stiffness: 180, damping: 12 }}
        >
          <path d="M36 82l11-9 11 9 12-9 11 9 12-9 11 7v42l-11-7-12 7-11-7-12 7-11-7-11 7Z" />
          <path d="M52 100h36" opacity="0.45" />
        </m.g>
      </g>
    </svg>
  );
}
