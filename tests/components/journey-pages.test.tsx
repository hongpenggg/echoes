import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import { describe, expect, it } from 'vitest';
import type { DebateEvaluation } from '../../domain/evaluation.js';
import BeliefsPage from '../../pages/BeliefsPage.js';
import JournalPage from '../../pages/JournalPage.js';
import SkillsPage from '../../pages/SkillsPage.js';
import { beliefStore, journalStore } from '../../services/journal.js';
import { learningStore } from '../../services/learning.js';
import { createSession, sessionStore, updateSession } from '../../services/sessions.js';

const open = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/journey/skills" element={<SkillsPage />} />
        <Route path="/journey/journal" element={<JournalPage />} />
        <Route path="/journey/journal/:entryId" element={<JournalPage />} />
        <Route path="/journey/beliefs" element={<BeliefsPage />} />
        <Route path="/journey/beliefs/:beliefId" element={<BeliefsPage />} />
      </Routes>
    </MemoryRouter>,
  );

function assessed(topic: string, at: number) {
  const { id } = createSession({
    thinkerId: 'socrates',
    topic,
    format: 'free',
    difficulty: 'standard',
  });
  const evaluation: DebateEvaluation = {
    criteria: [
      {
        id: 'clarity',
        score: 2,
        summary: 's',
        improvement: '',
        evidence: [{ messageId: 'm', excerpt: 'e' }],
      },
    ],
    strongest: null,
    weakest: null,
    bestEngagement: null,
    unansweredObjection: null,
    assumptions: [],
    concessions: [],
    evidenceQuality: '',
    nextSteps: ['n'],
    truncated: false,
    evaluatedAt: at,
  };
  updateSession(id, (s) => ({ ...s, status: 'completed', evaluation }));
}

describe('skills', () => {
  it('says there is nothing yet', () => {
    open('/journey/skills');
    expect(screen.getByText('No debate has been assessed yet.')).toBeVisible();
    expect(screen.queryByRole('button', { name: /Reset/ })).not.toBeInTheDocument();
  });

  it('shows results, recommends from repeated ones, dismisses and resets', async () => {
    assessed('What is justice?', 1000);
    assessed('Is virtue teachable?', 2000);
    open('/journey/skills');
    expect(screen.getByText(/2 assessed debates\. From/)).toBeVisible();
    expect(screen.getByText(/In 2 of your last 2 assessed debates/)).toBeVisible();
    await userEvent.click(screen.getByRole('button', { name: /Dismiss the suggestion/ }));
    expect(screen.getByText('Nothing to suggest yet.')).toBeVisible();

    await userEvent.click(screen.getByRole('button', { name: 'Reset my skill profile' }));
    await userEvent.click(screen.getByRole('button', { name: 'Reset profile' }));
    expect(learningStore.get().profileSince).toBeGreaterThan(0);
    expect(sessionStore.get()).toHaveLength(2);
    expect(screen.getByText('Nothing has been assessed since your reset.')).toBeVisible();
  });
});

describe('journal', () => {
  it('stores a prefilled entry only once something is written', async () => {
    open('/journey/journal?type=reflection&session=abc');
    expect(screen.getByRole('combobox', { name: 'Type' })).toHaveValue('reflection');
    expect(journalStore.get()).toHaveLength(0);
    await userEvent.type(screen.getByRole('textbox', { name: 'Title' }), 'On desert');
    await userEvent.type(screen.getByRole('textbox', { name: 'Entry' }), 'Hard to know.');
    expect(journalStore.get()).toHaveLength(1);
    expect(journalStore.get()[0]).toMatchObject({
      title: 'On desert',
      body: 'Hard to know.',
      links: { sessionIds: ['abc'] },
    });
    expect(screen.getByText(/^Saved in this browser at/)).toBeVisible();
  });

  it('explains a missing entry', () => {
    open('/journey/journal/nope');
    expect(screen.getByText('This entry is not on this device.')).toBeVisible();
  });
});

describe('beliefs', () => {
  it('needs a confidence you set, and keeps earlier positions', async () => {
    open('/journey/beliefs');
    await userEvent.click(screen.getByRole('button', { name: 'Record a position' }));
    await userEvent.type(screen.getByRole('textbox', { name: 'The question' }), 'Break promises?');
    await userEvent.type(screen.getByRole('textbox', { name: 'Where you stand now' }), 'Never.');
    const save = screen.getByRole('button', { name: 'Save this position' });
    expect(save).toBeDisabled();
    fireEvent.change(screen.getByRole('slider'), { target: { value: '80' } });
    await userEvent.click(save);

    await userEvent.click(screen.getByRole('button', { name: 'Add where you stand now' }));
    await userEvent.click(screen.getByRole('radio', { name: 'I am less sure than I was' }));
    await userEvent.type(screen.getByRole('spinbutton'), '40');
    await userEvent.click(screen.getByRole('button', { name: 'Add to the timeline' }));
    expect(beliefStore.get()[0]).toMatchObject({
      initialPosition: 'Never.',
      confidence: 80,
      revisions: [{ change: 'less_sure', confidence: 40 }],
    });
    expect(screen.getByText('Where you started')).toBeVisible();
    expect(screen.getByText('Your confidence: 80 out of 100.')).toBeVisible();
  });
});
