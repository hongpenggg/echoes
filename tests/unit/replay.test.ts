import { describe, expect, it } from 'vitest';
import { filterTurns, marksFor, stepFrom } from '../../components/replay/model.js';
import type { DebateMessage, DebateSession } from '../../domain/session.js';
import { addNote, deleteNote, editNote, saveAttempt } from '../../services/annotations.js';
import {
  createSession,
  deleteSession,
  draftStore,
  getSession,
  setDraft,
  updateSession,
} from '../../services/sessions.js';

const say = (id: string, role: DebateMessage['role'], stageId?: string): DebateMessage => ({
  id,
  role,
  text: `Text of ${id}`,
  timestamp: 1,
  ...(stageId ? { stageId } : {}),
});

function debate(): DebateSession {
  const { id } = createSession({
    thinkerId: 'socrates',
    topic: 'What is justice?',
    format: 'oxford',
    difficulty: 'standard',
  });
  updateSession(id, (s) => ({
    ...s,
    messages: [
      say('u1', 'user', 'opening'),
      say('o1', 'opponent', 'opening'),
      say('u2', 'user', 'rebuttal'),
    ],
  }));
  return getSession(id)!;
}

describe('replay model', () => {
  it('marks only what is stored', () => {
    expect(marksFor(debate()).map((m) => m.label)).toEqual([
      'Start of: Opening',
      'Start of: Rebuttal',
    ]);
  });

  it('adds findings and flags that point at a real turn, without dismissed flags', () => {
    const finding = { text: 'Why', evidence: [{ messageId: 'u2', excerpt: 'Text' }] };
    const flag = {
      pattern: 'causal_leap' as const,
      explanation: 'e',
      improvement: 'i',
      certainty: 'low' as const,
      evidence: { messageId: 'u1', excerpt: 'Text' },
    };
    const marks = marksFor({
      ...debate(),
      format: 'free',
      messages: [say('u1', 'user'), say('u2', 'user')],
      evaluation: {
        criteria: [],
        strongest: finding,
        weakest: { text: 'gone', evidence: [{ messageId: 'missing', excerpt: 'x' }] },
        bestEngagement: null,
        unansweredObjection: null,
        assumptions: [],
        concessions: [],
        evidenceQuality: '',
        nextSteps: ['a'],
        truncated: false,
        evaluatedAt: 1,
      },
      analysis: {
        userClaims: [],
        opponentClaims: [],
        synthesis: '',
        definitions: [],
        throughMessageId: 'u2',
        createdAt: 1,
        flags: [
          { id: 'f1', ...flag },
          { id: 'f2', ...flag, userVerdict: 'not_applicable' },
        ],
      },
    });
    expect(marks.map((m) => [m.messageId, m.label])).toEqual([
      ['u1', 'Causal leap'],
      ['u2', 'Your strongest argument'],
    ]);
  });

  it('filters turns and steps within the filtered list', () => {
    const s = debate();
    const yours = filterTurns(s, 'yours');
    expect(yours.map((m) => m.id)).toEqual(['u1', 'u2']);
    expect(stepFrom(s.messages, yours, 'o1', 1)).toBe('u2');
    expect(stepFrom(s.messages, yours, 'o1', -1)).toBe('u1');
    expect(stepFrom(s.messages, yours, 'u2', 1)).toBeUndefined();
  });
});

describe('notes and attempts', () => {
  it('adds, edits and deletes notes without touching the transcript', () => {
    const s = debate();
    addNote(s.id, 'u1', '  first ');
    const note = getSession(s.id)!.annotations[0]!;
    expect(note.note).toBe('first');
    editNote(s.id, note.id, 'second');
    expect(filterTurns(getSession(s.id)!, 'notes').map((m) => m.id)).toEqual(['u1']);
    expect(getSession(s.id)!.annotations[0]!.note).toBe('second');
    deleteNote(s.id, note.id);
    expect(getSession(s.id)!.annotations).toEqual([]);
    expect(getSession(s.id)!.messages).toEqual(s.messages);
  });

  it('keeps one attempt for the same words', () => {
    const s = debate();
    const attempt = { messageId: 'u1', objective: 'tighten' as const, text: 'Shorter' };
    const first = saveAttempt(s, attempt);
    expect(saveAttempt(getSession(s.id)!, attempt)).toBe(first);
    expect(getSession(s.id)!.revisions).toHaveLength(1);
  });

  it('drops unsaved drafts with the debate', () => {
    const s = debate();
    setDraft(`${s.id}:rewrite:u1`, 'half');
    setDraft('other', 'kept');
    deleteSession(s.id);
    expect(draftStore.get()).toEqual({ other: 'kept' });
  });
});
