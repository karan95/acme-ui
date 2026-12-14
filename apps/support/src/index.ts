import { uiKit } from '@acme/ui-kit';
import { featureSupportChat } from '@acme/feature-support-chat';

export const APP = 'support';

export function describeApp(input: string): string {
  return [APP, uiKit(input), featureSupportChat(input)].join(' > ');
}

export function mount(el: HTMLElement): void {
  const title = document.createElement('h1');
  title.textContent = `acme ${APP}`;
  title.dataset.testid = 'mfe-title';
  const detail = document.createElement('p');
  detail.textContent = describeApp('render');
  el.replaceChildren(title, detail);
}
