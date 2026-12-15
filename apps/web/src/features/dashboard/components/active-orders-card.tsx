import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { OpenStallIllustration } from '../../../components/illustrations/open-stall';
import { Skeleton } from '../../../components/ui/skeleton';
import { useNow } from '../../../hooks/use-now';
import { useOwnerOrders } from '../../owner-orders/api';
import { OrderRow } from '../../owner-orders/components/order-row';
import { useOwnerMoney } from '../use-owner-money';

const PREVIEW_ORDERS = 3;

/** The orders waiting on the owner, right on the dashboard home. */
export function ActiveOrdersCard() {
  const { t } = useTranslation();
  const query = useOwnerOrders({ tab: 'active', q: '', payment: null });
  const formatMoney = useOwnerMoney();
  const now = useNow(30_000);

  if (query.isError) return null;
  const orders = query.data?.pages.flatMap((page) => page.data).slice(0, PREVIEW_ORDERS);

  return (
    <section className="mt-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold">{t('dashboard.activeOrders')}</h2>
        <Link to="/dashboard/orders" className="py-2 text-sm font-semibold text-brand-ink">
          {t('dashboard.allOrders')}
        </Link>
      </div>
      {!orders ? (
        <Skeleton className="mt-2 h-28 rounded-card" />
      ) : orders.length === 0 ? (
        <div className="mt-2 flex flex-col items-center rounded-card bg-surface-raised py-6 text-brand shadow-card">
          <OpenStallIllustration />
          <p className="text-sm font-semibold text-ink-muted">{t('orders.empty.active')}</p>
        </div>
      ) : (
        <ul className="mt-2 flex flex-col gap-3">
          {orders.map((order) => (
            <li key={order.id}>
              <OrderRow order={order} now={now} formatMoney={formatMoney} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
