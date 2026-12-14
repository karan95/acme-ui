import { uiKit } from '@acme/ui-kit';
import { clientOrders } from '@acme/client-orders';
import { utilsDate } from '@acme/utils-date';

export const NAME = 'feature-order-history';

export function featureOrderHistory(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(uiKit(input));
  parts.push(clientOrders(input));
  parts.push(utilsDate(input));
  return parts.join('|');
}
