import { expect, test } from '@playwright/test';

const PAD_MS = Math.round(5697 * (process.env.ACME_PAD === '0' ? 0 : Number(process.env.ACME_WORKLOAD_SCALE ?? '1')));

test('@smoke checkout renders', async ({ page }) => {
  await page.goto('./index.html?route=checkout');
  await expect(page.getByTestId('mfe-title')).toHaveText('acme checkout');
});

test('checkout journey 1 @flaky-demo', async ({ page }) => {
  await page.goto('./index.html?route=checkout');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
  // SPEC-010 R-6: deliberately flaky. Fails only on the first attempt (so a retry passes: a real flake), ~20% of runs.
  // ACME_FLAKY_RATE=1 forces it, for the demo.
  if (test.info().retry === 0 && Math.random() < Number(process.env.ACME_FLAKY_RATE ?? '0.2')) throw new Error('simulated flaky failure');
});

test('checkout journey 2', async ({ page }) => {
  await page.goto('./index.html?route=checkout');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('checkout journey 3', async ({ page }) => {
  await page.goto('./index.html?route=checkout');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('checkout journey 4', async ({ page }) => {
  await page.goto('./index.html?route=checkout');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('checkout journey 5', async ({ page }) => {
  await page.goto('./index.html?route=checkout');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('checkout journey 6', async ({ page }) => {
  await page.goto('./index.html?route=checkout');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('checkout journey 7', async ({ page }) => {
  await page.goto('./index.html?route=checkout');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});
