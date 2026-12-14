import { uiKit } from '@acme/ui-kit';
import { featureSearchBar } from '@acme/feature-search-bar';
import { featureProductCard } from '@acme/feature-product-card';

export const APP = 'search';

export function describeApp(input: string): string {
  return [APP, uiKit(input), featureSearchBar(input), featureProductCard(input)].join(' > ');
}

export function mount(el: HTMLElement): void {
  const title = document.createElement('h1');
  title.textContent = `acme ${APP}`;
  title.dataset.testid = 'mfe-title';
  const detail = document.createElement('p');
  detail.textContent = describeApp('render');
  el.replaceChildren(title, detail);
}
