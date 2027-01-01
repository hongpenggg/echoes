import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import type { DebateFormatId } from '../../domain/formats.js';
import DebatePage from '../../pages/DebatePage.js';
import { createSession, draftStore, getSession } from '../../services/sessions.js';

const start = (format: DebateFormatId = 'free') =>
  createSession({ thinkerId: 'socrates', topic: 'Justice', format, difficulty: 'standard' });
const open = (id: string) =>
  render(
    <MemoryRouter initialEntries={[`/debate/${id}`]}>
      <Routes>
        <Route path="/debate/:sessionId" element={<DebatePage />} />
        <Route path="/debate/:sessionId/report" element={<p>REPORT PAGE</p>} />
      </Routes>
    </MemoryRouter>,
  );
const reply = () =>
  new Response(
    JSON.stringify({
      message: 'What do you mean by justice?',
      speaker: 'opponent',
      claims: [],
      sources: [],
      unverifiedReferences: [],
    }),
  );
const box = () => screen.getByRole<HTMLTextAreaElement>('textbox');
const button = (name: RegExp) => screen.getByRole('button', { name });

describe('DebatePage', () => {
  it('says when a debate does not exist', () => {
    open('missing');
    expect(screen.getByText(/not on this device/i)).toBeInTheDocument();
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  });

  it('keeps a draft across unmount', async () => {
    const s = start();
    const view = open(s.id);
    await userEvent.type(box(), 'Half a thought');
    view.unmount();
    expect(draftStore.get()[s.id]).toBe('Half a thought');
    open(s.id);
    expect(box()).toHaveValue('Half a thought');
  });

  it('shows an error with retry, keeps the message, and recovers', async () => {
    const fetch = vi
      .fn()
      .mockRejectedValueOnce(new TypeError('offline'))
      .mockImplementation(async () => reply());
    vi.stubGlobal('fetch', fetch);
    const s = start();
    open(s.id);
    await userEvent.type(box(), 'Justice is fairness.');
    await userEvent.click(button(/^send$/i));
    expect(await screen.findByRole('alert')).toHaveTextContent(/could not reach/i);
    const transcript = screen.getByRole('region', { name: /transcript/i });
    expect(within(transcript).getByText('Justice is fairness.')).toBeInTheDocument();
    expect(box()).toHaveValue('');
    await userEvent.click(button(/try again/i));
    expect(await screen.findByText('What do you mean by justice?')).toBeInTheDocument();
    expect(within(transcript).getAllByText('Justice is fairness.')).toHaveLength(1);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('lets the user take a failed message back', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));
    const s = start();
    open(s.id);
    await userEvent.type(box(), 'Let me rephrase.{Control>}{Enter}{/Control}');
    await userEvent.click(await screen.findByRole('button', { name: /edit my message/i }));
    expect(box()).toHaveValue('Let me rephrase.');
    expect(getSession(s.id)!.messages).toEqual([]);
  });

  it('asks before ending, and can be cancelled', async () => {
    const s = start();
    open(s.id);
    await userEvent.click(button(/^end/i));
    const dialog = screen.getByRole('dialog');
    await userEvent.click(within(dialog).getByRole('button', { name: /keep debating/i }));
    expect(getSession(s.id)!.status).toBe('active');
    await userEvent.click(button(/^end/i));
    await userEvent.click(
      within(screen.getByRole('dialog')).getByRole('button', { name: /end debate/i }),
    );
    expect(await screen.findByText('REPORT PAGE')).toBeInTheDocument();
    expect(getSession(s.id)!.status).toBe('completed');
  });

  it('disables ending and sending while a reply is on its way', async () => {
    let resolve!: (r: Response) => void;
    vi.stubGlobal(
      'fetch',
      vi.fn(() => new Promise<Response>((r) => (resolve = r))),
    );
    const s = start();
    open(s.id);
    await userEvent.type(box(), 'A claim');
    await userEvent.click(button(/^send$/i));
    expect(button(/^end/i)).toBeDisabled();
    await userEvent.type(box(), 'next');
    expect(button(/^send$/i)).toBeDisabled();
    resolve(reply());
    await waitFor(() => expect(button(/^end/i)).toBeEnabled());
  });

  it('offers no way to add to an ended debate that still has an unanswered message', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));
    const s = start();
    open(s.id);
    await userEvent.type(box(), 'Unanswered');
    await userEvent.click(button(/^send$/i));
    await screen.findByRole('alert');
    await userEvent.click(button(/^end/i));
    await userEvent.click(
      within(screen.getByRole('dialog')).getByRole('button', { name: /end debate/i }),
    );
    await screen.findByText('REPORT PAGE');
    open(s.id);
    expect(screen.queryByRole('button', { name: /try again/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /edit my message/i })).not.toBeInTheDocument();
  });
});
