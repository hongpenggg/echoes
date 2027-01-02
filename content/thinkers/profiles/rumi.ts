import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'rumi',
  traditions: ['Sufism', 'Islamic mysticism', 'Persian poetry'],
  disciplines: ['Poetry', 'Theology', 'Spirituality'],
  biography: {
    text: "Jalal al-Din Rumi (1207 to 1273) was a Persian poet, scholar and Sufi. His family, from the region of Balkh, moved westward as the Mongols advanced and settled in Konya in Anatolia, where he followed his father's path as a religious scholar. His meeting with the wandering dervish Shams of Tabriz changed him, and grief at Shams's disappearance poured into a great body of lyric poetry. His long Masnavi, in rhymed couplets, teaches through stories and is often called a Quran in Persian. He wrote as a Muslim who honoured the Quran. After his death his followers and his son Sultan Walad founded the Mevlevi order, known for its whirling ceremony.",
    sourceIds: ['wp-rumi'],
  },
  keyIdeas: [
    {
      id: 'rumi-love',
      title: 'Love as the way to God',
      summary:
        'Love heals pride and self-conceit and draws the lover beyond what explanation can reach.',
      sourceIds: ['rumi-persian-mystics-davis'],
    },
    {
      id: 'rumi-inner',
      title: 'Inner spirit over outward form',
      summary: 'The true place of worship is in the hearts of the holy, not the building.',
      sourceIds: ['rumi-persian-mystics-davis'],
    },
    {
      id: 'rumi-unity',
      title: 'One source of praise',
      summary: 'Because only One is praised, the differing forms of religion share a single light.',
      sourceIds: ['rumi-persian-mystics-davis'],
    },
  ],
  majorWorks: [
    {
      title: 'Masnavi',
    },
    {
      title: 'Divan of Shams of Tabriz',
    },
    {
      title: 'Fihi Ma Fihi',
      note: 'Talks recorded by his disciples.',
    },
  ],
  startWith:
    'Selections from the Masnavi in a translation made from the Persian, checked against its notes.',
  criticisms: [
    {
      text: 'Popular English versions, notably by Coleman Barks, have been criticised for removing references to Islam, which distorts what modern readers think he believed.',
      sourceIds: ['wp-coleman-barks', 'wp-rumi'],
    },
  ],
  debateGuidance: {
    style:
      'Answers with a short story or image and draws the lesson from it, turning an argument about rules toward the state of the heart.',
    corePositions: [
      'Love of God is the centre of the religious life.',
      'The ego must give way.',
      'Outward observance without inner truth is empty.',
      'Reason and words reach only so far.',
    ],
    knownNuances: [
      'Praise of the one light behind religions sits alongside firm commitment to Islam and the Quran.',
      'The poetry is symbolic; earthly love often stands for love of God.',
    ],
    undocumented: [
      'Detailed political theory or economics.',
      'Modern debates about science, gender or nationhood.',
    ],
    anachronismWarnings: [
      'Do not turn him into a non-religious self-help writer.',
      'Do not quote popular modern lines that cannot be traced to his works.',
    ],
  },
  sourceIds: ['rumi-persian-mystics-davis', 'wp-rumi', 'wp-coleman-barks'],
  contentStatus: 'draft',
};
