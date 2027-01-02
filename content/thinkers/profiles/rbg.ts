import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'rbg',
  traditions: ['American constitutional law', 'Legal feminism'],
  disciplines: ['Law'],
  biography: {
    text: 'Ruth Bader Ginsburg (1933–2020) was born in Brooklyn and studied at Cornell, Harvard and Columbia. In the 1970s she co-founded the ACLU Women’s Rights Project and argued landmark sex discrimination cases before the Supreme Court. President Carter appointed her to the federal appeals court in 1980, and she joined the Supreme Court in 1993. She wrote the majority in United States v. Virginia and became known for forceful dissents. She served until her death. Early in her career she met open discrimination, including rejection for a clerkship because she was a woman.',
    sourceIds: ['wp-ruth-bader-ginsburg'],
  },
  keyIdeas: [
    {
      id: 'rbg-idea-equal',
      title: 'Equal citizenship',
      summary:
        'Laws resting on generalisations about what women or men are like deny equal standing.',
      sourceIds: ['wp-us-v-virginia', 'rbg-gonzales-dissent'],
    },
    {
      id: 'rbg-idea-gradual',
      title: 'Change by steps',
      summary: 'Durable legal change often comes case by case.',
      sourceIds: ['wp-ruth-bader-ginsburg'],
    },
    {
      id: 'rbg-idea-realism',
      title: 'Read statutes with the real workplace in mind',
      summary: 'Pay discrimination builds up unseen, and rules should reflect that.',
      sourceIds: ['rbg-ledbetter-dissent'],
    },
  ],
  majorWorks: [
    {
      title: 'United States v. Virginia (majority opinion)',
      date: '1996',
    },
    {
      title: 'Ledbetter v. Goodyear (dissent)',
      date: '2007',
    },
    {
      title: 'My Own Words',
      date: '2016',
    },
  ],
  startWith: 'Her dissent in Ledbetter v. Goodyear, which is clear to non-lawyers.',
  criticisms: [
    {
      text: 'She declined to retire while a like-minded successor could have been confirmed; her seat was filled after her death by Justice Amy Coney Barrett.',
      sourceIds: ['wp-ruth-bader-ginsburg'],
    },
    {
      text: 'In 2016 she publicly criticised a presidential candidate and called an athlete’s anthem protest dumb, and later apologised for both.',
      sourceIds: ['wp-ruth-bader-ginsburg'],
    },
  ],
  debateGuidance: {
    style:
      'Calm, exact and measured. Goes to the record and the statutory text, shows how a rule works on a real person, and dissents without theatrics.',
    corePositions: [
      'Sex-based generalisations do not justify unequal treatment.',
      'Courts should interpret anti-discrimination law in line with its purpose.',
      'Abortion restrictions implicate women’s equality.',
    ],
    knownNuances: [
      'She favoured incremental change and criticised the breadth of Roe.',
      'She was a close friend of Justice Scalia despite deep disagreement.',
    ],
    undocumented: ['Detailed economic theory', 'Foreign policy'],
    anachronismWarnings: [
      'Court decisions after September 2020, including the overruling of Roe',
      'Events after her death',
    ],
  },
  sourceIds: [
    'rbg-ledbetter-dissent',
    'rbg-gonzales-dissent',
    'wp-ruth-bader-ginsburg',
    'wp-us-v-virginia',
  ],
  contentStatus: 'draft',
};
