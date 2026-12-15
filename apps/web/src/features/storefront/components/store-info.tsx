import { Bike, type LucideIcon, Store, Wallet } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useStoreContext } from '../store-context';

/** How to get and pay for an order, from the store's own settings. */
export function StoreInfo() {
  const { t } = useTranslation();
  const { store, formatPrice } = useStoreContext();
  const { pickup, delivery } = store.fulfillment;

  const fees = delivery.zones.map((zone) => zone.feeMinor);
  const methods = [
    ...store.payment.transfer.map((method) => method.label),
    ...(store.payment.cash ? [t('checkout.cash')] : []),
  ];
  const rows: { id: string; icon: LucideIcon; text: string }[] = [
    ...(pickup.enabled
      ? [{ id: 'pickup', icon: Store, text: pickup.address ?? t('checkout.pickup') }]
      : []),
    ...(delivery.enabled && fees.length > 0
      ? [
          {
            id: 'delivery',
            icon: Bike,
            text: t('storefront.deliveryFrom', { fee: formatPrice(Math.min(...fees)) }),
          },
        ]
      : []),
    ...(methods.length > 0 ? [{ id: 'payment', icon: Wallet, text: methods.join(', ') }] : []),
  ];

  if (rows.length === 0) return null;

  return (
    <ul className="mt-3 flex flex-col gap-1.5 text-sm text-ink-muted sm:flex-row sm:flex-wrap sm:gap-x-6">
      {rows.map(({ id, icon: Icon, text }) => (
        <li key={id} className="flex items-center gap-2">
          <Icon aria-hidden="true" className="size-4 shrink-0 text-brand-ink" />
          {text}
        </li>
      ))}
    </ul>
  );
}
