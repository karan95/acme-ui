import { describe, expect, it } from 'vitest';
import { padMs } from '@acme/test-utils';
import { describeApp } from './index.ts';

const PER_TEST_MS = 2239;

describe('orders', () => {
  it('case 1', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-1')).toContain('orders');
  });

  it('case 2', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-2')).toContain('orders');
  });

  it('case 3', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-3')).toContain('orders');
  });

  it('case 4', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-4')).toContain('orders');
  });

  it('case 5', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-5')).toContain('orders');
  });

  it('case 6', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-6')).toContain('orders');
  });

  it('case 7', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-7')).toContain('orders');
  });

  it('case 8', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-8')).toContain('orders');
  });

  it('case 9', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-9')).toContain('orders');
  });

  it('case 10', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-10')).toContain('orders');
  });

  it('case 11', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-11')).toContain('orders');
  });

  it('case 12', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-12')).toContain('orders');
  });

  it('case 13', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-13')).toContain('orders');
  });
});
