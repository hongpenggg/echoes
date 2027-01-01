import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Exercise } from '../../components/academy/Exercise.js';
import { LESSONS } from '../../content/curriculum/index.js';

const all = LESSONS.flatMap((l) => l.exercises);
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }));

describe('exercises', () => {
  it('explains every option after a wrong choice, and can be retried', () => {
    const exercise = all.find((e) => e.type === 'choice')!;
    if (exercise.type !== 'choice') return;
    const onAttempt = vi.fn();
    render(<Exercise exercise={exercise} onAttempt={onAttempt} />);
    click('Check answer');
    expect(screen.getByRole('alert')).toHaveTextContent('Choose an answer first.');
    const wrong = exercise.options.find((o) => !o.correct)!;
    fireEvent.click(screen.getByRole('radio', { name: wrong.text }));
    click('Check answer');
    expect(onAttempt).toHaveBeenCalledWith(wrong.id, false);
    for (const o of exercise.options) expect(screen.getByText(o.why)).toBeInTheDocument();
    click('Try again');
    expect(screen.getByRole('button', { name: 'Check answer' })).toBeInTheDocument();
  });

  it('matches with selects and reports the pairs', () => {
    const exercise = all.find((e) => e.type === 'match')!;
    if (exercise.type !== 'match') return;
    const onAttempt = vi.fn();
    render(<Exercise exercise={exercise} onAttempt={onAttempt} />);
    for (const p of exercise.pairs) {
      fireEvent.change(screen.getByLabelText(`Evidence for: ${p.left}`), {
        target: { value: p.id },
      });
    }
    click('Check matches');
    expect(onAttempt).toHaveBeenCalledWith(expect.any(String), true);
    expect(screen.getByText(/You matched \d of/)).toHaveTextContent(
      `You matched ${exercise.pairs.length} of ${exercise.pairs.length}.`,
    );
  });

  it('does not grade writing, and shows the model only when asked', () => {
    const exercise = all.find((e) => e.type === 'write')!;
    if (exercise.type !== 'write') return;
    const onAttempt = vi.fn();
    render(<Exercise exercise={exercise} onAttempt={onAttempt} />);
    fireEvent.change(screen.getByLabelText('Your answer'), { target: { value: ' My try ' } });
    click('Check it yourself');
    expect(onAttempt).toHaveBeenCalledWith('My try');
    expect(screen.queryByText(exercise.modelAnswer)).not.toBeInTheDocument();
    click('Show a model answer');
    expect(screen.getByText(exercise.modelAnswer)).toBeInTheDocument();
    cleanup();
    render(<Exercise exercise={exercise} previous="My try" onAttempt={onAttempt} />);
    expect(screen.getByLabelText('Your answer')).toHaveValue('My try');
  });
});
