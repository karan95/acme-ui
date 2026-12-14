import { expect, test } from '@playwright/test';

const PAD_MS = Math.round(6595 * (process.env.ACME_PAD === '0' ? 0 : Number(process.env.ACME_WORKLOAD_SCALE ?? '1')));

test('@smoke search renders', async ({ page }) => {
  await page.goto('./index.html?route=search');
  await expect(page.getByTestId('mfe-title')).toHaveText('acme search');
});

test('search journey 1', async ({ page }) => {
  await page.goto('./index.html?route=search');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('search journey 2', async ({ page }) => {
  await page.goto('./index.html?route=search');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('search journey 3', async ({ page }) => {
  await page.goto('./index.html?route=search');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('search journey 4', async ({ page }) => {
  await page.goto('./index.html?route=search');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('search journey 5', async ({ page }) => {
  await page.goto('./index.html?route=search');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('search journey 6', async ({ page }) => {
  await page.goto('./index.html?route=search');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('search journey 7', async ({ page }) => {
  await page.goto('./index.html?route=search');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});
