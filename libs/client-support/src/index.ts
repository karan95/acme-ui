import { utilsHttp } from '@acme/utils-http';
import { contracts } from '@acme/contracts';

export const NAME = 'client-support';

export function clientSupport(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(utilsHttp(input));
  parts.push(contracts(input));
  return parts.join('|');
}
