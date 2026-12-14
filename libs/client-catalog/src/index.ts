import { utilsHttp } from '@acme/utils-http';
import { contracts } from '@acme/contracts';
import { utilsValidation } from '@acme/utils-validation';

export const NAME = 'client-catalog';

export function clientCatalog(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(utilsHttp(input));
  parts.push(contracts(input));
  parts.push(utilsValidation(input));
  return parts.join('|');
}
