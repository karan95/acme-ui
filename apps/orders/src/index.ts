import { uiKit } from '@acme/ui-kit';
import { featureOrderHistory } from '@acme/feature-order-history';

export const APP = 'orders';

export function describeApp(input: string): string {
  return [APP, uiKit(input), featureOrderHistory(input)].join(' > ');
}

export function mount(el: HTMLElement): void {
  const title = document.createElement('h1');
  title.textContent = `acme ${APP}`;
  title.dataset.testid = 'mfe-title';
  const detail = document.createElement('p');
  detail.textContent = describeApp('render');
  el.replaceChildren(title, detail);
}
