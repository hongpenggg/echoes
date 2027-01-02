import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import { CRITERIA, type DebateEvaluation } from '../../domain/evaluation.js';
import ReportPage from '../../pages/ReportPage.js';
import { createSession, getSession, updateSession } from '../../services/sessions.js';

const ANSWER = 'Justice is keeping your promises, even when it costs you.';

function debate(withExchange = true) {
  const { id } = createSession({
    thinkerId: 'socrates',
    topic: 'What is justice?',
    format: 'free',
    difficulty: 'standard',
  });
  if (withExchange) {
    updateSession(id, (s) => ({
      ...s,
      status: 'completed',
      endedBy: 'user',
      messages: [
        { id: 'u1', role: 'user', text: ANSWER, timestamp: 1_000, intent: 'argue' },
        { id: 'o1', role: 'opponent', text: 'Even a promise to a thief?', timestamp: 2_000 },
      ],
    }));
  }
  return id;
}

const ref = [{ messageId: 'u1', excerpt: 'keeping your promises' }];
const evaluation: DebateEvaluation = {
  criteria: CRITERIA.map(({ id }) => ({
    id,
    score: id === 'clarity' ? 4 : null,
    summary: `Note on ${id}.`,
    evidence: id === 'clarity' ? ref : [],
    improvement: '',
  })),
  strongest: { text: 'A clear definition.', evidence: ref },
  weakest: null,
  bestEngagement: null,
  unansweredObjection: null,
  assumptions: [],
  concessions: [],
  evidenceQuality: '',
  nextSteps: ['Test your definition against a hard case.'],
  truncated: false,
  evaluatedAt: 3_000,
};

const open = (id: string) =>
  render(
    <MemoryRouter initialEntries={[`/debate/${id}/report`]}>
      <Routes>
        <Route path="/debate/:sessionId/report" element={<ReportPage />} />
        <Route path="/journey" element={<p>Journey page</p>} />
      </Routes>
    </MemoryRouter>,
  );

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

describe('ReportPage', () => {
  it('shows no scores or findings before feedback is asked for', () => {
    const fetch = vi.fn();
    vi.stubGlobal('fetch', fetch);
    open(debate());
    expect(screen.getByRole('button', { name: 'Get feedback' })).toBeVisible();
    expect(screen.queryByText(/of 5/)).not.toBeInTheDocument();
    expect(screen.queryByText('Skill by skill')).not.toBeInTheDocument();
    expect(screen.queryByText('Strongest argument')).not.toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });

  it('says why there is nothing to review', () => {
    open(debate(false));
    expect(screen.getByText(/nothing to review yet/)).toBeVisible();
    expect(screen.queryByRole('button', { name: 'Get feedback' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Continue the debate' })).toBeVisible();
  });

  it('renders unassessed criteria as not enough evidence, with no number or fill', () => {
    const id = debate();
    updateSession(id, (s) => ({ ...s, evaluation }));
    const { container } = open(id);
    expect(screen.getAllByText('Not enough evidence')).toHaveLength(CRITERIA.length - 1);
    expect(screen.getAllByText(/\d of 5/)).toHaveLength(1);
    expect(screen.getByText('4 of 5, Strong')).toBeInTheDocument();
    expect(container.querySelectorAll('[data-filled="true"]')).toHaveLength(4);
    // Null findings leave no heading behind.
    expect(screen.queryByText('Least supported argument')).not.toBeInTheDocument();
  });

  it('jumps from a quotation to the message, and back', async () => {
    const id = debate();
    updateSession(id, (s) => ({ ...s, evaluation }));
    open(id);
    const section = screen.getByRole('region', { name: 'Strongest argument' });
    const quote = within(section).getByRole('link');
    await userEvent.click(quote);
    expect(document.getElementById('message-u1')).toHaveFocus();
    await userEvent.click(screen.getByRole('button', { name: 'Back to the feedback' }));
    expect(quote).toHaveFocus();
  });

  it('shows an error when the review fails, and retries', async () => {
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
      .mockResolvedValueOnce(json(evaluation));
    vi.stubGlobal('fetch', fetch);
    const id = debate();
    open(id);
    await userEvent.click(screen.getByRole('button', { name: 'Get feedback' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('The AI service is unavailable.');
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    await waitFor(() => expect(screen.getByText('Skill by skill')).toBeVisible());
    // Server time must not make fresh feedback look out of date.
    expect(getSession(id)?.evaluation?.evaluatedAt).toBeGreaterThan(2_000);
    expect(screen.queryByRole('button', { name: 'Update the feedback' })).not.toBeInTheDocument();
  });

  it('offers an update when messages came after the feedback', () => {
    const id = debate();
    updateSession(id, (s) => ({ ...s, evaluation: { ...evaluation, evaluatedAt: 1_500 } }));
    open(id);
    expect(screen.getByRole('button', { name: 'Update the feedback' })).toBeVisible();
  });

  it('deletes only after confirmation', async () => {
    const id = debate();
    open(id);
    await userEvent.click(screen.getByRole('button', { name: 'Delete debate' }));
    expect(getSession(id)).toBeDefined();
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(getSession(id)).toBeUndefined();
    expect(screen.getByText('Journey page')).toBeVisible();
  });
});
