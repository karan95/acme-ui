import { utilsCore } from '@acme/utils-core';

export const NAME = 'auth-crypto';

export function authCrypto(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(utilsCore(input));
  return parts.join('|');
}
