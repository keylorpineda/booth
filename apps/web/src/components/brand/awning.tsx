import { m } from 'motion/react';

import { cn } from '../../lib/cn';

/** Market-stall awning in the current brand color. It unrolls once; static with reduced motion. */
export function Awning({ className }: { className?: string }) {
  return (
    <m.div
      aria-hidden="true"
      initial={{ scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn('origin-top', className)}
    >
      <div className="h-2 bg-brand" />
      <div className="awning-hem -mt-px h-3 bg-brand" />
    </m.div>
  );
}
