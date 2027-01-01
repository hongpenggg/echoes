import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { describe, expect, it } from 'vitest';
import { AnalysisPanel } from '../../components/debate/AnalysisPanel.js';
import ComparePage from '../../pages/ComparePage.js';
import LibraryPage from '../../pages/LibraryPage.js';
import ThinkerPage from '../../pages/ThinkerPage.js';
import { createSession, getSession, updateSession } from '../../services/sessions.js';

function Address() {
  const { search } = useLocation();
  return <span data-testid="search">{search}</span>;
}

const open = (url: string) =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <Routes>
        <Route path="/library" element={<LibraryPage />} />
        <Route path="/library/:slug" element={<ThinkerPage />} />
        <Route path="/compare" element={<ComparePage />} />
      </Routes>
      <Address />
    </MemoryRouter>,
  );

describe('Library filters', () => {
  it('reads filters from the address and clears them all', async () => {
    open('/library?tradition=Platonism');
    expect(screen.getByLabelText('Tradition')).toHaveValue('Platonism');
    expect(screen.getByText(/^1 of \d+ figures$/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Clear all' }));
    expect(screen.getByTestId('search')).toHaveTextContent(/^$/);
    expect(screen.getByLabelText('Tradition')).toHaveValue('');
  });
});

describe('Profile', () => {
  it('opens the source card behind a statement', async () => {
    open('/library/socrates');
    await userEvent.click(screen.getAllByRole('button', { name: 'Crito' })[0]!);
    const dialog = screen.getByRole('dialog', { name: 'Source' });
    expect(within(dialog).getByText('Benjamin Jowett')).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: /opens another site/ })).toHaveAttribute(
      'rel',
      'noopener noreferrer',
    );
  });

  it('marks fiction and still works without a full profile', () => {
    open('/library/sherlock');
    expect(screen.getByText(/This person never lived/)).toBeInTheDocument();
  });
});

describe('Compare', () => {
  it('swaps the two figures and carries the theme to the roundtable', async () => {
    open('/compare?a=socrates&b=confucius&theme=virtue');
    const link = screen.getByRole('link', { name: 'Ask them at a roundtable' });
    expect(link).toHaveAttribute(
      'href',
      '/roundtable?participants=socrates%2Cconfucius&topic=virtue',
    );
    await userEvent.click(screen.getByRole('button', { name: 'Swap' }));
    expect(screen.getByTestId('search')).toHaveTextContent('?a=confucius&b=socrates&theme=virtue');
  });

  it('asks for a second figure and reports an unknown one', () => {
    open('/compare?a=socrates&b=nobody');
    expect(screen.getByText('Choose one more figure.')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('not in the Library');
  });
});

describe('Sources tab in a debate', () => {
  it('separates cited passages from unchecked references', async () => {
    const { id } = createSession({
      thinkerId: 'socrates',
      topic: 'What is justice?',
      format: 'free',
      difficulty: 'standard',
    });
    updateSession(id, (s) => ({
      ...s,
      messages: [
        {
          id: 'o1',
          role: 'opponent',
          text: 'Examine it.',
          timestamp: 1,
          sourceIds: ['socrates-unexamined-life'],
          unverifiedReferences: ['A book I half remember'],
        },
      ],
    }));
    render(<AnalysisPanel session={getSession(id)!} />, { wrapper: MemoryRouter });
    await userEvent.click(screen.getByRole('tab', { name: 'Sources' }));
    expect(await screen.findByText(/unexamined life is not worth living/)).toBeInTheDocument();
    expect(screen.getByText('Mentioned by the AI, not checked')).toBeInTheDocument();
    expect(screen.getByText('A book I half remember')).toBeInTheDocument();
  });
});
