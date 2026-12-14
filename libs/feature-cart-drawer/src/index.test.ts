import { describe, expect, it } from 'vitest';
import { padMs } from '@acme/test-utils';
import { featureCartDrawer } from './index.ts';

const PER_TEST_MS = 3636;

describe('feature-cart-drawer', () => {
  it('case 1', async () => {
    await padMs(PER_TEST_MS);
    expect(featureCartDrawer('case-1')).toContain('case-1');
  });

  it('case 2', async () => {
    await padMs(PER_TEST_MS);
    expect(featureCartDrawer('case-2')).toContain('case-2');
  });

  it('case 3', async () => {
    await padMs(PER_TEST_MS);
    expect(featureCartDrawer('case-3')).toContain('case-3');
  });

  it('case 4', async () => {
    await padMs(PER_TEST_MS);
    expect(featureCartDrawer('case-4')).toContain('case-4');
  });

  it('case 5', async () => {
    await padMs(PER_TEST_MS);
    expect(featureCartDrawer('case-5')).toContain('case-5');
  });

  it('case 6', async () => {
    await padMs(PER_TEST_MS);
    expect(featureCartDrawer('case-6')).toContain('case-6');
  });

  it('case 7', async () => {
    await padMs(PER_TEST_MS);
    expect(featureCartDrawer('case-7')).toContain('case-7');
  });

  it('case 8', async () => {
    await padMs(PER_TEST_MS);
    expect(featureCartDrawer('case-8')).toContain('case-8');
  });
});
