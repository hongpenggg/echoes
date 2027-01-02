import { expect, test, type Page } from '@playwright/test';
import { expectAccessible, expectNoOverflow, startDebate } from './helpers';

async function checkLayout(page: Page) {
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await expectNoOverflow(page);
  }
  await expectAccessible(page);
}

const view = (page: Page, name: string) =>
  page.getByRole('navigation', { name: 'Journey' }).getByRole('link', { name }).click();

test('a journal entry started from a debate survives a reload without doubling', async ({
  page,
}) => {
  await startDebate(page);
  const sessionId = page.url().split('/').at(-1)!;
  await page.goto(`/journey/journal?type=reflection&session=${sessionId}`);
  await expect(page.getByRole('combobox', { name: 'Type' })).toHaveValue('reflection');
  await page.getByRole('textbox', { name: 'Title' }).fill('Desert is hard to know');
  await page.getByRole('textbox', { name: 'Entry' }).fill('I had no answer for luck.');
  await expect(page.getByText(/Saved in this browser at/)).toBeVisible();
  await page.reload();
  await expect(page.getByRole('textbox', { name: 'Title' })).toHaveValue('Desert is hard to know');
  await checkLayout(page);

  await page.getByRole('link', { name: 'All entries' }).click();
  await expect(page.getByRole('link', { name: /Desert is hard to know/ })).toHaveCount(1);
  await page.getByRole('searchbox').fill('nothing like this');
  await expect(page.getByText('No entry matches.')).toBeVisible();
  await checkLayout(page);
});

test('a position is recorded, revised and deleted', async ({ page }) => {
  await page.goto('/journey');
  await view(page, 'Beliefs');
  await page.getByRole('button', { name: 'Record a position' }).click();
  await page.getByRole('textbox', { name: 'The question' }).fill('Is lying ever right?');
  await page.getByRole('textbox', { name: 'Where you stand now' }).fill('Only to prevent harm.');
  await page.getByRole('spinbutton').fill('70');
  await checkLayout(page);
  await page.getByRole('button', { name: 'Save this position' }).click();
  await page.getByRole('button', { name: 'Add where you stand now' }).click();
  await page.getByText('Same view, but I understand the other side better').click();
  await page.getByRole('spinbutton').fill('70');
  await checkLayout(page);
  await page.getByRole('button', { name: 'Add to the timeline' }).click();
  await expect(page.getByRole('heading', { name: 'Where you started' })).toBeVisible();
  await expect(page.getByText('Latest')).toBeVisible();

  // Typed key by key: a half-typed year must not be saved or reset the field.
  const revisit = page.getByLabel('Look at it again on');
  await revisit.click({ position: { x: 20, y: 20 } });
  await page.keyboard.type('05012099', { delay: 40 });
  await expect(revisit).toHaveValue('2099-05-01');
  await expect(page.getByText(/listed on your overview from/)).toBeVisible();
  await checkLayout(page);
  await page.getByRole('button', { name: 'Delete this question' }).click();
  await page.getByRole('button', { name: 'Delete', exact: true }).click();
  await expect(page.getByText('You have not recorded a position yet.')).toBeVisible();
});

test('skills start empty, then show each assessed result with a way back to it', async ({
  page,
}) => {
  await page.goto('/journey/skills');
  await expect(page.getByText('No debate has been assessed yet.')).toBeVisible();
  await checkLayout(page);

  await startDebate(page);
  await page.goto(`${page.url()}/report`);
  await page.getByRole('button', { name: 'Get feedback' }).click();
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem('echoes:sessions')))
    .toContain('"evaluation"');
  await page.goto('/journey/skills');
  await expect(page.getByText('One assessed debate so far.').first()).toBeVisible();
  await checkLayout(page);
  await page
    .getByRole('list', { name: /oldest first/ })
    .first()
    .getByRole('link')
    .click();
  await expect(page).toHaveURL(/\/report$/);
});
