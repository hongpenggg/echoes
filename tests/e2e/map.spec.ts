import { expect, test } from '@playwright/test';
import { expectAccessible, expectNoOverflow, say, startDebate } from './helpers.js';

test('makes a map on request and reads it as a graph and as an outline', async ({ page }) => {
  await startDebate(page);
  await say(page, 'In every case where desert can be known, yes, though that is rare.');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${page.url()}/map`);

  await page.getByRole('button', { name: 'Make the argument map' }).click();
  await expect(page.getByRole('tab', { name: 'Map', selected: true })).toBeVisible();
  await expect(page.getByRole('button', { name: /^Central claim/ })).toBeVisible();
  await page.getByRole('button', { name: 'Fit all' }).click();
  await expectNoOverflow(page);
  await expectAccessible(page);

  await page.getByRole('tab', { name: 'Outline' }).click();
  await page.getByRole('button', { name: /^Central claim/ }).click();
  const pane = page.getByRole('complementary', { name: 'Point' });
  await expect(pane.getByRole('link', { name: 'Read it in the transcript' })).toBeVisible();
  await expect(pane.getByRole('heading', { name: 'Point' })).toBeFocused();
  await expectAccessible(page);
  await page.keyboard.press('Escape');
  await expect(pane).toBeHidden();

  await page.setViewportSize({ width: 320, height: 700 });
  await page.reload();
  await expect(page.getByRole('tab', { name: 'Outline', selected: true })).toBeVisible();
  await expectNoOverflow(page);
  await page.getByRole('button', { name: /^Central claim/ }).click();
  await expect(page.getByRole('dialog', { name: 'Point' })).toBeVisible();
  await expectAccessible(page);
  await page.getByRole('button', { name: 'Close' }).click();
  await page.getByRole('tab', { name: 'Map' }).click();
  await expect(page.getByRole('toolbar', { name: 'Map view' })).toBeVisible();
  await expectNoOverflow(page);
});
