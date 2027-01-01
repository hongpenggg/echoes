import { expect, test, type Page } from '@playwright/test';
import { expectNoOverflow } from './helpers.js';

/** Starts a debate through the Arena, as a user would. */
async function setUp(page: Page, format: string, position?: string) {
  await page.goto(`/arena?topic=democracy&format=${format}`);
  if (position) await page.getByRole('radio', { name: position, exact: true }).check();
  await page.getByRole('button', { name: 'Start the debate' }).click();
  await expect(page).toHaveURL(/\/debate\/[^/]+$/);
}

const transcript = (page: Page) => page.getByRole('region', { name: 'Transcript' });

/** Sends text with the given button and waits until the input is free again. */
async function send(page: Page, text: string, button = 'Send') {
  const replies = transcript(page).getByText('Mock reply');
  const before = await replies.count();
  await page.getByRole('textbox').fill(text);
  await page.getByRole('button', { name: button, exact: true }).click();
  await expect.poll(() => replies.count()).toBeGreaterThan(before);
}

test('a formal debate moves through its four rounds and then stops', async ({ page }) => {
  await setUp(page, 'oxford', 'For');
  const current = page.getByRole('list', { name: 'Rounds' }).locator('[aria-current="step"]');
  for (const round of ['Opening', 'Rebuttal', 'Cross-examination', 'Closing']) {
    await expect(current).toContainText(round);
    await send(page, `My ${round} point is that citizens correct bad governments.`);
  }
  await expect(page.getByRole('textbox')).toBeHidden();
  await page.getByRole('button', { name: 'Review the debate' }).click();
  await expect(page).toHaveURL(/\/report$/);
});

test('Socratic questioning offers hints and counts down to a summary', async ({ page }) => {
  await setUp(page, 'socratic');
  await send(page, 'Authority is legitimate when people consent to it.');
  await expect(page.getByText('3 answers until the next summary')).toBeVisible();
  const replies = transcript(page).getByText('Mock reply');
  const before = await replies.count();
  await page.getByRole('button', { name: 'Give me a hint' }).click();
  await expect.poll(() => replies.count()).toBeGreaterThan(before);
  await expect(page.getByText('3 answers until the next summary')).toBeVisible();
});

test("devil's advocate needs a position and lets the user swap sides", async ({ page }) => {
  await page.goto('/arena?topic=democracy&format=devils_advocate');
  await page.getByRole('button', { name: 'Start the debate' }).click();
  await expect(page.getByText(/needs your position/).first()).toBeVisible();

  await page.getByRole('radio', { name: 'For', exact: true }).check();
  await page.getByRole('button', { name: 'Start the debate' }).click();
  await send(page, 'Slow decisions are a fair price for accountable ones.');
  await page.getByRole('button', { name: 'Swap sides' }).click();
  await expect(page.getByText(/arguing against your own position/)).toBeVisible();
});

test('steelmanning holds back the rebuttal until the restatement is fair', async ({ page }) => {
  await setUp(page, 'steelman', 'Against');
  await page.getByRole('button', { name: 'Hear the argument' }).click();
  await expect(transcript(page).getByText('Mock reply').first()).toBeVisible();
  await expect(page.getByRole('button', { name: 'Send', exact: true })).toBeHidden();
  await send(
    page,
    'Your argument is that a general claim has to survive its hardest case before we accept it.',
    'Check my restatement',
  );
  await expect(page.getByText('That is a fair restatement')).toBeVisible();
  await send(page, 'Most useful rules have exceptions, so that standard is too strict.');
});

test('a free debate can be summarised and only the user ends it', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 760 });
  await setUp(page, 'free');
  await send(page, 'I concede that you are right about everything.');
  await expect(page.getByRole('textbox')).toBeVisible();
  await page.getByRole('button', { name: 'Summarise both sides' }).click();
  await expect(transcript(page).getByText('Moderator').first()).toBeVisible();
  await expectNoOverflow(page);
});
