import { describe, expect, it } from 'vitest';
import { padMs } from '@acme/test-utils';
import { describeApp } from './index.ts';

const PER_TEST_MS = 5427;

describe('checkout', () => {
  it('case 1', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-1')).toContain('checkout');
  });

  it('case 2', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-2')).toContain('checkout');
  });

  it('case 3', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-3')).toContain('checkout');
  });

  it('case 4', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-4')).toContain('checkout');
  });

  it('case 5', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-5')).toContain('checkout');
  });

  it('case 6', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-6')).toContain('checkout');
  });

  it('case 7', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-7')).toContain('checkout');
  });
});
