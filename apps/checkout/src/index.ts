import { uiKit } from '@acme/ui-kit';
import { featureCheckoutFlow } from '@acme/feature-checkout-flow';
import { featurePayments } from '@acme/feature-payments';
import { featureCartDrawer } from '@acme/feature-cart-drawer';

export const APP = 'checkout';

export function describeApp(input: string): string {
  return [APP, uiKit(input), featureCheckoutFlow(input), featurePayments(input), featureCartDrawer(input)].join(' > ');
}

export function mount(el: HTMLElement): void {
  const title = document.createElement('h1');
  title.textContent = `acme ${APP}`;
  title.dataset.testid = 'mfe-title';
  const detail = document.createElement('p');
  detail.textContent = describeApp('render');
  el.replaceChildren(title, detail);
}
