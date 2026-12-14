import { uiKit } from '@acme/ui-kit';
import { clientOrders } from '@acme/client-orders';
import { clientCart } from '@acme/client-cart';

export const NAME = 'feature-checkout-flow';

export function featureCheckoutFlow(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(uiKit(input));
  parts.push(clientOrders(input));
  parts.push(clientCart(input));
  return parts.join('|');
}
