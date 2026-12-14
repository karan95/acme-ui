import { uiKit } from '@acme/ui-kit';
import { clientCart } from '@acme/client-cart';
import { state } from '@acme/state';

export const NAME = 'feature-cart-drawer';

export function featureCartDrawer(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(uiKit(input));
  parts.push(clientCart(input));
  parts.push(state(input));
  return parts.join('|');
}
