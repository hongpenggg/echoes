import { expect, test, type Page } from '@playwright/test';
import { expectAccessible, expectNoOverflow } from './helpers.js';

async function check(page: Page) {
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await expectNoOverflow(page);
  }
  await expectAccessible(page);
}

test('a simulation from briefing to review, resumed after a reload', async ({ page }) => {
  await page.goto('/simulations');
  await check(page);
  await page.getByRole('link', { name: 'Read the briefing' }).first().click();
  await expect(page.getByText('No AI is used while you play')).toBeVisible();
  await check(page);
  await page.getByRole('button', { name: 'Start the simulation' }).first().click();
  await check(page);

  const confirm = page.getByRole('button', { name: 'Confirm your decision' });
  const onward = page.getByRole('button', { name: /next decision|See the review/ });
  const review = page.getByRole('heading', { name: 'What really happened' });
  await page.getByRole('radio').first().check();
  await confirm.click();
  await expect(page.getByRole('heading', { name: 'What followed' })).toBeVisible();
  await check(page);
  await page.reload();
  await expect(page.getByText(/Decision 2 of/)).toBeVisible();

  while (!(await review.isVisible())) {
    await page.getByRole('radio').first().check();
    await confirm.click();
    await onward.click();
    await expect(confirm.or(review)).toBeVisible();
  }
  await page.getByLabel('What did you prioritise, and what did you overlook?').fill('Speed.');
  await check(page);
  await page.reload();
  await expect(page.getByLabel('What did you prioritise, and what did you overlook?')).toHaveValue(
    'Speed.',
  );
});
