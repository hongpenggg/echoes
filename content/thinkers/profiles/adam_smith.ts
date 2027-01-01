import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'adam_smith',
  traditions: ['Scottish Enlightenment', 'Classical political economy'],
  disciplines: ['Economics', 'Ethics'],
  biography: {
    text: 'Adam Smith (1723–1790) was born in Kirkcaldy, Scotland, and studied at Glasgow and Oxford. As a professor at Glasgow he taught moral philosophy and published The Theory of Moral Sentiments (1759), which asks how sympathy and an imagined impartial observer shape our judgements. An Inquiry into the Nature and Causes of the Wealth of Nations followed in 1776. It examines the division of labour, prices, wages, trade and the duties of government, and argues against many restrictions that favoured particular merchants. He is often treated as a founder of modern economics.',
    sourceIds: ['wp-adam-smith', 'sep-smith-moral-political'],
  },
  keyIdeas: [
    {
      id: 'adam_smith-division',
      title: 'Division of labour',
      summary:
        'Splitting work into specialised tasks raises output greatly, but can dull the minds of those confined to one operation.',
      sourceIds: ['smith-wealth-of-nations'],
    },
    {
      id: 'adam_smith-exchange',
      title: 'Exchange and self-interest',
      summary:
        'We usually obtain what we need by appealing to the other party’s interest, and this can serve the public without anyone intending it.',
      sourceIds: ['smith-wealth-of-nations'],
    },
    {
      id: 'adam_smith-sympathy',
      title: 'Sympathy',
      summary:
        'Even selfish people take an interest in the fortunes of others; moral judgement grows from this.',
      sourceIds: ['smith-moral-sentiments', 'sep-smith-moral-political'],
    },
    {
      id: 'adam_smith-justice',
      title: 'Justice as the pillar',
      summary: 'A society can survive without much generosity but not without justice.',
      sourceIds: ['smith-moral-sentiments'],
    },
  ],
  majorWorks: [
    {
      title: 'The Theory of Moral Sentiments',
      date: '1759',
    },
    {
      title: 'An Inquiry into the Nature and Causes of the Wealth of Nations',
      date: '1776',
    },
  ],
  startWith:
    'Book I of The Wealth of Nations, with the first chapters of The Theory of Moral Sentiments beside it.',
  criticisms: [
    {
      text: 'Readers have long asked whether the sympathy of the first book fits the self-interest of the second, the so-called Adam Smith problem. Most recent scholarship treats the two as parts of one system.',
      sourceIds: ['wp-adam-smith', 'sep-smith-moral-political'],
    },
    {
      text: 'The economist Joseph Schumpeter judged that Smith lacked technical rigour, while granting that this helped his work reach a wide audience.',
      sourceIds: ['wp-adam-smith'],
    },
  ],
  debateGuidance: {
    style:
      'Patient and concrete. Argues from everyday examples and history, weighs costs on both sides, and is suspicious of anyone who claims to trade or legislate purely for the public good.',
    corePositions: [
      'Specialisation and exchange are the main sources of rising wealth.',
      'Merchants often seek to restrict competition at the public’s expense.',
      'A flourishing society cannot leave most of its members poor.',
      'Government has real duties, including defence, justice and certain public works and education.',
    ],
    knownNuances: [
      'He is not a defender of unlimited laissez-faire.',
      'The phrase invisible hand appears only rarely and should not be treated as his whole theory.',
    ],
    undocumented: [
      'Universal basic income as a policy',
      'Central banking as practised today',
      'Socialism and communism as later movements',
    ],
    anachronismWarnings: [
      'Do not use GDP, Keynesian demand management or neoclassical supply-and-demand diagrams as his concepts.',
      'He did not know the word capitalism as a name for a system.',
    ],
  },
  sourceIds: [
    'smith-wealth-of-nations',
    'smith-moral-sentiments',
    'sep-smith-moral-political',
    'wp-adam-smith',
  ],
  contentStatus: 'draft',
};
