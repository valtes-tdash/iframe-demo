import { test, expect } from '@playwright/test';

test('iframe内の標準操作を検証する', async ({ page }) => {
  await page.goto('http://localhost:8000');
  const frame = page.frameLocator('#tdash-test-frame');

  await frame.locator('#btn-click').click();
  await expect(frame.locator('#click-result')).toContainText('通常クリック済み');

  await frame.locator('#dblclick-cell').dblclick();
  await expect(frame.locator('#cell-editor')).toBeVisible();

  await frame.locator('#text-name').fill('tdash');
  await expect(frame.locator('#input-result')).toContainText('tdash');

  await frame.locator('#check-a').check();
  await frame.locator('#radio-pro').check();
  await expect(frame.locator('#choice-result')).toContainText('radio=pro');

  await frame.locator('#select-single').selectOption('osaka');
  await expect(frame.locator('#select-result')).toContainText('single=osaka');
});
