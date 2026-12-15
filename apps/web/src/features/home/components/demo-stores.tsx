import { useTranslation } from 'react-i18next';

import { DemoStoreCard } from './demo-store-card';

const DEMO_SLUGS = ['panaderia-demo', 'cafe-demo'];

/** The seeded demo stores, shown with their real catalogs. */
export function DemoStores() {
  const { t } = useTranslation();

  return (
    <section className="mx-auto max-w-6xl px-4 pb-20">
      <h2 className="mb-4 text-2xl font-bold">{t('home.demoTitle')}</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {DEMO_SLUGS.map((slug) => (
          <DemoStoreCard key={slug} slug={slug} />
        ))}
      </div>
    </section>
  );
}
