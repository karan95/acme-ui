import { uiKit } from '@acme/ui-kit';
import { utilsFormat } from '@acme/utils-format';

export const NAME = 'feature-admin-tables';

export function featureAdminTables(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(uiKit(input));
  parts.push(utilsFormat(input));
  return parts.join('|');
}
