export const NAME = 'utils-core';

export function utilsCore(input: string): string {
  const parts: string[] = [NAME, input];

  return parts.join('|');
}
