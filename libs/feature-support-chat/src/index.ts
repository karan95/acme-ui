import { uiKit } from '@acme/ui-kit';
import { clientSupport } from '@acme/client-support';
import { i18n } from '@acme/i18n';

export const NAME = 'feature-support-chat';

export function featureSupportChat(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(uiKit(input));
  parts.push(clientSupport(input));
  parts.push(i18n(input));
  return parts.join('|');
}
