import { expect, test } from '@playwright/test';

const PAD_MS = Math.round(8715 * (process.env.ACME_PAD === '0' ? 0 : Number(process.env.ACME_WORKLOAD_SCALE ?? '1')));

test('@smoke cart renders', async ({ page }) => {
  await page.goto('./index.html?route=cart');
  await expect(page.getByTestId('mfe-title')).toHaveText('acme cart');
});

test('cart journey 1', async ({ page }) => {
  await page.goto('./index.html?route=cart');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('cart journey 2', async ({ page }) => {
  await page.goto('./index.html?route=cart');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('cart journey 3', async ({ page }) => {
  await page.goto('./index.html?route=cart');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('cart journey 4', async ({ page }) => {
  await page.goto('./index.html?route=cart');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('cart journey 5', async ({ page }) => {
  await page.goto('./index.html?route=cart');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});
