import { describe, expect, it } from 'vitest';
import { padMs, testUtils } from './index.ts';

const PER_TEST_MS = 4945;

describe('test-utils', () => {
  it('case 1', async () => {
    await padMs(PER_TEST_MS);
    expect(testUtils('case-1')).toContain('case-1');
  });

  it('case 2', async () => {
    await padMs(PER_TEST_MS);
    expect(testUtils('case-2')).toContain('case-2');
  });

  it('case 3', async () => {
    await padMs(PER_TEST_MS);
    expect(testUtils('case-3')).toContain('case-3');
  });

  it('case 4', async () => {
    await padMs(PER_TEST_MS);
    expect(testUtils('case-4')).toContain('case-4');
  });

  it('case 5', async () => {
    await padMs(PER_TEST_MS);
    expect(testUtils('case-5')).toContain('case-5');
  });

  it('case 6', async () => {
    await padMs(PER_TEST_MS);
    expect(testUtils('case-6')).toContain('case-6');
  });

  it('case 7', async () => {
    await padMs(PER_TEST_MS);
    expect(testUtils('case-7')).toContain('case-7');
  });

  it('case 8', async () => {
    await padMs(PER_TEST_MS);
    expect(testUtils('case-8')).toContain('case-8');
  });

  it('case 9', async () => {
    await padMs(PER_TEST_MS);
    expect(testUtils('case-9')).toContain('case-9');
  });
});
