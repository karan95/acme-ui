import { describe, expect, it } from 'vitest';
import { padMs } from '@acme/test-utils';
import { clientSearch } from './index.ts';

const PER_TEST_MS = 2040;

describe('client-search', () => {
  it('case 1', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSearch('case-1')).toContain('case-1');
  });

  it('case 2', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSearch('case-2')).toContain('case-2');
  });

  it('case 3', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSearch('case-3')).toContain('case-3');
  });

  it('case 4', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSearch('case-4')).toContain('case-4');
  });

  it('case 5', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSearch('case-5')).toContain('case-5');
  });

  it('case 6', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSearch('case-6')).toContain('case-6');
  });

  it('case 7', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSearch('case-7')).toContain('case-7');
  });

  it('case 8', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSearch('case-8')).toContain('case-8');
  });

  it('case 9', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSearch('case-9')).toContain('case-9');
  });

  it('case 10', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSearch('case-10')).toContain('case-10');
  });

  it('case 11', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSearch('case-11')).toContain('case-11');
  });

  it('case 12', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSearch('case-12')).toContain('case-12');
  });

  it('case 13', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSearch('case-13')).toContain('case-13');
  });

  it('case 14', async () => {
    await padMs(PER_TEST_MS);
    expect(clientSearch('case-14')).toContain('case-14');
  });
});
