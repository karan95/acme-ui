import { uiKit } from '@acme/ui-kit';
import { featureAdminTables } from '@acme/feature-admin-tables';
import { featureFlags } from '@acme/feature-flags';

export const APP = 'admin';

export function describeApp(input: string): string {
  return [APP, uiKit(input), featureAdminTables(input), featureFlags(input)].join(' > ');
}

export function mount(el: HTMLElement): void {
  const title = document.createElement('h1');
  title.textContent = `acme ${APP}`;
  title.dataset.testid = 'mfe-title';
  const detail = document.createElement('p');
  detail.textContent = describeApp('render');
  el.replaceChildren(title, detail);
}
