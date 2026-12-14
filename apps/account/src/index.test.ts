import { describe, expect, it } from 'vitest';
import { padMs } from '@acme/test-utils';
import { describeApp } from './index.ts';

const PER_TEST_MS = 3621;

describe('account', () => {
  it('case 1', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-1')).toContain('account');
  });

  it('case 2', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-2')).toContain('account');
  });

  it('case 3', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-3')).toContain('account');
  });

  it('case 4', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-4')).toContain('account');
  });

  it('case 5', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-5')).toContain('account');
  });

  it('case 6', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-6')).toContain('account');
  });

  it('case 7', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-7')).toContain('account');
  });

  it('case 8', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-8')).toContain('account');
  });

  it('case 9', async () => {
    await padMs(PER_TEST_MS);
    expect(describeApp('case-9')).toContain('account');
  });
});
