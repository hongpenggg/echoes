import { expect, test } from '@playwright/test';
import { expectAccessible, expectNoOverflow } from './helpers.js';

test('convene a roundtable, step in, read the analysis and find it again', async ({ page }) => {
  await page.goto('/arena');
  await page.getByRole('link', { name: 'Set up a roundtable' }).click();
  await page.getByLabel('Question for the table').fill('Is it ever right to lie?');
  await page.getByRole('button', { name: 'Choose participants' }).click();
  await page.getByRole('checkbox', { name: /Socrates/ }).check();
  await page.getByRole('checkbox', { name: /Immanuel Kant/ }).check();
  await page.getByRole('button', { name: 'Done' }).click();
  await expectAccessible(page);
  await page.getByRole('button', { name: 'Open the roundtable' }).click();

  const replies = page.getByRole('region', { name: 'Transcript' }).getByRole('article');
  await page.getByRole('button', { name: 'Start the discussion' }).click();
  await expect(replies).toHaveCount(2);
  await page.getByRole('textbox').fill('What if the lie saves a life?');
  await page.getByLabel('To', { exact: true }).selectOption('kant');
  await page.getByRole('button', { name: 'Send', exact: true }).click();
  await expect(replies).toHaveCount(4);
  await page.getByRole('button', { name: 'Summarise' }).click();
  await expect(page.getByRole('article', { name: 'Moderator summary' })).toBeVisible();
  await expectAccessible(page);

  await page.getByRole('tab', { name: 'Analysis' }).click();
  await expect(page.getByText('No one wins a roundtable')).toBeVisible();
  await expectAccessible(page);

  await page.reload();
  await expect(replies).toHaveCount(5);
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await expectNoOverflow(page);
  }
  await page.setViewportSize({ width: 320, height: 700 });
  await page.getByRole('button', { name: 'Claims and analysis' }).click();
  await expect(page.getByRole('dialog').getByText('Challenged')).toBeVisible();
  await expectAccessible(page);
  await page.getByRole('button', { name: 'Close' }).click();

  await page.goto('/journey');
  await expect(page.getByRole('link', { name: /Is it ever right to lie/ })).toBeVisible();
  await page.goto('/roundtable');
  await expectNoOverflow(page);
});
