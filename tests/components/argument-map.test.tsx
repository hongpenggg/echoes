import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import ArgumentMapPage from '../../pages/ArgumentMapPage.js';
import { createSession, getSession, updateSession } from '../../services/sessions.js';

function debate({ exchange = true, map = false, later = false } = {}) {
  const { id } = createSession({
    thinkerId: 'socrates',
    topic: 'What is justice?',
    format: 'free',
    difficulty: 'standard',
  });
  updateSession(id, (s) => ({
    ...s,
    messages: exchange
      ? [
          { id: 'u1', role: 'user', text: 'Justice is keeping promises.', timestamp: 1_000 },
          {
            id: 'o1',
            role: 'opponent',
            text: 'Even to a thief?',
            timestamp: later ? 9_000 : 2_000,
          },
        ]
      : [],
    argumentMap: map
      ? {
          id: 'm',
          sessionId: id,
          version: 1,
          truncated: false,
          updatedAt: 5_000,
          nodes: [
            {
              id: 't',
              kind: 'thesis',
              text: 'Promises must be kept',
              speaker: 'user',
              messageIds: ['u1'],
              uncertain: false,
            },
            {
              id: 'o',
              kind: 'objection',
              text: 'Not to a thief',
              speaker: 'opponent',
              messageIds: ['o1'],
              uncertain: true,
            },
          ],
          edges: [{ id: 'e1', sourceId: 'o', targetId: 't', kind: 'refutes' }],
        }
      : undefined,
  }));
  return id;
}

const open = (id: string) =>
  render(
    <MemoryRouter initialEntries={[`/debate/${id}/map`]}>
      <Routes>
        <Route path="/debate/:sessionId/map" element={<ArgumentMapPage />} />
      </Routes>
    </MemoryRouter>,
  );

const outline = async () => userEvent.click(screen.getByRole('tab', { name: 'Outline' }));

describe('argument map page', () => {
  it('handles a debate that is not here, and one with nothing to map', () => {
    const { unmount } = open('nope');
    expect(screen.getByText('This debate is not on this device.')).toBeInTheDocument();
    unmount();
    open(debate({ exchange: false }));
    expect(screen.getByText('There is nothing to map yet.')).toBeInTheDocument();
  });

  it('makes no request until asked, and reports a failure', async () => {
    const fetch = vi.fn().mockRejectedValue(new TypeError('offline'));
    vi.stubGlobal('fetch', fetch);
    const id = debate();
    open(id);
    expect(fetch).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('button', { name: 'Make the argument map' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('The map could not be made');
    expect(getSession(id)!.argumentMap).toBeUndefined();
  });

  it('says when the debate has moved on', () => {
    open(debate({ map: true, later: true }));
    expect(screen.getByText('The debate has moved on since this map')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Update the map' })).toBeEnabled();
  });

  it('reads as an outline, opens a point with its message, and filters by speaker', async () => {
    const id = debate({ map: true });
    open(id);
    await outline();
    expect(screen.getByText('Challenges the point above')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /Not to a thief/ }));
    // jsdom is 1024px wide, so the detail sits in the side pane.
    const pane = screen.getByRole('complementary', { name: 'Point' });
    expect(within(pane).getByText('Even to a thief?')).toBeInTheDocument();
    expect(within(pane).getByRole('link', { name: 'Read it in the transcript' })).toHaveAttribute(
      'href',
      `/debate/${id}/report#message-o1`,
    );
    await userEvent.click(within(pane).getByRole('button', { name: 'Promises must be kept' }));
    expect(within(pane).getByText('This point is challenged by')).toBeInTheDocument();
    await userEvent.click(within(pane).getByRole('button', { name: 'Close detail' }));
    await userEvent.click(screen.getByText('Filters'));
    await userEvent.click(screen.getByRole('button', { name: 'Socrates' }));
    expect(screen.getByRole('status')).toHaveTextContent('Showing 1 of 2 points');
    expect(screen.queryByText('Not to a thief')).not.toBeInTheDocument();
  });
});
