// Simulated workload (see acme.workload.json). Usage: node scripts/pad.mjs <kind> [tool]
import { readFileSync } from 'node:fs';

const [kind, tool] = process.argv.slice(2);
if (process.env.ACME_PAD === '0') process.exit(0);
const workload = JSON.parse(readFileSync(new URL('../acme.workload.json', import.meta.url), 'utf8'));
const scale = Number(process.env.ACME_WORKLOAD_SCALE ?? '1');
let ms = 0;
if (kind === 'lint' || kind === 'format') {
  ms = workload.root[kind][tool] ?? 0;
} else {
  const name = JSON.parse(readFileSync('package.json', 'utf8')).name;
  ms = workload.packages[name]?.[kind] ?? 0;
}
ms = Math.round(ms * scale);
if (ms > 0) {
  console.log(`[pad] ${kind}${tool ? ':' + tool : ''} ${ms}ms (simulated workload)`);
  await new Promise((resolve) => setTimeout(resolve, ms));
}
