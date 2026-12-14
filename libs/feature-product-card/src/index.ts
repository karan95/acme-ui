import { uiKit } from '@acme/ui-kit';
import { clientCatalog } from '@acme/client-catalog';
import { i18n } from '@acme/i18n';

export const NAME = 'feature-product-card';

export function featureProductCard(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(uiKit(input));
  parts.push(clientCatalog(input));
  parts.push(i18n(input));
  return parts.join('|');
}
