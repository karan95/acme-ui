export const NAME = 'design-tokens';

export function designTokens(input: string): string {
  const parts: string[] = [NAME, input];

  return parts.join('|');
}
