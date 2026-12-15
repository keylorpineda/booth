import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { type PublicProduct, type PublicStore } from '@booth/shared';

import { StoreProvider } from '../../storefront/store-context';
import { OrderSummary } from './order-summary';

const store = { slug: 'cafe', name: 'Café', currency: 'CRC', country: 'CR' } as PublicStore;
const product = { id: 'p1', name: 'Flat white', priceMinor: 250000 } as PublicProduct;

describe('OrderSummary', () => {
  it('previews the cart without a total while nothing can be quoted', () => {
    render(
      <StoreProvider store={store}>
        <OrderSummary
          quote={undefined}
          loading={false}
          draft={{
            lines: [{ product, quantity: 2, lineTotalMinor: 500000 }],
            subtotalMinor: 500000,
          }}
        />
      </StoreProvider>,
    );

    expect(screen.getByText('2 × Flat white')).toBeInTheDocument();
    expect(screen.getByText('Subtotal')).toBeInTheDocument();
    expect(screen.queryByText('Total')).not.toBeInTheDocument();
  });
});
