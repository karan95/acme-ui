import { describe, expect, it } from 'vitest';
import { padMs } from '@acme/test-utils';
import { featureRecommendations } from './index.ts';

const PER_TEST_MS = 4240;

describe('feature-recommendations', () => {
  it('case 1', async () => {
    await padMs(PER_TEST_MS);
    expect(featureRecommendations('case-1')).toContain('case-1');
  });

  it('case 2', async () => {
    await padMs(PER_TEST_MS);
    expect(featureRecommendations('case-2')).toContain('case-2');
  });

  it('case 3', async () => {
    await padMs(PER_TEST_MS);
    expect(featureRecommendations('case-3')).toContain('case-3');
  });

  it('case 4', async () => {
    await padMs(PER_TEST_MS);
    expect(featureRecommendations('case-4')).toContain('case-4');
  });

  it('case 5', async () => {
    await padMs(PER_TEST_MS);
    expect(featureRecommendations('case-5')).toContain('case-5');
  });

  it('case 6', async () => {
    await padMs(PER_TEST_MS);
    expect(featureRecommendations('case-6')).toContain('case-6');
  });

  it('case 7', async () => {
    await padMs(PER_TEST_MS);
    expect(featureRecommendations('case-7')).toContain('case-7');
  });
});
