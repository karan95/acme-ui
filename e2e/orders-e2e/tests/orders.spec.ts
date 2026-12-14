import { expect, test } from '@playwright/test';

const PAD_MS = Math.round(6010 * (process.env.ACME_PAD === '0' ? 0 : Number(process.env.ACME_WORKLOAD_SCALE ?? '1')));

test('@smoke orders renders', async ({ page }) => {
  await page.goto('./index.html?route=orders');
  await expect(page.getByTestId('mfe-title')).toHaveText('acme orders');
});

test('orders journey 1', async ({ page }) => {
  await page.goto('./index.html?route=orders');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('orders journey 2', async ({ page }) => {
  await page.goto('./index.html?route=orders');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('orders journey 3', async ({ page }) => {
  await page.goto('./index.html?route=orders');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('orders journey 4', async ({ page }) => {
  await page.goto('./index.html?route=orders');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('orders journey 5', async ({ page }) => {
  await page.goto('./index.html?route=orders');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('orders journey 6', async ({ page }) => {
  await page.goto('./index.html?route=orders');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('orders journey 7', async ({ page }) => {
  await page.goto('./index.html?route=orders');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('orders journey 8', async ({ page }) => {
  await page.goto('./index.html?route=orders');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});
