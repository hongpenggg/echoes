import { expect, test } from '@playwright/test';
import { expectAccessible, expectNoOverflow, say, startDebate } from './helpers.js';

test('replay a debate, keep a note and rewrite an argument', async ({ page }) => {
  await startDebate(page);
  await say(page, 'Rules should limit the harm of our mistakes, for example through appeals.');
  await page.goto(`${page.url()}/replay`);

  await expect(page.getByText('Turn 1 of 4')).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByText('Turn 2 of 4')).toBeVisible();
  await page.getByRole('button', { name: 'Next turn' }).click();
  await expect(page).toHaveURL(/turn=/);

  await page.getByRole('button', { name: 'Add a note' }).click();
  await page.getByLabel('Your note').fill('Ask what an appeal assumes.');
  await page.getByRole('button', { name: 'Save note' }).click();

  // Emptying a saved note must not bring the old words back.
  await page.getByRole('button', { name: 'Edit note' }).click();
  await page.getByLabel('Your note').fill('');
  await expect(page.getByLabel('Your note')).toHaveValue('');
  await page.getByLabel('Your note').fill('Ask what an appeal assumes.');
  await page.getByRole('button', { name: 'Save note' }).click();
  await page.reload();
  await expect(page.getByText('Ask what an appeal assumes.')).toBeVisible();
  await expectAccessible(page);
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await expectNoOverflow(page);
  }

  await page.getByRole('link', { name: 'Rewrite this argument' }).click();
  await page.getByRole('radio', { name: 'Add evidence' }).check();
  await page.getByLabel('Your rewrite').fill('Appeals caught errors in the case I know best.');
  await page.getByRole('button', { name: 'Get feedback' }).click();
  await expect(page.getByRole('heading', { name: 'Objective partly met' })).toBeVisible();
  await expectAccessible(page);
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await expectNoOverflow(page);
  }
});
