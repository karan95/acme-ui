import { uiKit } from '@acme/ui-kit';
import { state } from '@acme/state';
import { i18n } from '@acme/i18n';

export const NAME = 'feature-notifications';

export function featureNotifications(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(uiKit(input));
  parts.push(state(input));
  parts.push(i18n(input));
  return parts.join('|');
}
