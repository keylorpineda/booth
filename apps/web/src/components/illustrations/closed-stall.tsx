import { m } from 'motion/react';

/** A market stall with its shutter down and a swinging tag: "nothing is served here". */
export function ClosedStallIllustration({ className = 'size-40' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 140" className={className} aria-hidden="true" fill="none">
      <StallFrame />
      <path d="M40 66h80M40 82h80M40 98h80" stroke="currentColor" strokeWidth="3" opacity="0.35" />
      <m.g
        animate={{ rotate: [-6, 6, -6] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '80px', originY: '52px' }}
      >
        <path d="M80 52v20" stroke="currentColor" strokeWidth="3" />
        <rect x="62" y="72" width="36" height="22" rx="5" fill="var(--surface-raised)" />
        <rect x="62" y="72" width="36" height="22" rx="5" stroke="currentColor" strokeWidth="3.5" />
        <path d="M72 78l16 10M88 78l-16 10" stroke="currentColor" strokeWidth="3" />
      </m.g>
    </svg>
  );
}

/** Posts, floor and scalloped awning shared by the stall scenes. */
export function StallFrame() {
  return (
    <g stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M32 48v76M128 48v76M18 124h124" />
      <path
        d="M20 40 32 16h96l12 24c0 7-5.4 12-12 12s-12-5-12-12c0 7-5.4 12-12 12S92 47 92 40c0 7-5.4 12-12 12S68 47 68 40c0 7-5.4 12-12 12S44 47 44 40c0 7-5.4 12-12 12S20 47 20 40Z"
        fill="var(--brand-soft)"
      />
    </g>
  );
}
