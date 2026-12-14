import { utilsCore } from '@acme/utils-core';

export const NAME = 'utils-format';

export function utilsFormat(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(utilsCore(input));
  return parts.join('|');
}
