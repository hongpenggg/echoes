import type { Scenario } from '../../domain/scenario.js';

const lab = ['wp-metallurgical-laboratory'];
const franck = ['wp-franck-report'];
const petition = ['szilard-petition-1945'];
const aboutPetition = ['wp-szilard-petition'];
const bombings = ['wp-atomic-bombings'];
const committee = ['wp-interim-committee'];

export const chicago1945: Scenario = {
  id: 'chicago-1945',
  version: 1,
  title: 'The bomb: a scientist in Chicago',
  summary:
    'It is the summer of 1945. You helped make an atomic bomb possible. What should you say about using it, and to whom?',
  period: 'June to July 1945',
  place: 'The Metallurgical Laboratory, University of Chicago',
  minutes: 20,
  briefing: [
    {
      text: 'The Metallurgical Laboratory is part of the secret American project to build an atomic bomb. It produced the first controlled nuclear chain reaction in December 1942, and works on making plutonium.',
      sourceIds: lab,
    },
    {
      text: 'Germany surrendered in May 1945. Many scientists had joined the work out of fear that Germany would build a bomb first. The war with Japan goes on, at enormous cost in lives.',
      sourceIds: [...petition, ...bombings],
    },
  ],
  role: 'You are a scientist at the laboratory. You understand what the weapon may do. You do not command it, and you are not told most military or diplomatic plans.',
  objective:
    'Decide what advice you would give, what you would put your name to, and how far you would go to be heard.',
  constraints: [
    'The work is secret. Speaking outside it could end your career and bring criminal charges.',
    'You do not know what Japan’s leaders will accept, or what invasion or diplomacy is planned.',
    'The decision belongs to the President and his government, not to the laboratory.',
  ],
  stakeholders: [
    {
      name: 'People in Japanese cities',
      interest: 'Their lives. They have no knowledge of the weapon and no voice in the decision.',
      sourceIds: bombings,
    },
    {
      name: 'Allied service members and prisoners',
      interest: 'An end to a war that is still killing them.',
      sourceIds: bombings,
    },
    {
      name: 'The President and his advisers',
      interest: 'Ending the war, and the position of the United States after it.',
      sourceIds: committee,
    },
    {
      name: 'Your fellow scientists',
      interest:
        'A say about something they made, without betraying their duty of secrecy. They do not agree among themselves.',
      sourceIds: [...franck, ...aboutPetition],
    },
  ],
  factors: [
    {
      id: 'war-end',
      label: 'Weight on ending the war soon',
      description: 'How far your choices put first a quick end to the present fighting.',
      start: 0,
    },
    {
      id: 'aftermath',
      label: 'Weight on the world afterwards',
      description: 'How far your choices put first the precedent set and the risk of an arms race.',
      start: 0,
    },
    {
      id: 'channels',
      label: 'Keeping within authority',
      description: 'How far your choices stay inside secrecy rules and the chain of command.',
      start: 0,
    },
  ],
  points: [
    {
      id: 'advice',
      title: 'What should the scientists say?',
      situation:
        'Early June 1945. Arthur Compton, who leads the project in Chicago, has had a committee under the physicist James Franck set up to consider what the bomb means for politics and society. Colleagues ask what you think it should say about first use.',
      variants: [],
      available: [
        {
          id: 'doc-war',
          title: 'The war as the public knows it',
          text: 'Germany has surrendered. Fighting with Japan has been very fierce, and American bombers have been burning Japanese cities with incendiary bombs. Victory seems likely, but its price does not seem small.',
          sourceIds: bombings,
        },
        {
          id: 'doc-committee',
          title: 'The committee',
          text: 'The committee meets in secret. It is chaired by James Franck, and its members include Leo Szilard, Glenn Seaborg and Eugene Rabinowitch.',
          sourceIds: franck,
        },
      ],
      options: [
        {
          id: 'chicago-demonstration',
          text: 'Urge that the bomb first be shown to representatives of other nations, on a desert or an empty island.',
          caseFor:
            'The world could see the danger, and agreement on control would still be possible.',
          effects: [
            { factorId: 'aftermath', change: 2 },
            { factorId: 'war-end', change: -1 },
          ],
          consequence: 'Your view is close to where the committee’s report ends up.',
          tradeOff: 'A demonstration might fail or fail to persuade, while the fighting continued.',
          historical: true,
        },
        {
          id: 'chicago-use',
          text: 'Urge military use as soon as the weapon is ready, if it can force a surrender.',
          caseFor:
            'Each week of war costs lives, and a weapon that ends it may save more than it takes.',
          effects: [
            { factorId: 'war-end', change: 2 },
            { factorId: 'aftermath', change: -1 },
          ],
          consequence: 'Some colleagues agree strongly. The committee’s report takes another line.',
          tradeOff: 'It accepts killing on a vast scale and sets the first example for others.',
        },
        {
          id: 'chicago-facts-only',
          text: 'Say that scientists should explain what the weapon does and leave its use to those who see the whole war.',
          caseFor:
            'You know physics, not Japanese politics or military plans, and no one elected you.',
          effects: [{ factorId: 'channels', change: 1 }],
          consequence: 'The committee goes further than you would, and gives political advice.',
          tradeOff: 'Those who understand the weapon best give up a say in what it is for.',
        },
        {
          id: 'chicago-never',
          text: 'Urge that it not be used in this war, and that its existence be kept secret as long as possible.',
          caseFor: 'Not revealing the weapon might delay a race to build it in other countries.',
          effects: [
            { factorId: 'aftermath', change: 2 },
            { factorId: 'war-end', change: -2 },
          ],
          consequence: 'A few share your view. Many doubt that such a secret can be kept.',
          tradeOff: 'It gives up any effect the weapon might have had in ending the war.',
        },
      ],
    },
    {
      id: 'petition',
      title: 'A petition comes round',
      situation:
        'July 1945. The Franck committee’s report went to Washington in June, and you have heard of no change of course. Leo Szilard is asking scientists to sign a petition to President Truman.',
      variants: [],
      available: [
        {
          id: 'doc-franck',
          title: 'What the committee argued',
          text: 'The report held that American discoveries could not stay secret for ever and foresaw a nuclear arms race. It recommended against using the bomb to force Japan’s surrender without first demonstrating it, or else keeping it secret as long as possible.',
          sourceIds: franck,
        },
        {
          id: 'doc-petition-terms',
          title: 'What the petition asks',
          text: 'It asks the President to rule that atomic bombs not be used “unless the terms which will be imposed upon Japan have been made public in detail and Japan knowing these terms has refused to surrender”.',
          sourceIds: petition,
        },
        {
          id: 'doc-petition-warning',
          title: 'Its warning',
          text: 'The petition warns that a nation which sets the precedent “may have to bear the responsibility of opening the door to an era of devastation on an unimaginable scale”. It also grants that atomic attacks may well be an effective way of fighting.',
          sourceIds: petition,
        },
      ],
      options: [
        {
          id: 'chicago-sign',
          text: 'Sign it.',
          caseFor:
            'It does not forbid use. It asks that Japan first be told the terms and given a choice.',
          effects: [
            { factorId: 'aftermath', change: 1 },
            { factorId: 'war-end', change: -1 },
          ],
          consequence:
            'Your name joins those of colleagues. Others in the laboratory refuse, some sharply.',
          tradeOff:
            'Publishing terms could seem to soften the demand for surrender or prolong talks.',
        },
        {
          id: 'chicago-refuse-use',
          text: 'Refuse, because the military should be free to use the bomb to end the war.',
          caseFor: 'Conditions and delay are paid for by those still fighting and held prisoner.',
          effects: [{ factorId: 'war-end', change: 2 }],
          consequence: 'You say why. The argument in the laboratory grows sharper.',
          tradeOff: 'You pass up a request that Japan be given a clear chance to surrender first.',
        },
        {
          id: 'chicago-refuse-role',
          text: 'Refuse, because a petition from scientists is not the right way to settle this.',
          caseFor:
            'The President has information you lack, and those advising him have heard the scientists.',
          effects: [{ factorId: 'channels', change: 1 }],
          consequence: 'You stay off the list. The petition goes on gathering names without yours.',
          tradeOff: 'You cannot know that the concerns you share have reached the President.',
        },
      ],
    },
    {
      id: 'poll',
      title: 'The laboratory is asked',
      situation:
        'The petition has stirred much disagreement. The laboratory’s director, Farrington Daniels, is surveying scientists on how the bomb should be used. Which answer do you give?',
      variants: [],
      available: [
        {
          id: 'doc-poll',
          title: 'The choice on the paper',
          text: 'The answers run from full military use, through kinds of demonstration, to keeping the weapon out of combat altogether.',
          sourceIds: aboutPetition,
        },
        {
          id: 'doc-petition-power',
          title: 'A line from the petition',
          text: '“The atomic bombs at our disposal represent only the first step in this direction, and there is almost no limit to the destructive power which will become available in the course of their future development.”',
          sourceIds: petition,
        },
      ],
      options: [
        {
          id: 'chicago-poll-military',
          text: 'Use it militarily, to bring surrender with the fewest Allied casualties.',
          caseFor: 'A government at war owes its own people the quickest victory it can win.',
          effects: [{ factorId: 'war-end', change: 2 }],
          consequence: 'Your answer is recorded. Only a minority of those asked choose it.',
          tradeOff: 'Japanese civilians bear the cost, and no warning step is required.',
        },
        {
          id: 'chicago-poll-japan-demo',
          text: 'Give a military demonstration in Japan, with a fresh chance to surrender before full use.',
          caseFor:
            'It shows the power where Japan’s leaders cannot dismiss it, and still offers a way out.',
          effects: [
            { factorId: 'war-end', change: 1 },
            { factorId: 'aftermath', change: 1 },
          ],
          consequence: 'Your answer is recorded. More of those asked choose it than any other.',
          tradeOff: 'A demonstration on enemy soil may still kill, and may not be understood.',
        },
        {
          id: 'chicago-poll-us-demo',
          text: 'Demonstrate it in the United States, with Japanese representatives watching.',
          caseFor: 'Japan could learn what it faces without anyone being attacked.',
          effects: [
            { factorId: 'aftermath', change: 2 },
            { factorId: 'war-end', change: -1 },
          ],
          consequence: 'Your answer is recorded, with a fair number of others.',
          tradeOff:
            'Japan’s government might not send anyone, or might not believe what they report.',
        },
        {
          id: 'chicago-poll-no-combat',
          text: 'Use it only in a public demonstration, never against people.',
          caseFor: 'Some weapons should not be used, and the first use is the time to say so.',
          effects: [
            { factorId: 'aftermath', change: 2 },
            { factorId: 'war-end', change: -2 },
          ],
          consequence: 'Your answer is recorded. Few colleagues go this far.',
          tradeOff: 'If Japan fought on, the war would have to be finished by other deadly means.',
        },
      ],
    },
    {
      id: 'route',
      title: 'How should it travel?',
      situation:
        'The signed petition is ready. There is argument about how to get it to the President, and whether the chain of command will ever pass it on.',
      variants: [
        {
          chose: 'chicago-refuse-use',
          situation:
            'The petition you did not sign is ready. Colleagues who did sign ask what you think they may rightly do to get it to the President.',
        },
        {
          chose: 'chicago-refuse-role',
          situation:
            'The petition you did not sign is ready. Colleagues who did sign ask what you think they may rightly do to get it to the President.',
        },
      ],
      available: [
        {
          id: 'doc-addressee',
          title: 'Who it is meant for',
          text: 'The petition is addressed to the President as Commander-in-Chief, and says the decision on using the bombs is in his hands.',
          sourceIds: petition,
        },
        {
          id: 'doc-secrecy',
          title: 'The rule of secrecy',
          text: 'The existence of the weapon is secret, and even the committee on its consequences worked under tight security.',
          sourceIds: franck,
        },
      ],
      options: [
        {
          id: 'chicago-route-chain',
          text: 'Send it up through the official chain of command.',
          caseFor:
            'It is lawful, protects the secret, and gives officials no reason to dismiss the signers.',
          effects: [{ factorId: 'channels', change: 2 }],
          consequence: 'The petition goes into official hands. You hear nothing back.',
          tradeOff:
            'Anyone along the chain can delay it, and you may never learn whether it arrived.',
          historical: true,
        },
        {
          id: 'chicago-route-direct',
          text: 'Look for a trusted person who can put it before the President directly.',
          caseFor: 'It keeps the secret while avoiding officials who may already have decided.',
          effects: [
            { factorId: 'channels', change: -1 },
            { factorId: 'aftermath', change: 1 },
          ],
          consequence: 'No one you can reach is able to promise a hearing. The weeks are short.',
          tradeOff: 'Going round your superiors may cost trust and still fail.',
        },
        {
          id: 'chicago-route-public',
          text: 'Make the issue public, through members of Congress or the press, despite the secrecy rules.',
          caseFor: 'A choice this large should not be made where no citizen can question it.',
          effects: [
            { factorId: 'channels', change: -2 },
            { factorId: 'aftermath', change: 1 },
          ],
          consequence:
            'You find few willing to join you. Acting alone would put you at grave legal risk.',
          tradeOff: 'It breaks a promise of secrecy in wartime and could warn the enemy.',
        },
      ],
    },
  ],
  outcomes: [
    {
      id: 'beyond-secrecy',
      title: 'You would go outside the walls',
      text: 'You judged that the public had a claim to this question that outweighed secrecy. In the simulation this does not move the decision, which is made elsewhere. It does raise the question of when a person may break a promise for the sake of others, and who decides that the moment has come.',
      when: [{ chose: 'chicago-route-public' }],
    },
    {
      id: 'end-the-war',
      title: 'You put the present war first',
      text: 'Your choices gave most weight to ending the fighting soon. That takes seriously the people still dying each day. It also rests on beliefs about what would make Japan surrender, which you had no good way to test from Chicago.',
      when: [{ factorId: 'war-end', atLeast: 3 }],
    },
    {
      id: 'world-after',
      title: 'You put the world afterwards first',
      text: 'Your choices gave most weight to the precedent and the danger of an arms race. That looks past the emergency to those who would live with the weapon. It asks people in the present war to carry some of the cost of that caution.',
      when: [{ factorId: 'aftermath', atLeast: 3 }],
    },
    {
      id: 'divided',
      title: 'You weighed one duty against another',
      text: 'Your choices did not put any one concern far above the rest. The scientists were divided too. Holding several duties at once can be honest, but a decision may be made before you have finished weighing them.',
      when: [],
    },
  ],
  historicalOutcome: [
    {
      text: 'Franck took the committee’s report to Washington in June. A panel of four scientists advising the government wrote on 16 June that it could propose no technical demonstration likely to end the war and saw no acceptable alternative to direct military use.',
      sourceIds: [...franck, ...committee],
    },
    {
      text: 'The Szilard petition, dated 17 July, was signed by 70 scientists. It never made its way through the chain of command to President Truman.',
      sourceIds: [...aboutPetition, ...petition],
    },
    {
      text: 'The United States dropped atomic bombs on Hiroshima on 6 August and on Nagasaki on 9 August 1945. Japan announced its surrender on 15 August, after the bombings and after the Soviet Union had declared war on it.',
      sourceIds: bombings,
    },
  ],
  hindsight: [
    {
      text: 'The bombings killed an estimated 150,000 to 246,000 people, most of them civilians.',
      sourceIds: bombings,
    },
    {
      text: 'The first test explosion took place in New Mexico on 16 July, the day before the petition’s date. On 26 July the Potsdam Declaration demanded surrender and warned of “prompt and utter destruction”, without mentioning an atomic bomb.',
      sourceIds: ['wp-potsdam-declaration'],
    },
    {
      text: 'A government committee had already advised in June that the bomb be used against Japan without warning.',
      sourceIds: committee,
    },
    {
      text: 'People still disagree about whether the bombings were needed to end the war and whether they can be justified.',
      sourceIds: bombings,
    },
  ],
  simplifications: [
    'You are an invented scientist. No single person at the laboratory could decide whether or how the bomb was used, and the story does not let your choices change that.',
    'The committee’s report was secret. The simulation assumes you have heard its argument.',
    'The full text of the Franck Report could not be checked for this draft; its argument is given as a reference work describes it.',
    'The real survey offered five answers; two are merged or left out here. The order and exact dates of the petition and survey are simplified.',
    'The petition had more than one version. Only the version dated 17 July is used.',
    'The views of Japanese people and leaders, on which much depended, are almost absent from what you can see.',
  ],
  thinkerIds: ['einstein'],
  lessonIds: ['falsifiability-and-uncertainty', 'unresolved-disagreement', 'steelmanning'],
  debateTopic: 'Do scientists have a duty to decide how their discoveries are used?',
  contentStatus: 'draft',
};
