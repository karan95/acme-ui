import { utilsFormat } from '@acme/utils-format';

export const NAME = 'i18n';

export function i18n(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(utilsFormat(input));
  return parts.join('|');
}
