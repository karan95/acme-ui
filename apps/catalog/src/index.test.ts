import { describe, expect, it } from 'vitest';
import { padMs } from '@acme/test-utils';
import { describeApp } from './index.ts';

const PER_TEST_MS = 4259;

describe('catalog', () => {
  it('case 1', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-1')).toContain('catalog');
  });

  it('case 2', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-2')).toContain('catalog');
  });

  it('case 3', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-3')).toContain('catalog');
  });

  it('case 4', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-4')).toContain('catalog');
  });

  it('case 5', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-5')).toContain('catalog');
  });

  it('case 6', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-6')).toContain('catalog');
  });

  it('case 7', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-7')).toContain('catalog');
  });

  it('case 8', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-8')).toContain('catalog');
  });

  it('case 9', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-9')).toContain('catalog');
  });

  it('case 10', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-10')).toContain('catalog');
  });
});
