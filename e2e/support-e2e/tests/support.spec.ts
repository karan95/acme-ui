import { expect, test } from '@playwright/test';

const PAD_MS = Math.round(4503 * (process.env.ACME_PAD === '0' ? 0 : Number(process.env.ACME_WORKLOAD_SCALE ?? '1')));

test('@smoke support renders', async ({ page }) => {
  await page.goto('./index.html?route=support');
  await expect(page.getByTestId('mfe-title')).toHaveText('acme support');
});

test('support journey 1', async ({ page }) => {
  await page.goto('./index.html?route=support');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('support journey 2', async ({ page }) => {
  await page.goto('./index.html?route=support');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('support journey 3', async ({ page }) => {
  await page.goto('./index.html?route=support');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('support journey 4', async ({ page }) => {
  await page.goto('./index.html?route=support');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('support journey 5', async ({ page }) => {
  await page.goto('./index.html?route=support');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('support journey 6', async ({ page }) => {
  await page.goto('./index.html?route=support');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('support journey 7', async ({ page }) => {
  await page.goto('./index.html?route=support');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('support journey 8', async ({ page }) => {
  await page.goto('./index.html?route=support');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('support journey 9', async ({ page }) => {
  await page.goto('./index.html?route=support');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});
