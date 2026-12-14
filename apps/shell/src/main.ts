import { findEntry, type ManifestEntry } from './index.ts';

interface Manifest {
  components: Record<string, ManifestEntry>;
}

async function boot(): Promise<void> {
  const root = document.getElementById('app');
  if (!root) return;
  const manifest = (await (await fetch('./manifest.json')).json()) as Manifest;
  const route = new URLSearchParams(location.search).get('route') ?? 'catalog';
  const entry = findEntry(manifest.components, route);
  if (!entry) {
    root.textContent = `unknown route: ${route}`;
    return;
  }
  const url = new URL(entry.entryUrl, location.href).href;
  const mod = (await import(/* @vite-ignore */ url)) as {
    mount: (el: HTMLElement) => void;
  };
  mod.mount(root);
}

void boot();
