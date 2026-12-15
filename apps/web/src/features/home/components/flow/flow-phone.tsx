import { AnimatePresence, m } from 'motion/react';
import { useTranslation } from 'react-i18next';

import { Awning } from '../../../../components/brand/awning';
import { type FlowStep } from '../../use-flow-step';
import { CatalogScene } from './catalog-scene';
import { ReadyScene } from './ready-scene';
import { ReceiptScene } from './receipt-scene';
import { WhatsappScene } from './whatsapp-scene';

const SCENES = {
  catalog: CatalogScene,
  whatsapp: WhatsappScene,
  receipt: ReceiptScene,
  ready: ReadyScene,
} as const;

/** A stall playing the current step of the ordering flow. */
export function FlowPhone({ step }: { step: FlowStep }) {
  const { t } = useTranslation();
  const Scene = SCENES[step];

  return (
    <div
      role="img"
      aria-label={t('home.flow.label')}
      className="mx-auto w-full max-w-[18rem] overflow-hidden rounded-card bg-surface-raised shadow-float"
    >
      <Awning />
      <div className="relative aspect-[9/15] overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            <Scene />
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
