import { utilsCore } from '@acme/utils-core';

export const NAME = 'utils-date';

export function utilsDate(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(utilsCore(input));
  return parts.join('|');
}
