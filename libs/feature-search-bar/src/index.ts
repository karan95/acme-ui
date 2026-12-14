import { uiKit } from '@acme/ui-kit';
import { clientSearch } from '@acme/client-search';
import { analytics } from '@acme/analytics';

export const NAME = 'feature-search-bar';

export function featureSearchBar(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(uiKit(input));
  parts.push(clientSearch(input));
  parts.push(analytics(input));
  return parts.join('|');
}
