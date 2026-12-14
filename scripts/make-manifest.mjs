// Writes apps/shell/dist/manifest.json for a preview (SPEC-005 shape, simplified for the baseline).
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const env = process.argv.includes('--env') ? process.argv[process.argv.indexOf('--env') + 1] : 'preview-local';
const components = {};
for (const app of readdirSync('apps')) {
  const metaPath = `apps/${app}/acme.mfe.json`;
  if (!existsSync(metaPath)) continue;
  const meta = JSON.parse(readFileSync(metaPath, 'utf8'));
  const entry = `apps/${app}/dist/entry.js`;
  const integrity = existsSync(entry)
    ? 'sha384-' + createHash('sha384').update(readFileSync(entry)).digest('base64')
    : null;
  components[app] = { route: meta.route, entryUrl: `../${app}/entry.js`, integrity };
}
const manifest = { schemaVersion: 1, environment: env, components };
writeFileSync('apps/shell/dist/manifest.json', JSON.stringify(manifest, null, 2) + '\n');
console.log(`manifest: ${Object.keys(components).length} components -> apps/shell/dist/manifest.json`);
