import { expect, test } from '@playwright/test';

const PAD_MS = Math.round(6504 * (process.env.ACME_PAD === '0' ? 0 : Number(process.env.ACME_WORKLOAD_SCALE ?? '1')));

test('@smoke account renders', async ({ page }) => {
  await page.goto('./index.html?route=account');
  await expect(page.getByTestId('mfe-title')).toHaveText('acme account');
});

test('account journey 1', async ({ page }) => {
  await page.goto('./index.html?route=account');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('account journey 2', async ({ page }) => {
  await page.goto('./index.html?route=account');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('account journey 3', async ({ page }) => {
  await page.goto('./index.html?route=account');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('account journey 4', async ({ page }) => {
  await page.goto('./index.html?route=account');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('account journey 5', async ({ page }) => {
  await page.goto('./index.html?route=account');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('account journey 6', async ({ page }) => {
  await page.goto('./index.html?route=account');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('account journey 7', async ({ page }) => {
  await page.goto('./index.html?route=account');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('account journey 8', async ({ page }) => {
  await page.goto('./index.html?route=account');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('account journey 9', async ({ page }) => {
  await page.goto('./index.html?route=account');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});
