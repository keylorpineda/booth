import { type ReactNode } from 'react';

import { ClosedStallIllustration } from '../illustrations/closed-stall';
import { StatusScreen } from './status-screen';

interface NotFoundStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
  /** Takes the whole viewport with the logo on top (standalone pages). */
  fullPage?: boolean;
  /** Small label above the title, e.g. "Error 404". */
  code?: string;
  /** Defaults to the closed stall. */
  illustration?: ReactNode;
}

/** Shared "this does not exist" state: says what is missing and offers one way forward. */
export function NotFoundState({
  title,
  description,
  action,
  fullPage = false,
  code,
  illustration = <ClosedStallIllustration />,
}: NotFoundStateProps) {
  return (
    <>
      <title>{`${title} · Booth`}</title>
      <StatusScreen
        fullPage={fullPage}
        illustration={illustration}
        code={code}
        title={title}
        description={description}
        actions={action}
      />
    </>
  );
}
