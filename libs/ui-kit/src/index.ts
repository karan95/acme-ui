import { designTokens } from '@acme/design-tokens';

export const NAME = 'ui-kit';

export function uiKit(input: string): string {
  const parts: string[] = [NAME, input];
  parts.push(designTokens(input));
  return parts.join('|');
}
