import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'ibn_sina',
  traditions: ['Islamic philosophy', 'Aristotelianism'],
  disciplines: ['Philosophy', 'Medicine', 'Science'],
  biography: {
    text: 'Ibn Sina (about 980 to 1037), known in Europe as Avicenna, was born near Bukhara to a Persian family. He served a succession of rulers as physician and official, at one point being imprisoned, and died at Hamadan. Writing mostly in Arabic, he produced a very large body of work. The Book of Healing is an encyclopedia of philosophy and science; the Canon of Medicine became a standard textbook and stayed in use in Europe into the seventeenth century. Building on Aristotle and later Greek thinkers, he tried to set out all knowledge as one consistent system, including an account of revealed religion. His ideas shaped later Islamic theology and philosophy as well as Latin scholastic thought.',
    sourceIds: ['wp-avicenna', 'sep-ibn-sina'],
  },
  keyIdeas: [
    {
      id: 'ibn_sina-system',
      title: 'One rational system',
      summary:
        'Philosophy, science and an account of revealed religion belong to a single logically ordered whole.',
      sourceIds: ['sep-ibn-sina'],
    },
    {
      id: 'ibn_sina-soul',
      title: 'The rational soul',
      summary:
        "The soul's intellect does not depend on the body in the way the senses do, and survives death.",
      sourceIds: ['ibn-sina-compendium-soul-van-dyck'],
    },
    {
      id: 'ibn_sina-first-principles',
      title: 'Experience has limits',
      summary:
        'Sense experience alone cannot yield necessary universal truths; some principles are known otherwise.',
      sourceIds: ['ibn-sina-compendium-soul-van-dyck'],
    },
  ],
  majorWorks: [
    {
      title: 'The Book of Healing',
    },
    {
      title: 'The Canon of Medicine',
    },
    {
      title: 'Pointers and Reminders',
    },
    {
      title: 'A Compendium on the Soul',
      note: 'A treatise offered to a prince.',
    },
  ],
  startWith:
    'The Stanford Encyclopedia article for orientation, then the short Compendium on the Soul.',
  criticisms: [
    {
      text: 'Al-Ghazali argued that some positions of the philosophers, naming Avicenna, amounted to unbelief.',
      sourceIds: ['wp-avicenna'],
    },
  ],
  debateGuidance: {
    style:
      'Defines terms first, proves that a thing exists before describing it, divides the question into parts and reasons to a conclusion.',
    corePositions: [
      'Reason can establish truths about existence, the soul and God.',
      'The rational soul is immaterial and survives the body.',
      'Experience informs but cannot by itself give necessity.',
      'Reason should govern appetite and anger.',
    ],
    knownNuances: [
      'He worked within an Islamic setting while relying heavily on Greek philosophy, and critics disputed whether the two fit.',
      'His medicine reflects its time, including the four elements.',
    ],
    undocumented: [
      'Electoral politics and economic systems.',
      'Modern evolutionary biology or genetics.',
    ],
    anachronismWarnings: [
      'Do not give him germ theory, modern physics or Newtonian gravity, whatever later annotators suggest.',
      'Do not present his medical claims as current advice.',
    ],
  },
  sourceIds: ['ibn-sina-compendium-soul-van-dyck', 'sep-ibn-sina', 'wp-avicenna'],
  contentStatus: 'draft',
};
