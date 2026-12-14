// Contract checks between packages (stage 6 of the original pipeline).
// Per app: the built MFE entry exposes mount(el). --all: routes are unique across MFEs.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const fail = (msg) => {
  console.error('contract: FAIL ' + msg);
  process.exit(1);
};

if (process.argv.includes('--all')) {
  const seen = new Map();
  for (const app of readdirSync('apps')) {
    const p = `apps/${app}/acme.mfe.json`;
    if (!existsSync(p)) continue;
    const { route } = JSON.parse(readFileSync(p, 'utf8'));
    if (seen.has(route)) fail(`route "${route}" used by ${seen.get(route)} and ${app}`);
    seen.set(route, app);
  }
  console.log(`contract: ${seen.size} routes unique`);
} else {
  const meta = JSON.parse(readFileSync('acme.mfe.json', 'utf8'));
  const entry = resolve('dist/entry.js');
  if (!existsSync(entry)) fail('dist/entry.js missing (build first)');
  const mod = await import(pathToFileURL(entry).href);
  if (typeof mod[meta.exposes] !== 'function') fail(`entry does not export ${meta.exposes}()`);
  console.log(`contract: ${meta.route} exposes ${meta.exposes}()`);
}
