import { expect, test } from '@playwright/test';
import { expectAccessible, expectNoOverflow } from './helpers.js';

const PAGES = [
  '/library',
  '/library/socrates',
  '/library/sherlock',
  '/compare',
  '/compare?a=socrates&b=confucius&theme=virtue',
];

for (const width of [320, 1440]) {
  test(`library, profiles and compare fit and are accessible at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const url of PAGES) {
      await page.goto(url);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await expectNoOverflow(page);
      await expectAccessible(page);
    }
  });
}

test('filter the library, read a source and compare', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 760 });
  await page.goto('/library');
  await page.getByRole('button', { name: 'Filters' }).click();
  await page.getByLabel('Tradition', { exact: true }).selectOption('Platonism');
  await expect(page).toHaveURL(/tradition=Platonism/);
  await page.getByRole('link', { name: /Plato/ }).click();

  await page.getByRole('button', { name: 'The Republic' }).first().click();
  const dialog = page.getByRole('dialog', { name: 'Source' });
  await expect(dialog.getByRole('link', { name: /opens another site/ })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();

  await page.getByRole('link', { name: 'Compare', exact: true }).click();
  await page.getByLabel('Second figure').selectOption('kant');
  await expect(page).toHaveURL(/a=plato&b=kant/);
  await expect(page.getByRole('link', { name: 'Ask them at a roundtable' })).toBeVisible();
});
