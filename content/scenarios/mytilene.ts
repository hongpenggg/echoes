import type { Scenario } from '../../domain/scenario.js';

const thuc = ['thucydides-peloponnesian-war-crawley'];
const revolt = ['wp-mytilenean-revolt'];

export const mytilene: Scenario = {
  id: 'mytilene-debate',
  version: 1,
  title: 'The Mytilene debate',
  summary:
    'An allied city has revolted against Athens in wartime. As one citizen in the assembly, you must help decide what happens to its people.',
  period: '428 to 427 BCE',
  place: 'Athens',
  minutes: 20,
  briefing: [
    {
      text: 'Athens is at war with Sparta and its allies, the Peloponnesians. It also leads an empire of cities whose payments and ships help to keep it fighting.',
      sourceIds: thuc,
    },
    {
      text: 'Mytilene is the chief city of the island of Lesbos. It has its own fleet and walls, and has been treated as a more independent ally than most.',
      sourceIds: thuc,
    },
    {
      text: 'Male citizens may attend the assembly, which decides matters of war. It votes on proposals after anyone who wishes has argued for or against them.',
      sourceIds: ['wp-ecclesia-ancient-greece', ...thuc],
    },
  ],
  role: 'You are an ordinary Athenian citizen. You hold no office. You can listen, speak if you find the courage, and raise your hand when the vote is taken.',
  objective:
    'Decide what you would support at each stage, and why: for the safety of Athens, and for what is right.',
  constraints: [
    'You are one voter among thousands. Nothing is decided by you alone.',
    'News from Lesbos travels by ship and may be late, partial or slanted.',
    'The city is under strain from war and plague, and the Peloponnesians have been ravaging the land around it.',
  ],
  stakeholders: [
    {
      name: 'The citizens of Athens',
      interest: 'Safety, the revenue of the empire, and an end to a costly war.',
      sourceIds: thuc,
    },
    {
      name: 'The common people of Mytilene',
      interest: 'Their lives and families. They did not lead the city’s government.',
      sourceIds: thuc,
    },
    {
      name: 'The leading men of Mytilene',
      interest: 'Independence from Athens, and now their own survival.',
      sourceIds: thuc,
    },
    {
      name: 'The other allied cities',
      interest: 'They are watching what revolt costs, and who pays for it.',
      sourceIds: thuc,
    },
  ],
  factors: [
    {
      id: 'deterrence',
      label: 'Weight on deterrence',
      description: 'How far your choices aim to frighten other allies out of revolting.',
      start: 0,
    },
    {
      id: 'distinction',
      label: 'Weight on individual guilt',
      description: 'How far your choices separate those who led the revolt from those who did not.',
      start: 0,
    },
    {
      id: 'care',
      label: 'Time taken to judge',
      description: 'How far your choices leave room to learn more and think again.',
      start: 0,
    },
  ],
  points: [
    {
      id: 'first-news',
      title: 'Reports from Lesbos',
      situation:
        'It is 428 BCE. Informers say Mytilene is bringing the whole of Lesbos under its control and preparing to revolt. Athenian envoys asked it to stop, and failed. A festival outside the city walls may offer a chance to take it by surprise.',
      variants: [],
      available: [
        {
          id: 'doc-informers',
          title: 'What the informers say',
          text: 'Neighbours on Tenedos and in Methymna, and some men in Mytilene friendly to Athens, report that walls, harbours and ships are being built with a revolt in mind. Some of these informers have quarrels of their own with Mytilene.',
          sourceIds: thuc,
        },
        {
          id: 'doc-strain',
          title: 'The state of the city',
          text: 'Athens has been weakened by plague and war. Adding Lesbos, with its fleet and untouched resources, to its enemies would be serious.',
          sourceIds: thuc,
        },
      ],
      options: [
        {
          id: 'mytilene-sail-now',
          text: 'Send the fleet at once, and try to surprise the city at its festival.',
          caseFor: 'If the walls and ships are finished, a revolt will be far harder to stop.',
          effects: [
            { factorId: 'deterrence', change: 1 },
            { factorId: 'care', change: -1 },
          ],
          consequence:
            'Forty ships are sent. Word reaches Mytilene first, the surprise fails, and a blockade begins.',
          tradeOff: 'Speed left little chance to test what the informers said.',
          historical: true,
        },
        {
          id: 'mytilene-second-embassy',
          text: 'Send envoys again, and offer to hear Mytilene’s complaints before any ships sail.',
          caseFor: 'The charges may be exaggerated, and a war with an ally is hard to undo.',
          effects: [
            { factorId: 'care', change: 1 },
            { factorId: 'distinction', change: 1 },
          ],
          consequence:
            'Your proposal does not carry. Forty ships are sent, the surprise fails, and a blockade begins.',
          tradeOff: 'Waiting would have given a city preparing for war more time to finish.',
        },
        {
          id: 'mytilene-open-demand',
          text: 'Send the fleet openly with clear terms: hand over the ships and pull down the walls, or face war.',
          caseFor: 'It shows force while still giving the city a way to step back.',
          effects: [
            { factorId: 'deterrence', change: 1 },
            { factorId: 'care', change: 1 },
          ],
          consequence:
            'A surprise is tried first, and fails. The generals then deliver demands, Mytilene refuses, and fighting starts.',
          tradeOff: 'An open warning gives up surprise, and the terms may be too hard to accept.',
        },
      ],
    },
    {
      id: 'first-sentence',
      title: 'The city surrenders',
      situation:
        'It is 427 BCE. Mytilene has surrendered, on terms that no one is to be imprisoned, enslaved or killed before its envoys have pleaded at Athens. The men thought responsible have been sent here. The assembly is angry, and must decide what to do with the city.',
      variants: [],
      available: [
        {
          id: 'doc-anger',
          title: 'Why people are so angry',
          text: 'Mytilene revolted although it was not held as a subject like other cities. A Peloponnesian fleet even crossed to the eastern side of the sea in its support, which many take as proof of a long plan.',
          sourceIds: thuc,
        },
        {
          id: 'doc-surrender',
          title: 'The terms of surrender',
          text: 'The Athenian commander, Paches, agreed that the Mytilenians could send envoys to plead their cause, and that he would not put citizens to death before they returned.',
          sourceIds: thuc,
        },
        {
          id: 'doc-proposal',
          title: 'The proposal before you',
          text: 'Cleon, the most influential speaker with the people, proposes death for all the grown men of Mytilene and slavery for the women and children.',
          sourceIds: thuc,
        },
      ],
      options: [
        {
          id: 'mytilene-first-death',
          text: 'Vote for Cleon’s proposal: death for the men, slavery for the women and children.',
          caseFor:
            'A city that had every privilege chose to betray Athens in war. If that is survived, others will try it.',
          effects: [
            { factorId: 'deterrence', change: 2 },
            { factorId: 'distinction', change: -2 },
          ],
          consequence: 'The motion passes. A ship leaves for Lesbos carrying the order.',
          tradeOff: 'It condemns people who had no part in the decision to revolt.',
          historical: true,
        },
        {
          id: 'mytilene-first-leaders',
          text: 'Argue that only those who led the revolt should be punished.',
          caseFor: 'Punishment should fall on those who chose the act, not on everyone near them.',
          effects: [
            { factorId: 'distinction', change: 2 },
            { factorId: 'care', change: 1 },
          ],
          consequence:
            'You are outvoted. The motion for death passes and a ship leaves with the order.',
          tradeOff: 'Finding out who led takes time, and some who helped may escape.',
        },
        {
          id: 'mytilene-first-property',
          text: 'Argue for taking the city’s walls, ships and land, but killing and enslaving no one.',
          caseFor: 'It removes the power to revolt again and leaves people alive to pay their way.',
          effects: [
            { factorId: 'deterrence', change: 1 },
            { factorId: 'distinction', change: 1 },
          ],
          consequence:
            'You are outvoted. The motion for death passes and a ship leaves with the order.',
          tradeOff: 'It punishes the whole city’s livelihood and spares the leaders’ lives.',
        },
        {
          id: 'mytilene-first-adjourn',
          text: 'Ask for the vote to wait until tempers have cooled and the envoys are fully heard.',
          caseFor: 'A sentence of death cannot be taken back, and anger is a poor judge.',
          effects: [{ factorId: 'care', change: 2 }],
          consequence: 'The assembly will not wait. The motion for death passes that day.',
          tradeOff: 'Delay can look like weakness, and it leaves the question open in wartime.',
        },
      ],
    },
    {
      id: 'reopen',
      title: 'The morning after',
      situation:
        'A day has passed. Many citizens now feel that condemning a whole city for the acts of some was savage. The envoys of Mytilene and their Athenian supporters ask the authorities to put the question again.',
      variants: [],
      available: [
        {
          id: 'doc-repentance',
          title: 'The mood in the city',
          text: 'Thucydides describes the change: “The morrow brought repentance with it and reflection on the horrid cruelty of a decree, which condemned a whole city to the fate merited only by the guilty.”',
          sourceIds: thuc,
        },
        {
          id: 'doc-ship',
          title: 'Where things stand',
          text: 'The ship with the order has already sailed. Any change must be sent after it.',
          sourceIds: thuc,
        },
      ],
      options: [
        {
          id: 'mytilene-reopen',
          text: 'Support calling the assembly again.',
          caseFor: 'A city may correct itself while there is still time to act on the correction.',
          effects: [{ factorId: 'care', change: 1 }],
          consequence: 'The assembly is called again that day.',
          tradeOff: 'If votes can always be reopened, no decision is ever quite settled.',
          historical: true,
        },
        {
          id: 'mytilene-stand',
          text: 'Oppose it. The assembly has voted, and the decree should stand.',
          caseFor:
            'A city whose decisions change from one day to the next cannot command respect or plan a war.',
          effects: [
            { factorId: 'care', change: -1 },
            { factorId: 'deterrence', change: 1 },
          ],
          consequence: 'Most want another chance to decide. The assembly is called again that day.',
          tradeOff: 'Holding to a vote can mean holding to a mistake that cannot be undone.',
        },
      ],
    },
    {
      id: 'second-vote',
      title: 'Cleon and Diodotus',
      situation:
        'The assembly has met again. Cleon defends yesterday’s decree. Diodotus, who also opposed it yesterday, speaks against it. Now you must raise your hand.',
      variants: [],
      available: [
        {
          id: 'doc-cleon',
          title: 'From Cleon’s speech',
          text: 'Cleon calls the empire a despotism held by strength, and says: “Punish them as they deserve, and teach your other allies by a striking example that the penalty of rebellion is death.”',
          sourceIds: thuc,
        },
        {
          id: 'doc-diodotus',
          title: 'From Diodotus’s speech',
          text: 'Diodotus argues from the interest of Athens: “the question is not justice, but how to make the Mitylenians useful to Athens.” If surrender brings the same fate as resistance, he says, rebels will hold out to the last.',
          sourceIds: thuc,
        },
        {
          id: 'doc-commons',
          title: 'A claim about the common people',
          text: 'Diodotus says the common people of Mytilene had no part in the revolt and surrendered the town once they were given arms. Killing them, he warns, would turn the common people of every allied city against Athens.',
          sourceIds: thuc,
        },
      ],
      options: [
        {
          id: 'mytilene-second-death',
          text: 'Vote to keep the decree.',
          caseFor:
            'Mercy here tells every ally that a failed revolt costs little. Firmness now may save Athenian lives later.',
          effects: [
            { factorId: 'deterrence', change: 2 },
            { factorId: 'distinction', change: -2 },
          ],
          consequence:
            'The hands raised on each side are almost equal. Yours is among those for keeping the decree.',
          tradeOff:
            'It accepts the deaths of many who did nothing, and may teach rebels never to surrender.',
        },
        {
          id: 'mytilene-second-diodotus',
          text: 'Vote with Diodotus: try the men sent as guilty, and leave the rest of the city alone.',
          caseFor:
            'Athens keeps a city that can pay, and keeps a reason for ordinary people elsewhere to side with it.',
          effects: [
            { factorId: 'distinction', change: 2 },
            { factorId: 'care', change: 1 },
          ],
          consequence:
            'The hands raised on each side are almost equal. Yours is among those for Diodotus.',
          tradeOff: 'Other cities may conclude that only the leaders of a revolt run a great risk.',
          historical: true,
        },
        {
          id: 'mytilene-second-inquiry',
          text: 'Move that the killing be stopped while an inquiry finds out who did what.',
          caseFor:
            'Neither speaker can know from Athens how far the people of Mytilene shared in the revolt.',
          effects: [
            { factorId: 'care', change: 2 },
            { factorId: 'distinction', change: 1 },
          ],
          consequence:
            'Your motion finds little support in a room split between two plans, and you are left to watch the count between them.',
          tradeOff: 'A third course can divide those who want to spare the city.',
        },
      ],
    },
    {
      id: 'prisoners',
      title: 'The men held in Athens',
      situation:
        'Diodotus’s motion has carried, narrowly, and a second ship has raced after the first. Cleon now moves that the men Paches sent to Athens as leaders of the revolt be put to death.',
      variants: [
        {
          chose: 'mytilene-second-death',
          situation:
            'Your side lost by very little: Diodotus’s motion has carried, and a second ship has raced after the first. Cleon now moves that the men Paches sent to Athens as leaders of the revolt be put to death.',
        },
      ],
      available: [
        {
          id: 'doc-prisoners',
          title: 'Who the prisoners are',
          text: 'Paches chose and sent these men, as people he thought concerned in the revolt. Thucydides puts their number at rather more than a thousand, a figure some modern readers doubt.',
          sourceIds: [...thuc, ...revolt],
        },
        {
          id: 'doc-diodotus-trial',
          title: 'What Diodotus proposed',
          text: 'Diodotus asked the assembly to try calmly those whom Paches had sent as guilty, and to leave the others undisturbed.',
          sourceIds: thuc,
        },
      ],
      options: [
        {
          id: 'mytilene-prisoners-death',
          text: 'Vote to put them to death.',
          caseFor:
            'These are the men held responsible. Sparing the city does not mean sparing those who led it into war.',
          effects: [
            { factorId: 'deterrence', change: 1 },
            { factorId: 'distinction', change: -1 },
          ],
          consequence: 'The motion passes. The prisoners are put to death.',
          tradeOff: 'A large group is killed on one commander’s judgement of who was involved.',
          historical: true,
        },
        {
          id: 'mytilene-prisoners-trial',
          text: 'Insist that each man be heard and judged on what he did.',
          caseFor: 'Being sent as a suspect is not the same as being shown to be guilty.',
          effects: [
            { factorId: 'distinction', change: 2 },
            { factorId: 'care', change: 1 },
          ],
          consequence: 'You do not carry the assembly. Cleon’s motion passes.',
          tradeOff: 'Hearing so many would take long, with a war still to fight.',
        },
        {
          id: 'mytilene-prisoners-hold',
          text: 'Argue for holding them as prisoners, as a pledge for Lesbos’s good behaviour.',
          caseFor: 'Living prisoners give their families a reason to keep the peace.',
          effects: [
            { factorId: 'deterrence', change: 1 },
            { factorId: 'distinction', change: 1 },
          ],
          consequence: 'You do not carry the assembly. Cleon’s motion passes.',
          tradeOff: 'Guarding them is a burden, and their guilt is never settled.',
        },
      ],
    },
  ],
  outcomes: [
    {
      id: 'example',
      title: 'You stood for the example',
      text: 'At the decisive vote you chose to make Mytilene a warning. Had enough citizens joined you, the order would have stood, and a whole city would have paid for a revolt that not all of it chose. Whether fear would have kept other allies loyal, or made them fight to the end, is what the two speakers disputed.',
      when: [{ chose: 'mytilene-second-death' }],
    },
    {
      id: 'proof',
      title: 'You asked for proof',
      text: 'You kept returning to the question of what was actually known, and about whom. In a wartime assembly that is a hard position to hold: it satisfies neither those who want an example nor those who want the matter closed.',
      when: [{ chose: 'mytilene-prisoners-trial' }, { factorId: 'care', atLeast: 3 }],
    },
    {
      id: 'line-at-guilt',
      title: 'You drew a line around the guilty',
      text: 'Across your choices you tried to separate those who led the revolt from those who lived under their leaders. That protects the innocent, but leaves you to say how guilt is to be shown, and what an empire held by force may fairly call guilt.',
      when: [{ factorId: 'distinction', atLeast: 2 }],
    },
    {
      id: 'drew-back',
      title: 'You drew back from the worst',
      text: 'You would not, in the end, vote to destroy the city, though other choices of yours leaned towards firmness. Many who change a harsh decision still accept severe punishment. Where your limit lay, and what set it, is worth asking.',
      when: [],
    },
  ],
  historicalOutcome: [
    {
      text: 'The first assembly voted to kill the grown men and enslave the women and children. The next day a second assembly reversed this by a show of hands that was almost equal.',
      sourceIds: thuc,
    },
    {
      text: 'The second ship arrived just after the first, as Paches had read the order and was preparing to carry it out. The massacre was prevented.',
      sourceIds: thuc,
    },
    {
      text: 'On Cleon’s motion the Athenians put to death the men Paches had sent, whom Thucydides numbers at rather more than a thousand. Some scholars think the figure is a copying error and the true number far smaller.',
      sourceIds: [...thuc, ...revolt],
    },
    {
      text: 'Mytilene’s walls were pulled down and its ships taken. Most of the land of Lesbos was divided into allotments given to the gods and to Athenians, and Lesbians paid rent to farm it.',
      sourceIds: thuc,
    },
  ],
  hindsight: [
    {
      text: 'Thucydides wrote that he gave speakers what he thought each occasion demanded, keeping as close as he could to the general sense. The speeches of Cleon and Diodotus are not transcripts.',
      sourceIds: thuc,
    },
    {
      text: 'Historians disagree about whether the common people of Mytilene really favoured Athens, or surrendered mainly because food was running out.',
      sourceIds: revolt,
    },
  ],
  simplifications: [
    'Your vote cannot be shown to change the result, so the story follows what was recorded at each step, however you vote. The outcome describes the stand you took.',
    'Almost everything here comes from one writer, Thucydides, who had his own views, including about Cleon.',
    'A year of war and siege is compressed into a few moments, and it is not certain that each choice was put to an assembly in this form.',
    'Most of the alternative proposals are devices for thinking; only some were argued at the time.',
    'Women, enslaved people and resident foreigners had no vote, and the people of Mytilene had only their envoys.',
  ],
  thinkerIds: ['machiavelli', 'hobbes'],
  lessonIds: ['ethos-pathos-logos', 'persuasion-and-manipulation', 'steelmanning'],
  debateTopic: 'Is it ever right to punish a whole community to deter others?',
  contentStatus: 'draft',
};
