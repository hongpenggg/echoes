import { expect, test } from '@playwright/test';
import { expectAccessible, expectNoOverflow, say, startDebate } from './helpers.js';

const ROUTES = [
  '/',
  '/arena',
  '/library',
  '/library/socrates',
  '/library/connections',
  '/compare?a=plato&b=machiavelli',
  '/roundtable',
  '/simulations',
  '/academy',
  '/academy/fallacies',
  '/academy/daily',
  '/journey',
  '/journey/skills',
  '/journey/journal',
  '/journey/beliefs',
];
const WIDTHS = [320, 375, 768, 1024, 1440];

test('a debate survives a reload, gets feedback and stays in history', async ({ page }) => {
  await startDebate(page);
  await say(page, 'Where desert can be known, yes. I admit that is rare in practice.');

  await page.getByRole('textbox').fill('An unsent thought');
  await page.reload();
  await expect(page.getByRole('textbox')).toHaveValue('An unsent thought');
  await expect(page.getByText('I admit that is rare in practice').first()).toBeVisible();

  await page.goto(`${page.url()}/report`);
  await page.getByRole('button', { name: 'Get feedback' }).click();
  await expect(page.getByText('Strongest argument')).toBeVisible();

  await page.goto('/journey');
  await expect(page.getByRole('link', { name: /What is justice/ })).toBeVisible();
});

test('a failed reply keeps the message and can be retried', async ({ page }) => {
  await startDebate(page);
  await page.route('**/api/debate', (route) => route.abort());
  await page.getByRole('textbox').fill('This message must not be lost.');
  await page.getByRole('button', { name: 'Send', exact: true }).click();
  const retry = page.getByRole('button', { name: /try again/i });
  await expect(retry).toBeVisible();
  await expect(page.getByText('This message must not be lost.')).toBeVisible();

  await page.unroute('**/api/debate');
  await retry.click();
  await expect(retry).toBeHidden();
  await expect(page.getByText('This message must not be lost.').first()).toBeVisible();
});

for (const width of WIDTHS) {
  test(`pages fit at ${width}px`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.setViewportSize({ width, height: 800 });
    for (const route of ROUTES) {
      await page.goto(route);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await expectNoOverflow(page);
    }
    await startDebate(page);
    await expectNoOverflow(page);
    expect(errors).toEqual([]);
  });
}

test('pages have no automatically detectable accessibility problems', async ({ page }) => {
  for (const route of ROUTES) {
    await page.goto(route);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expectAccessible(page);
  }
  await startDebate(page);
  await expectAccessible(page);
});

test('an unknown address explains itself', async ({ page }) => {
  await page.goto('/no-such-page');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
});
