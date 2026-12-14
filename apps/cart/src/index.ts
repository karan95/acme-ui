import { uiKit } from '@acme/ui-kit';
import { featureCartDrawer } from '@acme/feature-cart-drawer';
import { featureRecommendations } from '@acme/feature-recommendations';

export const APP = 'cart';

export function describeApp(input: string): string {
  return [APP, uiKit(input), featureCartDrawer(input), featureRecommendations(input)].join(' > ');
}

export function mount(el: HTMLElement): void {
  const title = document.createElement('h1');
  title.textContent = `acme ${APP}`;
  title.dataset.testid = 'mfe-title';
  const detail = document.createElement('p');
  detail.textContent = describeApp('render');
  el.replaceChildren(title, detail);
}
