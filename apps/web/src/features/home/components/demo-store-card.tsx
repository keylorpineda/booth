import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { formatMoney, getFormattingLocale } from '@booth/shared';

import { Awning } from '../../../components/brand/awning';
import { Skeleton } from '../../../components/ui/skeleton';
import { brandProps } from '../../../lib/theme';
import { useCatalogQuery, useStoreQuery } from '../../storefront/api';

const PREVIEW_ITEMS = 3;

/** A live demo store as a market stall: its cover, color and first products. */
export function DemoStoreCard({ slug }: { slug: string }) {
  const { i18n } = useTranslation();
  const store = useStoreQuery(slug).data;
  const catalog = useCatalogQuery(slug);

  if (catalog.isError) return null;
  if (!store || !catalog.data) return <Skeleton className="h-80 rounded-card" />;

  const locale = getFormattingLocale(i18n.language, store.country);
  const products = catalog.data.categories
    .flatMap((category) => category.products)
    .slice(0, PREVIEW_ITEMS);

  return (
    <Link
      to={`/s/${slug}`}
      {...brandProps(store.brandColor, store.brandForeground)}
      className="block overflow-hidden rounded-card bg-surface-raised shadow-card transition-shadow hover:shadow-float"
    >
      <div className="relative h-28 bg-brand">
        {store.coverUrl ? (
          <img src={store.coverUrl} alt="" loading="lazy" className="size-full object-cover" />
        ) : null}
        <Awning className="absolute inset-x-0 top-0" />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold">{store.name}</h3>
        <ul className="mt-2 divide-y divide-line">
          {products.map((product) => (
            <li key={product.id} className="flex items-center gap-3 py-2.5">
              {product.images[0] ? (
                <img
                  src={product.images[0].urls.thumb}
                  alt=""
                  loading="lazy"
                  className="size-11 rounded-control object-cover"
                />
              ) : null}
              <span className="min-w-0 flex-1 truncate">{product.name}</span>
              <span className="font-semibold tabular-nums">
                {formatMoney(product.priceMinor, store.currency, locale)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
