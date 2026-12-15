import { m } from 'motion/react';
import { type ReactNode } from 'react';
import { Link } from 'react-router';

import { Awning } from '../../../components/brand/awning';
import { Logo } from '../../../components/brand/logo';
import { OpenStallIllustration } from '../../../components/illustrations/open-stall';
import { HeaderControls } from '../../../components/layout/header-controls';
import { fadeUp } from '../../../lib/motion';

interface AuthLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}

/** Sign in, sign up and onboarding: a stall beside (or under) one card with an awning. */
export function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-surface-sunken">
      <header className="flex items-center justify-between px-4 py-4 sm:px-8">
        <Link to="/" aria-label="Booth">
          <Logo />
        </Link>
        <HeaderControls />
      </header>
      <main className="flex flex-1 flex-col items-center px-4 pt-2 pb-10 sm:justify-center lg:flex-row lg:justify-center lg:gap-24">
        <div className="order-last mt-8 text-brand lg:order-first lg:mt-0">
          <OpenStallIllustration className="size-44 lg:size-96" />
        </div>
        <m.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="w-full max-w-sm overflow-hidden rounded-card bg-surface-raised shadow-card"
        >
          <Awning />
          <div className="p-6 sm:p-8">
            <h1 className="text-2xl font-bold">{title}</h1>
            {subtitle ? <p className="mt-1 text-sm text-ink-muted">{subtitle}</p> : null}
            <div className="mt-6">{children}</div>
            {footer ? (
              <div className="mt-6 border-t border-line pt-5 text-center text-sm text-ink-muted">
                {footer}
              </div>
            ) : null}
          </div>
        </m.div>
      </main>
    </div>
  );
}
