import { utilsCore } from '@acme/utils-core';

export const NAME = 'state';

export function state(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(utilsCore(input));
  return parts.join('|');
}
