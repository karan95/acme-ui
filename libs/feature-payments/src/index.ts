import { uiKit } from '@acme/ui-kit';
import { clientOrders } from '@acme/client-orders';
import { authCrypto } from '@acme/auth-crypto';
import { featureFlags } from '@acme/feature-flags';

export const NAME = 'feature-payments';

export function featurePayments(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(uiKit(input));
  parts.push(clientOrders(input));
  parts.push(authCrypto(input));
  parts.push(featureFlags(input));
  return parts.join('|');
}
