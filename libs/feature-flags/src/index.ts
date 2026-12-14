import { utilsHttp } from '@acme/utils-http';

export const NAME = 'feature-flags';

export function featureFlags(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(utilsHttp(input));
  return parts.join('|');
}
