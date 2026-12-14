import { uiKit } from '@acme/ui-kit';
import { clientAccount } from '@acme/client-account';
import { authCrypto } from '@acme/auth-crypto';

export const NAME = 'feature-profile';

export function featureProfile(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(uiKit(input));
  parts.push(clientAccount(input));
  parts.push(authCrypto(input));
  return parts.join('|');
}
