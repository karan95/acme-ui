import { uiKit } from '@acme/ui-kit';
import { state } from '@acme/state';
import { i18n } from '@acme/i18n';
import { analytics } from '@acme/analytics';
import { featureFlags } from '@acme/feature-flags';
import { featureNotifications } from '@acme/feature-notifications';

export const APP = 'shell';

export function describeApp(input: string): string {
  return [APP, uiKit(input), state(input), i18n(input), analytics(input), featureFlags(input), featureNotifications(input)].join(' > ');
}

export interface ManifestEntry {
  route: string;
  entryUrl: string;
}

export function findEntry(
  components: Record<string, ManifestEntry>,
  route: string,
): ManifestEntry | undefined {
  return Object.values(components).find((c) => c.route === route);
}
