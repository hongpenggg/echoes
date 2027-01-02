/** A short reference on argument, shown beside the curriculum in the Academy. */

export interface Tactic {
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  example: string;
}

export interface Tip {
  title: string;
  advice: string;
}

export const TACTICS: readonly Tactic[] = [
  {
    name: 'Appeal to shared principles',
    level: 'Beginner',
    description:
      'Rest your case on a principle both of you already accept, such as fairness or consistency, rather than on preference alone.',
    example:
      'Instead of “I think this is wrong,” try “This treats two people in the same situation differently, and we both said that needs a reason.”',
  },
  {
    name: 'Burden of proof',
    level: 'Beginner',
    description:
      'Whoever makes a claim owes the reasons for it. That applies to your claims as much as to anyone else’s.',
    example:
      'Someone says a new diet cures insomnia. Ask, “What would show that? Has it been compared with doing nothing?”',
  },
  {
    name: 'Steelmanning',
    level: 'Intermediate',
    description:
      'State the strongest version of the other view, in terms its holder would accept, before you answer it.',
    example:
      '“The best case for your position seems to be this. Have I got it right? If so, here is where I still disagree.”',
  },
  {
    name: 'Reductio ad absurdum',
    level: 'Intermediate',
    description:
      'Follow a premise to where it leads. If it leads somewhere neither of you can accept, the premise needs changing or narrowing.',
    example:
      '“If no law may ever limit what someone does, then no law may stop theft. Do you mean that, or is there a limit?”',
  },
  {
    name: 'Analogy',
    level: 'Intermediate',
    description:
      'Compare the case with a familiar one to make an idea clear. Then check that the two are alike in the way that matters.',
    example:
      '“A public library is paid for by people who never visit it. Is funding a park any different?”',
  },
  {
    name: 'Historical precedent',
    level: 'Intermediate',
    description:
      'Use a past case as evidence of what can happen. Say what was similar, what was different, and check the facts.',
    example:
      '“This was tried before. What happened, and were the conditions close enough to ours?”',
  },
  {
    name: 'Socratic questioning',
    level: 'Advanced',
    description:
      'Ask questions that bring out what a view assumes and commits its holder to. The aim is to test it together, not to trap anyone.',
    example:
      'To “All politicians are dishonest,” ask, “What counts as dishonest? Can you think of an exception? What would one look like?”',
  },
  {
    name: 'Concede, then weigh',
    level: 'Advanced',
    description:
      'Grant what is right in the objection, then say whether it changes your conclusion and why.',
    example:
      '“You are right that my proposal has costs. I still support it because doing nothing costs more, for these reasons.”',
  },
];

export const TIPS: readonly Tip[] = [
  {
    title: 'Ask before you answer',
    advice:
      'Check that you have understood: “Are you saying that…?” It is the simplest way to avoid arguing with a view nobody holds.',
  },
  {
    title: 'Listen for what is assumed',
    advice:
      'Look for the premises left unsaid, in the other argument and in yours. Disagreement often lives there.',
  },
  {
    title: 'Define your terms early',
    advice:
      'If the question is about “freedom”, say what you mean by it. Some disputes end once both sides use a word the same way.',
  },
  {
    title: 'Show your structure',
    advice:
      'Say what you claim, why, and what follows. A clear shape makes your reasoning easier to check.',
  },
  {
    title: 'Match confidence to evidence',
    advice:
      'Back claims with examples, data or relevant expertise. Say “probably” or “I am not sure” when that is the truth.',
  },
  {
    title: 'Raise the objections yourself',
    advice:
      'Name the strongest reason you might be wrong and answer it. If you cannot, you have learned something.',
  },
  {
    title: 'Concede what is right',
    advice:
      'When a point lands, say so. Narrowing or changing your view is a sign the exchange worked.',
  },
  {
    title: 'Argue with respect',
    advice:
      'Feeling strongly is fine. Keep it aimed at the claim, not the person, so both of you can keep thinking.',
  },
  {
    title: 'Find the point of disagreement',
    advice:
      'Ask which belief, if either of you changed it, would change the conclusion. Spend your time there.',
  },
];
