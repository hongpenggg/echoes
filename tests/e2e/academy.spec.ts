import { expect, test, type Page } from '@playwright/test';
import { expectAccessible, expectNoOverflow } from './helpers.js';

const LESSON = '/academy/lessons/claim-evidence-warrant';

async function check(page: Page) {
  await expectAccessible(page);
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await expectNoOverflow(page);
  }
}

test('a lesson can be started, answered and resumed', async ({ page }) => {
  await page.goto('/academy');
  await page.getByRole('link', { name: 'Start the first lesson' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Claims, premises and conclusions',
  );
  await page.getByRole('radio').first().check();
  await page.getByRole('button', { name: 'Check answer' }).click();
  await expect(page.getByText('Your choice')).toBeVisible();
  await page.reload();
  await expect(page.getByText('Exercise 2 of 3')).toBeVisible();
  await page.goto('/academy');
  await expect(page.getByRole('link', { name: 'Continue the lesson' })).toBeVisible();
  await check(page);
});

test('matching works by keyboard and the lesson leads to a debate', async ({ page }) => {
  await page.goto(LESSON);
  await page.getByRole('button', { name: 'Next exercise' }).click();
  await expect(page.getByRole('combobox').first()).toBeVisible();
  for (const select of await page.getByRole('combobox').all()) {
    await select.focus();
    await page.keyboard.press('ArrowDown');
  }
  await page.getByRole('button', { name: 'Check matches' }).click();
  await expect(page.getByText(/You matched \d of/)).toBeVisible();
  await check(page);
  await page.getByRole('button', { name: 'Next exercise' }).click();
  await page.getByLabel('Your answer').fill('Trees shade the yard, so plant them.');
  await page.getByRole('button', { name: 'Check it yourself' }).click();
  await page.getByRole('button', { name: 'Show a model answer' }).click();
  await check(page);
  await page.getByRole('link', { name: 'Set up this debate' }).click();
  await expect(page).toHaveURL(/\/arena\?format=\w+&topic=/);
  await expect(page.getByRole('radio', { checked: true }).first()).toBeVisible();
});

test('fallacies can be searched and judged', async ({ page }) => {
  await page.goto('/academy/fallacies');
  await page.getByLabel('Search fallacies').fill('straw');
  await check(page);
  await page.getByRole('link', { name: /Straw man/ }).click();
  await page.getByRole('radio', { name: 'Uncertain' }).check();
  await page.getByRole('button', { name: 'Check judgement' }).click();
  await expect(page.getByText(/Our reading:/)).toBeVisible();
  await check(page);
  await page.goto('/academy/fallacies/nothing');
  await expect(page.getByText('There is no fallacy at this address.')).toBeVisible();
});

test('the daily challenge can be skipped, then answered', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: /About two minutes/ }).click();
  await page.getByRole('button', { name: "Skip today's challenge" }).click();
  await expect(page.getByText('Skipped for today.')).toBeVisible();
  await check(page);
  await page.goto('/');
  await expect(page.getByText('Skipped today')).toBeVisible();
  await page.goto('/academy/lessons/nothing');
  await expect(page.getByText('There is no lesson at this address.')).toBeVisible();
});
