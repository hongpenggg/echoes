/** A short reference on argument. The full curriculum replaces it later. */

export interface Tactic {
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  example: string;
}

export interface Fallacy {
  name: string;
  description: string;
  example: string;
  response: string;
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

export const FALLACIES: readonly Fallacy[] = [
  {
    name: 'Ad hominem',
    description:
      'Dismissing an argument because of who makes it instead of answering what it says.',
    example:
      '“Ignore her argument about rent. She has always been difficult.” Nothing here touches the argument.',
    response: '“Suppose someone else had said it. What would be wrong with the reasoning?”',
  },
  {
    name: 'Straw man',
    description: 'Replacing someone’s view with a weaker or more extreme one, then attacking that.',
    example:
      '“We should have fewer cars in the centre.” “So you want to stop everyone from driving?”',
    response: '“That is not what I said. My claim is this.”',
  },
  {
    name: 'False dichotomy',
    description: 'Offering two options as if they were the only ones when there are others.',
    example: '“Either we ban phones in school or we give up on attention.”',
    response: '“Are those the only choices? What about limits during lessons?”',
  },
  {
    name: 'Appeal to authority',
    description:
      'Treating a claim as settled because someone prominent said it. Citing relevant expertise is different: it is fair evidence, especially when experts in the field agree, though it can still be checked.',
    example:
      '“A famous physicist liked this diet, so it must be healthy.” Physics is not nutrition.',
    response: '“Is this their field? What do they base it on, and do others there agree?”',
  },
  {
    name: 'Slippery slope',
    description:
      'Claiming one step will lead to an extreme result without showing why each step follows. An argument about consequences is sound when the links are supported.',
    example: '“If the library waives one late fee, soon nobody will return any book.”',
    response: '“What makes each step follow from the one before?”',
  },
  {
    name: 'Circular reasoning',
    description: 'Using the conclusion, sometimes in other words, as a reason for itself.',
    example: '“This source is reliable because it says it only prints reliable things.”',
    response: '“What reason is there that does not already assume the answer?”',
  },
  {
    name: 'Red herring',
    description: 'Bringing in something beside the point, which draws attention from the question.',
    example: 'Asked about hospital waiting times: “What really matters is how schools are run.”',
    response: '“That is worth discussing. How does it bear on this question?”',
  },
  {
    name: 'Appeal to emotion',
    description:
      'Using a feeling in place of a reason. Emotion is not a fault in itself: grief or fear can be relevant. The problem is when it does the work that evidence should.',
    example:
      '“Think of the children!” said about a rule, without showing how the rule affects any child.',
    response: '“That matters. How does this proposal help or harm them?”',
  },
  {
    name: 'Hasty generalisation',
    description: 'Drawing a broad conclusion from too few or unrepresentative cases.',
    example: '“Two buses were late this week, so the whole network is failing.”',
    response: '“Are those cases typical? What do the figures for all of them show?”',
  },
  {
    name: 'Post hoc',
    description:
      'Concluding that because one thing came after another, it was caused by it. A correlation can suggest a cause, but chance, reverse causation or a third factor may explain it.',
    example: '“Crime rose after the new mayor took office, so the mayor caused it.”',
    response: '“What else changed? By what route would one have caused the other?”',
  },
  {
    name: 'No true Scotsman',
    description: 'Redefining a group on the spot to rule out a counterexample.',
    example:
      '“No real gardener uses weedkiller.” “My neighbour does.” “Then they are not a real gardener.”',
    response: '“What made someone count before this example came up?”',
  },
  {
    name: 'Tu quoque',
    description:
      'Answering a criticism by saying the critic does the same. It may show inconsistency, but not that the criticism is false.',
    example: '“You tell me to sleep more, and you were up until two.”',
    response: '“Fair, I should too. Is the point itself right?”',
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
