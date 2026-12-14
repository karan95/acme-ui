import { expect, test } from '@playwright/test';

const PAD_MS = Math.round(7240 * (process.env.ACME_PAD === '0' ? 0 : Number(process.env.ACME_WORKLOAD_SCALE ?? '1')));

test('@smoke admin renders', async ({ page }) => {
  await page.goto('./index.html?route=admin');
  await expect(page.getByTestId('mfe-title')).toHaveText('acme admin');
});

test('admin journey 1', async ({ page }) => {
  await page.goto('./index.html?route=admin');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('admin journey 2', async ({ page }) => {
  await page.goto('./index.html?route=admin');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('admin journey 3', async ({ page }) => {
  await page.goto('./index.html?route=admin');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('admin journey 4', async ({ page }) => {
  await page.goto('./index.html?route=admin');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('admin journey 5', async ({ page }) => {
  await page.goto('./index.html?route=admin');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('admin journey 6', async ({ page }) => {
  await page.goto('./index.html?route=admin');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});
