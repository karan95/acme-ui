import { expect, test } from '@playwright/test';

const PAD_MS = Math.round(6495 * (process.env.ACME_PAD === '0' ? 0 : Number(process.env.ACME_WORKLOAD_SCALE ?? '1')));

test('@smoke catalog renders', async ({ page }) => {
  await page.goto('./index.html?route=catalog');
  await expect(page.getByTestId('mfe-title')).toHaveText('acme catalog');
});

test('catalog journey 1', async ({ page }) => {
  await page.goto('./index.html?route=catalog');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('catalog journey 2', async ({ page }) => {
  await page.goto('./index.html?route=catalog');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('catalog journey 3', async ({ page }) => {
  await page.goto('./index.html?route=catalog');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('catalog journey 4', async ({ page }) => {
  await page.goto('./index.html?route=catalog');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('catalog journey 5', async ({ page }) => {
  await page.goto('./index.html?route=catalog');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('catalog journey 6', async ({ page }) => {
  await page.goto('./index.html?route=catalog');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('catalog journey 7', async ({ page }) => {
  await page.goto('./index.html?route=catalog');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('catalog journey 8', async ({ page }) => {
  await page.goto('./index.html?route=catalog');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});

test('catalog journey 9', async ({ page }) => {
  await page.goto('./index.html?route=catalog');
  await expect(page.getByTestId('mfe-title')).toBeVisible();
  await page.waitForTimeout(PAD_MS);
});
