import { describe, expect, it } from 'vitest';
import {
  advance,
  canSend,
  DEBATE_FORMAT_IDS,
  FORMATS,
  initialProgress,
  isComplete,
  TURN_INTENTS,
  type DebateEvent,
  type DebateFormatId,
  type DebateProgress,
  type TurnIntent,
} from '../../domain/formats.js';

const turn = (intent: TurnIntent): DebateEvent => ({ type: 'turn_completed', intent });
const judged = (fair: boolean): DebateEvent => ({ type: 'restatement_judged', fair });
const run = (format: DebateFormatId, events: DebateEvent[], from = initialProgress(format)) =>
  events.reduce((p, e) => advance(format, p, e), from);

describe('formats', () => {
  it.each(DEBATE_FORMAT_IDS)('%s starts at its first stage with zero counters', (id) => {
    expect(initialProgress(id)).toEqual({
      stageId: FORMATS[id].stages[0]!.id,
      argumentTurns: 0,
      counter: 0,
      sidesSwapped: false,
    });
    expect(isComplete(id, initialProgress(id))).toBe(false);
  });

  it.each(DEBATE_FORMAT_IDS)('%s ignores every event that does not apply', (id) => {
    for (const stage of FORMATS[id].stages) {
      const at: DebateProgress = { ...initialProgress(id), stageId: stage.id };
      for (const intent of TURN_INTENTS) {
        if (!canSend(id, stage.id, intent)) expect(advance(id, at, turn(intent))).toEqual(at);
      }
      if (!(id === 'steelman' && stage.id === 'restatement')) {
        expect(advance(id, at, judged(true))).toEqual(at);
      }
      if (id !== 'devils_advocate') expect(advance(id, at, { type: 'swap_sides' })).toEqual(at);
    }
  });

  it.each(['free', 'devils_advocate'] as const)('%s stays open and never completes', (id) => {
    const p = run(id, [turn('argue'), turn('synthesis'), turn('argue')]);
    expect(p.stageId).toBe(FORMATS[id].stages[0]!.id);
    expect(p.argumentTurns).toBe(2);
    expect(isComplete(id, p)).toBe(false);
  });

  it('oxford visits each round once, in order, and finishes at review', () => {
    let p = initialProgress('oxford');
    const seen = [p.stageId];
    for (let i = 0; i < 4; i++) {
      expect(isComplete('oxford', p)).toBe(false);
      p = advance('oxford', p, turn('argue'));
      seen.push(p.stageId);
    }
    expect(seen).toEqual(['opening', 'rebuttal', 'cross', 'closing', 'review']);
    expect(isComplete('oxford', p)).toBe(true);
    expect(run('oxford', [turn('argue'), turn('argue')], p)).toEqual(p);
    for (const intent of TURN_INTENTS) expect(canSend('oxford', 'review', intent)).toBe(false);
  });

  it('socratic reaches a checkpoint for exactly every 4th answer; requests do not count', () => {
    let p = initialProgress('socratic');
    for (let answer = 1; answer <= 13; answer++) {
      for (const request of ['hint', 'clarify'] as const) {
        const before = p;
        p = advance('socratic', p, turn(request));
        expect(p).toEqual(before);
      }
      expect(p.stageId).toBe(answer % 4 === 0 ? 'checkpoint' : 'inquiry');
      p = advance('socratic', p, turn('argue'));
      expect(p.argumentTurns).toBe(answer);
      expect(p.counter).toBe(Math.floor(answer / 4));
    }
  });

  it('steelman only reaches rebuttal through a fair judgement', () => {
    expect(run('steelman', [turn('argue'), judged(true)]).stageId).toBe('presentation');
    const restating = run('steelman', [turn('open')]);
    expect(restating.stageId).toBe('restatement');
    const stuck = run(
      'steelman',
      [turn('restate'), turn('clarify'), turn('argue'), turn('open'), judged(false), judged(false)],
      restating,
    );
    expect(stuck).toMatchObject({ stageId: 'restatement', counter: 2 });
    const rebutting = advance('steelman', stuck, judged(true));
    expect(rebutting.stageId).toBe('rebuttal');
    expect(run('steelman', [turn('argue'), judged(false)], rebutting).stageId).toBe('rebuttal');
  });

  it("swap_sides toggles only in devil's advocate", () => {
    const once = run('devils_advocate', [{ type: 'swap_sides' }]);
    expect(once.sidesSwapped).toBe(true);
    expect(run('devils_advocate', [{ type: 'swap_sides' }], once).sidesSwapped).toBe(false);
  });
});
