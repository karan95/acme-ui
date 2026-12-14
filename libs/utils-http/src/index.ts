import { utilsCore } from '@acme/utils-core';

export const NAME = 'utils-http';

export function utilsHttp(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(utilsCore(input));
  return parts.join('|');
}
