import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import ReplayPage from '../../pages/ReplayPage.js';
import { createSession, getSession, updateSession } from '../../services/sessions.js';

const ORIGINAL = 'Justice is keeping your promises.';

function open(query = '') {
  const { id } = createSession({
    thinkerId: 'socrates',
    topic: 'What is justice?',
    format: 'free',
    difficulty: 'standard',
  });
  updateSession(id, (s) => ({
    ...s,
    messages: [
      { id: 'u1', role: 'user', text: ORIGINAL, timestamp: 1 },
      { id: 'o1', role: 'opponent', text: 'Even to a thief?', timestamp: 2 },
    ],
  }));
  render(
    <MemoryRouter initialEntries={[`/debate/${id}/replay${query}`]}>
      <Routes>
        <Route path="/debate/:sessionId/replay" element={<ReplayPage />} />
      </Routes>
    </MemoryRouter>,
  );
  return id;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

describe('replay', () => {
  it('opens at the linked turn and moves with arrow keys, but not while typing', async () => {
    open('?turn=o1');
    expect(screen.getByText('Turn 2 of 2')).toBeVisible();
    await userEvent.keyboard('{ArrowLeft}');
    expect(screen.getByText('Turn 1 of 2')).toBeVisible();
    await userEvent.click(screen.getByRole('button', { name: 'Add a note' }));
    await userEvent.type(screen.getByLabelText('Your note'), 'ab{ArrowRight}');
    expect(screen.getByText('Turn 1 of 2')).toBeVisible();
  });

  it('says when a linked turn does not exist', () => {
    open('?turn=nope');
    expect(screen.getByText(/not in this debate/)).toBeVisible();
  });
});

describe('rewrite', () => {
  it('asks for an objective and a changed text before calling the AI', async () => {
    const fetch = vi.fn();
    vi.stubGlobal('fetch', fetch);
    open('?turn=u1&rewrite=1');
    const ask = screen.getByRole('button', { name: 'Get feedback' });
    await userEvent.click(ask);
    expect(screen.getByRole('alert')).toHaveTextContent('Choose what you want to improve');
    await userEvent.click(screen.getByRole('radio', { name: 'Add evidence' }));
    await userEvent.click(screen.getByRole('button', { name: 'Start from my original' }));
    await userEvent.click(ask);
    expect(screen.getByRole('alert')).toHaveTextContent('same as your original');
    expect(fetch).not.toHaveBeenCalled();
  });

  it('keeps the draft and the attempt when feedback fails, then retries', async () => {
    const fetch = vi
      .fn()
      .mockResolvedValueOnce(
        json(
          {
            error: {
              code: 'provider_unavailable',
              message: 'The AI service is unavailable.',
              retryable: true,
              requestId: 'abc12345',
            },
          },
          503,
        ),
      )
      .mockResolvedValueOnce(
        json({ objectiveMet: 'yes', explanation: 'Good.', improved: [], remaining: [] }),
      );
    vi.stubGlobal('fetch', fetch);
    const id = open('?turn=u1&rewrite=1');
    await userEvent.click(screen.getByRole('radio', { name: 'Add evidence' }));
    await userEvent.type(screen.getByLabelText('Your rewrite'), 'Promises build trust.');
    await userEvent.click(screen.getByRole('button', { name: 'Get feedback' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('unavailable');
    expect(screen.getByLabelText('Your rewrite')).toHaveValue('Promises build trust.');
    expect(getSession(id)!.revisions).toHaveLength(1);
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByRole('heading', { name: 'Objective met' })).toBeVisible();
    expect(getSession(id)!.revisions).toHaveLength(1);
    expect(getSession(id)!.messages[0]!.text).toBe(ORIGINAL);
  });
});
