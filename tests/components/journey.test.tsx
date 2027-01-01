import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import JourneyPage from '../../pages/JourneyPage.js';
import { createSession, getSession, sessionStore, updateSession } from '../../services/sessions.js';

const make = (topic: string) =>
  createSession({ thinkerId: 'socrates', topic, format: 'free', difficulty: 'standard' }).id;

const open = () =>
  render(
    <MemoryRouter>
      <JourneyPage />
    </MemoryRouter>,
  );

const options = (title: string) =>
  userEvent.click(screen.getByRole('button', { name: `Options for ${title}` }));

describe('JourneyPage', () => {
  it('offers a first debate when there are none', () => {
    open();
    expect(screen.getByRole('link', { name: 'Start a debate' })).toHaveAttribute('href', '/arena');
    expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
  });

  it('searches and filters', async () => {
    make('What is justice?');
    const done = make('Is virtue teachable?');
    updateSession(done, (s) => ({ ...s, status: 'completed' }));
    open();
    await userEvent.click(screen.getByRole('button', { name: 'Finished' }));
    expect(screen.queryByText('What is justice?')).not.toBeInTheDocument();
    await userEvent.type(screen.getByRole('searchbox'), 'zzz');
    expect(screen.getByText('No debate matches.')).toBeVisible();
    await userEvent.click(screen.getByRole('button', { name: 'Show all debates' }));
    expect(screen.getByText('What is justice?')).toBeVisible();
  });

  it('renames a debate', async () => {
    const id = make('What is justice?');
    open();
    await options('What is justice?');
    const name = screen.getByRole('textbox', { name: 'Name' });
    await userEvent.clear(name);
    await userEvent.type(name, 'Promises');
    await userEvent.click(screen.getByRole('button', { name: 'Save name' }));
    expect(getSession(id)?.title).toBe('Promises');
    expect(screen.getByText('Promises')).toBeVisible();
  });

  it('deletes a debate only after confirmation', async () => {
    const id = make('What is justice?');
    open();
    await options('What is justice?');
    await userEvent.click(screen.getByRole('button', { name: 'Delete debate' }));
    expect(getSession(id)).toBeDefined();
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(getSession(id)).toBeUndefined();
  });

  it('deletes everything only once the word is typed', async () => {
    make('What is justice?');
    open();
    await userEvent.click(screen.getByRole('button', { name: 'Delete everything' }));
    const confirm = screen.getAllByRole('button', { name: 'Delete everything' })[1]!;
    expect(confirm).toBeDisabled();
    await userEvent.type(screen.getByRole('textbox'), 'delete');
    await userEvent.click(confirm);
    expect(sessionStore.get()).toHaveLength(0);
    expect(screen.getByText(/has been deleted/)).toBeVisible();
  });
});
