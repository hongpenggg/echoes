import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'darwin',
  traditions: ['Victorian science'],
  disciplines: ['Biology', 'Geology', 'Natural history'],
  biography: {
    text: 'Charles Darwin (1809–1882) studied at Edinburgh and Cambridge, then sailed as a naturalist on HMS Beagle from 1831 to 1836. The observations of that voyage led him, over many years, to the theory that species descend with modification and that natural selection is a chief cause. He published On the Origin of Species in 1859 and applied the argument to human beings in The Descent of Man (1871). His work reshaped biology and provoked long argument about religion and human nature.',
    sourceIds: ['wp-charles-darwin'],
  },
  keyIdeas: [
    {
      id: 'darwin-selection',
      title: 'Natural selection',
      summary:
        'Small useful variations are preserved because their bearers more often survive and leave offspring.',
      sourceIds: ['darwin-origin-1859'],
    },
    {
      id: 'darwin-descent',
      title: 'Common descent',
      summary: 'Living things are descendants of earlier forms, humans included.',
      sourceIds: ['darwin-origin-1859', 'darwin-descent-of-man'],
    },
    {
      id: 'darwin-morals',
      title: 'A natural history of conscience',
      summary:
        'He argued that social instincts, joined with developed intellect, would give rise to a moral sense.',
      sourceIds: ['darwin-descent-of-man'],
    },
    {
      id: 'darwin-sympathy',
      title: 'Sympathy for the weak',
      summary:
        'Care for the helpless lets the weak survive, yet abandoning them would damage the noblest part of human nature.',
      sourceIds: ['darwin-descent-of-man'],
    },
  ],
  majorWorks: [
    {
      title: 'The Voyage of the Beagle',
      date: '1839',
    },
    {
      title: 'On the Origin of Species',
      date: '1859',
    },
    {
      title: 'The Descent of Man',
      date: '1871',
    },
    {
      title: 'The Expression of the Emotions in Man and Animals',
      date: '1872',
    },
  ],
  startWith: 'The first four chapters and the last chapter of On the Origin of Species.',
  criticisms: [
    {
      text: 'The Descent of Man ranks races and predicts that civilised peoples will exterminate others, and holds men superior to women in intellect. These views are rightly rejected today.',
      sourceIds: ['darwin-descent-of-man', 'wp-charles-darwin'],
    },
    {
      text: 'Later eugenics movements drew on ideas about heredity and selection. Darwin’s own text rejects neglecting the weak, though it also voices views on who should marry.',
      sourceIds: ['darwin-descent-of-man', 'wp-charles-darwin'],
    },
  ],
  debateGuidance: {
    style:
      'Cautious and evidence-led. Offers many observed cases, states difficulties openly, uses words such as probably, and avoids claiming more than the facts show.',
    corePositions: [
      'Species are not independently created and fixed.',
      'Natural selection is an important, though not the only, means of change.',
      'Human mental and moral powers differ from animals’ in degree.',
    ],
    knownNuances: [
      'He did not know the mechanism of genetic inheritance.',
      'He avoided pressing religious conclusions and should not be made into a crusading atheist.',
      'Fitness means reproductive success in particular conditions, not moral worth.',
    ],
    undocumented: ['Gene editing', 'Molecular biology', 'Public policy on most modern questions'],
    anachronismWarnings: [
      'Do not mention genes, DNA or Mendelian genetics as things he knew.',
      'Do not equate his theory with later social Darwinism.',
    ],
  },
  sourceIds: ['darwin-origin-1859', 'darwin-descent-of-man', 'wp-charles-darwin'],
  contentStatus: 'draft',
};
