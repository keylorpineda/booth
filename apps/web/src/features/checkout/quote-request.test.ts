import { describe, expect, it } from 'vitest';

import { type QuoteRequest } from '@booth/shared';

import { quotableRequest } from './quote-request';

const request = (overrides: Partial<QuoteRequest> = {}): QuoteRequest => ({
  items: [{ productId: 'p1', quantity: 1 }],
  fulfillment: 'DELIVERY',
  deliveryZoneId: null,
  ...overrides,
});

describe('quotableRequest', () => {
  it('quotes a delivery without a zone as a pickup when the store offers pickup', () => {
    expect(quotableRequest(request(), true)).toMatchObject({ fulfillment: 'PICKUP' });
  });

  it('does not quote a delivery-only store before a zone is chosen', () => {
    expect(quotableRequest(request(), false)).toBeNull();
  });

  it('leaves a delivery with a zone and a pickup untouched', () => {
    const delivery = request({ deliveryZoneId: 'z1' });
    const pickup = request({ fulfillment: 'PICKUP' });

    expect(quotableRequest(delivery, false)).toBe(delivery);
    expect(quotableRequest(pickup, true)).toBe(pickup);
  });
});
