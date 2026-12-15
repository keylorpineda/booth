import { type QuoteRequest } from '@booth/shared';

/**
 * What can be priced right now. A delivery without a zone is quoted as a pickup so the customer
 * still sees the server's subtotal; a delivery-only store cannot be quoted until a zone is chosen.
 */
export function quotableRequest(
  request: QuoteRequest,
  pickupEnabled: boolean,
): QuoteRequest | null {
  if (request.fulfillment !== 'DELIVERY' || request.deliveryZoneId) return request;
  return pickupEnabled ? { ...request, fulfillment: 'PICKUP' } : null;
}
