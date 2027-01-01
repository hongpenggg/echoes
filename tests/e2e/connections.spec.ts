import { expect, test } from '@playwright/test';
import { expectAccessible, expectNoOverflow } from './helpers.js';

test('the map can be focused and a connection explained with its source', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/library/connections?focus=nietzsche');
  await page.getByRole('button', { name: 'Friedrich Nietzsche criticised Plato' }).click();
  const pane = page.getByRole('complementary', { name: 'Connection' });
  await expect(pane.getByRole('link', { name: /Beyond Good and Evil/ })).toBeVisible();
  await expectNoOverflow(page);
  await expectAccessible(page);

  await page.getByRole('button', { name: 'Show everyone' }).click();
  await expect(page).toHaveURL(/\/library\/connections$/);
  await expect(page.getByText('Showing 45 of 45 connections')).toBeVisible();
  await expectAccessible(page);
});

test('the list is searchable and is what a phone shows first', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/library/connections');
  await expect(page.getByRole('tab', { name: 'List' })).toHaveAttribute('aria-selected', 'true');
  await page.getByRole('searchbox', { name: 'Search connections' }).fill('lovelace');
  await expect(page.getByText('Showing 1 of 45 connections')).toBeVisible();
  await page.getByText('Alan Turing criticised Ada Lovelace').click();
  await page.getByRole('button', { name: 'Focus on Ada Lovelace' }).click();
  await expect(page).toHaveURL(/focus=ada_lovelace/);
  await expectNoOverflow(page);
  await expectAccessible(page);
});

test('an unknown focus is explained', async ({ page }) => {
  await page.goto('/library/connections?focus=nobody');
  await expect(page.getByText('That person or idea is not on the map yet')).toBeVisible();
});
