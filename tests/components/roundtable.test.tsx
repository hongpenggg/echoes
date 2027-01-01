import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  challengeText,
  retryPlan,
  sourcesUsed,
  synthesisIsStale,
} from '../../components/roundtable/logic.js';
import { roundtableToMarkdown } from '../../components/roundtable/markdown.js';
import {
  initialTableForm,
  toggleParticipant,
  validateTable,
} from '../../components/roundtable/setup.js';
import { getThinker } from '../../content/thinkers/index.js';
import type { RoundtableMessage } from '../../domain/roundtable.js';
import RoundtablePage from '../../pages/RoundtablePage.js';
import RoundtableSetupPage from '../../pages/RoundtableSetupPage.js';
import {
  applyTurn,
  createRoundtable,
  getRoundtable,
  roundtableStore,
} from '../../services/roundtables.js';

const known = (id: string) => Boolean(getThinker(id));
const table = () =>
  createRoundtable({
    topic: 'Is it ever right to lie?',
    style: 'exploratory',
    participants: [
      { thinkerId: 'socrates', role: 'open' },
      { thinkerId: 'kant', role: 'critic', stance: 'a sceptic' },
    ],
  });
const message = (
  id: string,
  speakerId: string,
  extra: Partial<RoundtableMessage> = {},
): RoundtableMessage => ({
  id,
  speakerId,
  kind: 'contribution',
  text: `Text ${id}`,
  timestamp: 1,
  ...extra,
});
const turn = (speakerId: string, text: string) =>
  new Response(
    JSON.stringify({
      speakerId,
      message: text,
      claims: [{ text: `Claim by ${speakerId}`, basis: 'interpretation', sourceIds: [] }],
      updates: [],
      sourceIds: [],
    }),
  );
const open = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/roundtable" element={<RoundtableSetupPage />} />
        <Route path="/roundtable/:id" element={<RoundtablePage />} />
      </Routes>
    </MemoryRouter>,
  );

afterEach(() => vi.unstubAllGlobals());

describe('roundtable setup rules', () => {
  it('prefills from the address, ignoring unknown and repeated people', () => {
    const form = initialTableForm(
      new URLSearchParams('topic=Why%3F&participants=socrates,nobody,socrates,kant'),
      known,
    );
    expect(form.topic).toBe('Why?');
    expect(form.participants.map((p) => p.thinkerId)).toEqual(['socrates', 'kant']);
  });

  it('needs a question and two people, and stops at five', () => {
    const empty = initialTableForm(new URLSearchParams(), known);
    expect(Object.keys(validateTable(empty))).toEqual(['topic', 'participants']);
    const five = ['a', 'b', 'c', 'd', 'e'].reduce(toggleParticipant, empty.participants);
    expect(toggleParticipant(five, 'f')).toHaveLength(5);
    expect(toggleParticipant(five, 'a')).toHaveLength(4);
  });
});

describe('roundtable table logic', () => {
  it('marks a summary stale only when more was said after it', () => {
    const synthesis = {
      agreements: [],
      disagreements: [],
      definitions: [],
      strongest: [],
      unanswered: [],
      mismatches: [],
      summary: 's',
      throughMessageId: '1',
      createdAt: 1,
    };
    const covered = [message('1', 'kant'), message('2', 'moderator', { kind: 'summary' })];
    expect(synthesisIsStale({ messages: covered, synthesis })).toBe(false);
    expect(synthesisIsStale({ messages: [...covered, message('3', 'kant')], synthesis })).toBe(
      true,
    );
  });

  it('retries without adding turns nobody asked for', () => {
    const six = Array.from({ length: 6 }, (_, i) => message(String(i), 'kant'));
    expect(retryPlan({ messages: six }, false)).toEqual({ kind: 'round', turns: 0 });
    expect(retryPlan({ messages: [message('1', 'kant')] }, true)).toEqual({ kind: 'summary' });
    const asked = message('2', 'user', { kind: 'intervention', addressedTo: 'kant' });
    expect(retryPlan({ messages: [asked] }, false)).toEqual({ kind: 'round', turns: 1 });
  });

  it('writes a challenge, lists sources with their claims, and exports Markdown', () => {
    expect(challengeText('socrates', 'kant', 'Lying is wrong.')).toContain(
      'Socrates, please challenge Immanuel Kant on the claim that “Lying is wrong”.',
    );
    const r = applyTurn(table(), {
      speakerId: 'kant',
      message: 'Never lie.',
      claims: [{ text: 'Lying is wrong', basis: 'documented', sourceIds: ['src'] }],
      updates: [],
      sourceIds: ['src'],
    });
    expect(sourcesUsed(r)).toEqual([
      { sourceId: 'src', claims: [{ speakerId: 'kant', text: 'Lying is wrong' }] },
    ]);
    const md = roundtableToMarkdown(r, () => 'A source title');
    expect(md).toContain('Asked to argue from: a sceptic (counterfactual)');
    expect(md).toContain('[Open; Documented in a source]');
    expect(md).toContain('- A source title');
  });
});

describe('RoundtableSetupPage', () => {
  it('explains what is missing by the field', async () => {
    open('/roundtable');
    await userEvent.click(screen.getByRole('button', { name: 'Open the roundtable' }));
    expect(screen.getByText(/write the question/i)).toBeInTheDocument();
    expect(screen.getByText('Choose at least two participants.')).toBeInTheDocument();
    expect(roundtableStore.get()).toHaveLength(0);
  });

  it('opens a table from a question and two people', async () => {
    open('/roundtable?topic=What+is+justice%3F&participants=socrates,kant');
    await userEvent.click(screen.getByRole('button', { name: 'Open the roundtable' }));
    expect(screen.getByRole('button', { name: 'Start the discussion' })).toBeInTheDocument();
    expect(roundtableStore.get()[0]?.topic).toBe('What is justice?');
  });
});

describe('RoundtablePage', () => {
  it('says when a roundtable does not exist', () => {
    open('/roundtable/missing');
    expect(screen.getByText(/not on this device/i)).toBeInTheDocument();
  });

  it('keeps what was said when a reply fails, and carries on after retry', async () => {
    const r = table();
    const fetch = vi
      .fn()
      .mockResolvedValueOnce(turn('socrates', 'First words.'))
      .mockRejectedValueOnce(new TypeError('offline'))
      .mockResolvedValueOnce(turn('kant', 'Second words.'))
      .mockResolvedValueOnce(turn('socrates', 'Third words.'));
    vi.stubGlobal('fetch', fetch);
    open(`/roundtable/${r.id}`);
    await userEvent.click(screen.getByRole('button', { name: 'Start the discussion' }));
    const retry = await screen.findByRole('button', { name: 'Try again' });
    const transcript = screen.getByRole('region', { name: 'Transcript' });
    expect(within(transcript).getByText('First words.')).toBeInTheDocument();
    await userEvent.click(retry);
    expect(await within(transcript).findByText('Third words.')).toBeInTheDocument();
    expect(getRoundtable(r.id)?.messages).toHaveLength(3);
  });

  it('sends a question to one person and hears only them', async () => {
    const r = table();
    const fetch = vi.fn().mockResolvedValue(turn('kant', 'I answer.'));
    vi.stubGlobal('fetch', fetch);
    open(`/roundtable/${r.id}`);
    await userEvent.type(screen.getByRole('textbox'), 'And you?');
    await userEvent.selectOptions(screen.getByLabelText('To'), 'kant');
    await userEvent.click(screen.getByRole('button', { name: 'Send' }));
    await waitFor(() => expect(getRoundtable(r.id)?.messages).toHaveLength(2));
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(getRoundtable(r.id)?.messages[0]).toMatchObject({ addressedTo: 'kant' });
  });

  it('can be ended and reopened', async () => {
    const r = table();
    open(`/roundtable/${r.id}`);
    await userEvent.click(screen.getByRole('button', { name: /^End/ }));
    await userEvent.click(screen.getByRole('button', { name: 'End roundtable', hidden: false }));
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Reopen it' }));
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });
});
