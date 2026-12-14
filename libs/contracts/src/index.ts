export const NAME = 'contracts';

export function contracts(input: string): string {
  const parts: string[] = [NAME, input];

  return parts.join('|');
}
