import { utilsHttp } from '@acme/utils-http';
import { contracts } from '@acme/contracts';

export const NAME = 'client-search';

export function clientSearch(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(utilsHttp(input));
  parts.push(contracts(input));
  return parts.join('|');
}
