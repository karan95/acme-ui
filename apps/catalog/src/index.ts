import { uiKit } from '@acme/ui-kit';
import { featureProductCard } from '@acme/feature-product-card';
import { featureRecommendations } from '@acme/feature-recommendations';

export const APP = 'catalog';

export function describeApp(input: string): string {
  return [APP, uiKit(input), featureProductCard(input), featureRecommendations(input)].join(' > ');
}

export function mount(el: HTMLElement): void {
  const title = document.createElement('h1');
  title.textContent = `acme ${APP}`;
  title.dataset.testid = 'mfe-title';
  const detail = document.createElement('p');
  detail.textContent = describeApp('render');
  el.replaceChildren(title, detail);
}
