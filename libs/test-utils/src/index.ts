const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env;

/** Simulated per-test work (acme.workload.json). ACME_PAD=0 disables it. */
export async function padMs(ms: number): Promise<void> {
  if (env?.ACME_PAD === '0') return;
  const scale = Number(env?.ACME_WORKLOAD_SCALE ?? '1');
  await new Promise((resolve) => setTimeout(resolve, Math.round(ms * scale)));
}

export function testUtils(input: string): string {
  return `test-utils(${input})`;
}
