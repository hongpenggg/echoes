import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';

/** Starts a free debate from the home page and waits for the first reply. */
export async function startDebate(page: Page) {
  await page.goto('/');
  await page
    .getByLabel('Your answer')
    .fill('Justice is giving people what they deserve, because desert is what makes it fair.');
  await page.getByRole('button', { name: 'Start the debate' }).click();
  await expect(page.getByText('Mock reply').first()).toBeVisible();
}

export async function say(page: Page, text: string) {
  const replies = page.getByText('Mock reply');
  const before = await replies.count();
  await page.getByRole('textbox').fill(text);
  await page.getByRole('button', { name: 'Send', exact: true }).click();
  await expect.poll(() => replies.count()).toBeGreaterThan(before);
}

export async function expectNoOverflow(page: Page) {
  const extra = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(extra, `horizontal overflow at ${page.url()}`).toBeLessThanOrEqual(0);
}

export async function expectAccessible(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  expect(
    violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
  ).toEqual([]);
}
