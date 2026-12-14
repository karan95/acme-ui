import { describe, expect, it } from 'vitest';
import { padMs } from '@acme/test-utils';
import { clientSupport } from './index.ts';

const PER_TEST_MS = 3236;

describe('client-support', () => {
  it('case 1', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSupport('case-1')).toContain('case-1');
  });

  it('case 2', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSupport('case-2')).toContain('case-2');
  });

  it('case 3', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSupport('case-3')).toContain('case-3');
  });

  it('case 4', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSupport('case-4')).toContain('case-4');
  });

  it('case 5', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSupport('case-5')).toContain('case-5');
  });

  it('case 6', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSupport('case-6')).toContain('case-6');
  });

  it('case 7', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSupport('case-7')).toContain('case-7');
  });

  it('case 8', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSupport('case-8')).toContain('case-8');
  });

  it('case 9', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSupport('case-9')).toContain('case-9');
  });

  it('case 10', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSupport('case-10')).toContain('case-10');
  });
});
