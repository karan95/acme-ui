import { uiKit } from '@acme/ui-kit';
import { clientCatalog } from '@acme/client-catalog';
import { clientSearch } from '@acme/client-search';
import { analytics } from '@acme/analytics';

export const NAME = 'feature-recommendations';

export function featureRecommendations(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(uiKit(input));
  parts.push(clientCatalog(input));
  parts.push(clientSearch(input));
  parts.push(analytics(input));
  return parts.join('|');
}
