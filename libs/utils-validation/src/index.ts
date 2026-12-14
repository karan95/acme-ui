import { utilsCore } from '@acme/utils-core';

export const NAME = 'utils-validation';

export function utilsValidation(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(utilsCore(input));
  return parts.join('|');
}
