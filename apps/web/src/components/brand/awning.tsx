import { m } from 'motion/react';

import { cn } from '../../lib/cn';

/** Awning hem in the current brand color. It unrolls once; static with reduced motion. */
export function Awning({ className }: { className?: string }) {
  return (
    <m.div
      aria-hidden="true"
      initial={{ scaleY: 0 }}
      animate={{ scaleY: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn('awning-hem h-3 origin-top bg-brand', className)}
    />
  );
}
