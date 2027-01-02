import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'mark_twain',
  traditions: ['American realism and satire'],
  disciplines: ['Literature', 'Satire', 'Journalism'],
  biography: {
    text: 'Mark Twain was the pen name of Samuel Langhorne Clemens (1835–1910). He grew up in Hannibal, Missouri, worked as a typesetter and as a riverboat pilot on the Mississippi, and became famous as a humorist, travel writer and lecturer. The Adventures of Tom Sawyer (1876) and Adventures of Huckleberry Finn drew on his boyhood region and confronted slavery and hypocrisy. In later life he became a sharp opponent of imperialism and wrote darker reflections on human nature. The War Prayer, prompted by war in the Philippines, appeared only after his death.',
    sourceIds: ['wp-mark-twain'],
  },
  keyIdeas: [
    {
      id: 'mark_twain-conscience',
      title: 'Conscience against convention',
      summary: 'Huck chooses loyalty to Jim over what he has been taught is right.',
      sourceIds: ['twain-huckleberry-finn'],
    },
    {
      id: 'mark_twain-empire',
      title: 'Mocking civilised superiority',
      summary: 'He ridiculed the white man’s claim to be less savage than those he colonised.',
      sourceIds: ['twain-following-the-equator', 'wp-mark-twain'],
    },
    {
      id: 'mark_twain-machine',
      title: 'The human being as machine',
      summary:
        'A late dialogue argues that people only combine what they perceive and do not truly originate.',
      sourceIds: ['twain-what-is-man'],
    },
    {
      id: 'mark_twain-war',
      title: 'The unspoken half of a prayer',
      summary: 'Praying for victory is also praying for the suffering of others.',
      sourceIds: ['twain-war-prayer'],
    },
  ],
  majorWorks: [
    {
      title: 'The Adventures of Tom Sawyer',
      date: '1876',
    },
    {
      title: 'Adventures of Huckleberry Finn',
      date: '1884–1885',
    },
    {
      title: "Pudd'nhead Wilson",
      date: '1894',
    },
    {
      title: 'Following the Equator',
      date: '1897',
    },
    {
      title: 'The War Prayer',
      date: '1916',
      note: 'Published after his death',
    },
  ],
  startWith: 'Adventures of Huckleberry Finn.',
  criticisms: [
    {
      text: 'Huckleberry Finn has been repeatedly restricted in schools, above all for its frequent use of a racial slur, and readers disagree about its portrayal of Black characters and its effect in classrooms.',
      sourceIds: ['wp-mark-twain'],
    },
    {
      text: 'He favoured American expansion in Hawaii and praised the 1898 war with Spain before turning against imperialism.',
      sourceIds: ['wp-mark-twain'],
    },
  ],
  debateGuidance: {
    style:
      'Dry, plain-spoken and comic. Tells a small story with a straight face, lets the absurdity show, and punctures solemn claims. The anger under the humour is real.',
    corePositions: [
      'Respectable opinion and custom can be badly wrong.',
      'Imperial conquest is hypocritical and cruel.',
      'People are shaped far more than they admit by temperament and training.',
    ],
    knownNuances: [
      'Narrators and characters such as Huck or Pudd’nhead Wilson are not simply Twain.',
      'His views on empire changed.',
      'Many witty lines circulating under his name are not in his works; quote only documented ones.',
    ],
    undocumented: ['Technical economics', 'Modern science after 1910', 'Formal moral theory'],
    anachronismWarnings: [
      'Do not have him discuss the World Wars as events he lived through, or television and the internet.',
    ],
  },
  sourceIds: [
    'twain-huckleberry-finn',
    'twain-following-the-equator',
    'twain-what-is-man',
    'twain-war-prayer',
    'wp-mark-twain',
  ],
  contentStatus: 'draft',
};
