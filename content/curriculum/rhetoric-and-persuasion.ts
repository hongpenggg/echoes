import type { Track } from '../../domain/curriculum.js';

export const track: Track = {
  id: 'rhetoric-and-persuasion',
  title: 'Rhetoric and Persuasion',
  description: 'How words move people, and how to move them in ways that respect their judgement.',
  lessons: [
    {
      id: 'ethos-pathos-logos',
      title: 'Ethos, pathos and logos',
      description: 'Three routes to persuasion described by Aristotle, and how to weigh each.',
      difficulty: 'introductory',
      minutes: 8,
      objectives: [
        'Recognise appeals to character, emotion and argument',
        'Judge whether an appeal is relevant to the point at issue',
      ],
      explanation: [
        'Aristotle\'s "Rhetoric" describes three means of persuasion that a speaker can supply.',
        "**Ethos** is persuasion through the speaker's character as the speech presents it: seeming knowledgeable, honest and well-meaning towards the listeners.",
        '**Pathos** is persuasion by putting the audience into a state of feeling that affects how they judge. **Logos** is persuasion through the argument itself.',
        'None of the three is a fault. Expertise can be a good reason for trust, and fear of a real danger can be fitting. The test is relevance and accuracy: does this person know about this matter, and does this feeling match the facts?',
        'Most real speech mixes all three. Sort a passage by asking what each sentence is doing to make you agree.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'Three appeals in one pitch',
          text: '"I have coached juniors here for nine years. Last week a ten-year-old went home in tears after sitting out a whole match. Equal playing time keeps beginners coming back, and we need them to field teams."',
          analysis:
            'Experience offers ethos, the child offers pathos, and the link between playing time, retention and team numbers offers logos. Each can be questioned on its own.',
        },
        {
          kind: 'counterexample',
          title: 'An appeal that misses',
          text: '"I am a prize-winning violinist, so trust me: this diet will cure your insomnia."',
          analysis:
            'The credential may be real, but it concerns music. It gives no reason to trust the speaker about sleep.',
        },
      ],
      exercises: [
        {
          id: 'ethos-pathos-logos-match',
          type: 'match',
          prompt: 'Match each line to what it mainly relies on.',
          pairs: [
            {
              id: 'ethos-pathos-logos-match-ethos',
              left: '"I will be honest: I voted for this plan last year, and I now think I was wrong."',
              right: "The speaker's character",
              why: 'Admitting a mistake invites you to see the speaker as candid.',
            },
            {
              id: 'ethos-pathos-logos-match-pathos',
              left: '"Picture the silence if the only music room in town goes dark."',
              right: "The listener's feelings",
              why: 'The image asks you to feel the loss before weighing any reason.',
            },
            {
              id: 'ethos-pathos-logos-match-logos',
              left: '"The roof repair costs less than two years of hiring space, so repairing is cheaper if we stay longer than that."',
              right: 'The structure of the reasoning',
              why: 'It offers a comparison you can check step by step.',
            },
          ],
          takeaway: 'Name what is doing the persuading, then ask whether it deserves to.',
        },
        {
          id: 'ethos-pathos-logos-fitting',
          type: 'choice',
          skill: 'evaluate_evidence',
          prompt: 'Which appeal to emotion is most relevant to the decision?',
          stimulus:
            'A town is deciding whether to add lighting to an unlit footpath used after school.',
          options: [
            {
              id: 'ethos-pathos-logos-fitting-a',
              text: '"Think how proud our founders would be to see the town shine."',
              correct: false,
              why: "Pride is pleasant, but the founders' imagined approval says nothing about whether the path needs light.",
            },
            {
              id: 'ethos-pathos-logos-fitting-b',
              text: '"Children say they are scared there because they cannot see the ditch."',
              correct: true,
              why: 'The fear is tied to a specific hazard that lighting would address, and it can be checked.',
            },
            {
              id: 'ethos-pathos-logos-fitting-c',
              text: '"Anyone who votes against this clearly does not care about children."',
              correct: false,
              why: 'It mentions the users of the path, but uses guilt to silence objections instead of showing a need.',
            },
            {
              id: 'ethos-pathos-logos-fitting-d',
              text: '"Imagine the worst thing that could ever happen to a child in the dark."',
              correct: false,
              why: 'It raises a vague dread that no amount of evidence is attached to, and that could justify almost anything.',
            },
          ],
          takeaway:
            'An emotional appeal earns its place when the feeling fits facts that bear on the choice.',
        },
        {
          id: 'ethos-pathos-logos-write',
          type: 'write',
          skill: 'rewrite',
          prompt:
            'Rewrite this so that it uses all three appeals honestly. Invent modest details as needed.',
          stimulus: 'You should all help clean up the stream. It matters.',
          takeaway: 'The strongest appeals are ones you would be happy to have examined.',
          checklist: [
            'Your character appeal is something relevant to the stream',
            'The emotional appeal matches a concrete fact',
            'There is a reason that links cleaning to a result',
            'Nothing is exaggerated to get a stronger effect',
          ],
          modelAnswer:
            'I have walked past the stream every day for four years, and this spring I found a duck tangled in netting there. Most of the rubbish collects at one grate, so an hour from ten of us would clear the worst of it before it washes into the pond.',
          modelNote:
            'The duck gives the feeling something real to attach to. The grate gives the reason to think an hour is enough.',
        },
      ],
      takeaway:
        'Character, emotion and argument all persuade. Welcome each when it is relevant and accurate.',
      prerequisites: ['claims-premises-conclusions'],
      practiseIn: {
        format: 'oxford',
        why: 'A closing speech is a natural place to combine the three with care.',
      },
      relatedThinkerIds: ['plato', 'churchill'],
      criteria: ['clarity', 'evidence'],
      reading: [
        {
          title: "Aristotle's Rhetoric",
          url: 'https://plato.stanford.edu/entries/aristotle-rhetoric/',
          note: 'Stanford Encyclopedia of Philosophy. See the sections on the means of persuasion.',
        },
        { title: 'Modes of persuasion', url: 'https://en.wikipedia.org/wiki/Modes_of_persuasion' },
      ],
    },
    {
      id: 'framing-and-audience',
      title: 'Framing and audience',
      description: 'The same facts can look different depending on what you put in front.',
      difficulty: 'intermediate',
      minutes: 8,
      objectives: [
        'Notice what a framing highlights and what it leaves out',
        'Adapt to an audience without changing what you claim',
      ],
      explanation: [
        '**Framing** is the choice of what to put in the foreground: which words, which comparison, which figure. "Nine in ten seedlings survived" and "one in ten seedlings died" report the same result and can leave different impressions.',
        'You cannot avoid framing, because you cannot say everything at once. You can check whether your frame would mislead someone who saw only your version.',
        'A useful habit is to restate a claim the other way round, as a loss instead of a gain, or as a number of people instead of a percentage. If your judgement flips, the wording was doing some of the work.',
        'Thinking about your **audience** means asking what they already know, what they care about and what worries them. Choose examples and reasons that reach them. Do not tell different groups things that cannot all be true.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'Same proposal, two doors',
          text: 'To parents: "A later start gives teenagers a better chance of sleeping enough." To bus planners: "A later start moves school runs out of the busiest half hour."',
          analysis:
            'Each audience hears the consideration it is placed to judge. Both are claims the speaker must be able to support, and they are compatible.',
        },
        {
          kind: 'counterexample',
          title: 'A frame that hides',
          text: 'A seller writes "Battery now lasts 50% longer" when it went from two hours to three, while similar devices run for ten.',
          analysis:
            'The figure is right, since 3 is 50% more than 2. Without the comparison, a buyer may think the battery is good when it is still short.',
        },
      ],
      exercises: [
        {
          id: 'framing-and-audience-equivalent',
          type: 'choice',
          skill: 'multiple_choice',
          prompt: 'Which statement gives the same information as this one in a different frame?',
          stimulus: 'Invented figure: a treatment works for 70 out of every 100 patients.',
          options: [
            {
              id: 'framing-and-audience-equivalent-a',
              text: 'It fails for 30 in 100.',
              correct: true,
              why: 'The two counts add to 100, so nothing is added or lost. Only the emphasis changes.',
            },
            {
              id: 'framing-and-audience-equivalent-b',
              text: 'It works for most patients.',
              correct: false,
              why: 'True, but it drops the number. "Most" could mean 51 or 99 in 100.',
            },
            {
              id: 'framing-and-audience-equivalent-c',
              text: 'It makes patients 70% better.',
              correct: false,
              why: 'It reuses the figure but changes what it measures, from how many patients to how much each improves.',
            },
            {
              id: 'framing-and-audience-equivalent-d',
              text: 'Any patient who takes it is 70% cured.',
              correct: false,
              why: 'It sounds personal and precise, but a share of a group is not a degree of cure in one person.',
            },
          ],
          takeaway:
            'A change of frame keeps the facts. If the meaning of the number changes, it is a different claim.',
        },
        {
          id: 'framing-and-audience-adapt',
          type: 'choice',
          skill: 'multiple_choice',
          prompt:
            'You want the sports committee to fund a first-aid course. The committee is mainly worried about money. Which opening adapts to them honestly?',
          options: [
            {
              id: 'framing-and-audience-adapt-a',
              text: '"This course will pay for itself within a month," with no figures to back it.',
              correct: false,
              why: 'It speaks to their worry by asserting what you do not know.',
            },
            {
              id: 'framing-and-audience-adapt-b',
              text: '"If you cared about players, you would not be asking about cost."',
              correct: false,
              why: 'It rejects their concern and questions their motives, so it neither adapts nor informs.',
            },
            {
              id: 'framing-and-audience-adapt-c',
              text: '"First aid has a long and interesting history."',
              correct: false,
              why: 'It is safe and true, but connects with nothing the committee has to decide.',
            },
            {
              id: 'framing-and-audience-adapt-d',
              text: '"Here is the cost, set against hiring a first-aider."',
              correct: true,
              why: 'It starts from their concern and gives them figures they can check and compare.',
            },
          ],
          takeaway: 'Meet the audience at their real concern, and answer it with something true.',
        },
        {
          id: 'framing-and-audience-write',
          type: 'write',
          skill: 'reflect',
          prompt:
            'Write two headlines for this invented result, one stressing the good and one the bad, then a third that a fair reader would accept.',
          stimulus:
            'After a new recycling scheme, the share of waste recycled rose from 20% to 30%. Total waste also rose, from 100 to 120 tonnes a month.',
          takeaway: 'A fair summary includes the figure your preferred headline would leave out.',
          checklist: [
            'No headline states a false figure',
            'You notice what each one-sided headline leaves out',
            'The fair headline mentions both the higher share and the higher total',
            'Any amounts you give are worked out correctly',
          ],
          modelAnswer:
            'Good: "Recycling rate up by half." Bad: "Town now throws out 120 tonnes a month, up by a fifth." Fair: "Recycling rises from 20 to 36 tonnes a month, but unrecycled waste also rises, from 80 to 84."',
          modelNote:
            '30% of 120 is 36, leaving 84. The rate can improve while the amount that is not recycled still grows.',
        },
      ],
      takeaway:
        'Choose frames that help your listener see, and check what the other framing would show.',
      prerequisites: ['ethos-pathos-logos'],
      practiseIn: {
        format: 'devils_advocate',
        why: 'Hear the same facts framed against you and decide what actually changed.',
      },
      relatedThinkerIds: ['benjamin_franklin', 'mark_twain'],
      criteria: ['clarity', 'fairness'],
      reading: [
        {
          title: 'Framing effect (psychology)',
          url: 'https://en.wikipedia.org/wiki/Framing_effect_(psychology)',
        },
        {
          title: 'Framing (social sciences)',
          url: 'https://en.wikipedia.org/wiki/Framing_(social_sciences)',
        },
      ],
    },
    {
      id: 'clarity-and-signposting',
      title: 'Clarity, structure and signposting',
      description: 'Help your reader follow the route, so they can judge the destination.',
      difficulty: 'introductory',
      minutes: 7,
      objectives: [
        'State a main point early and order reasons behind it',
        'Use signposts that show how each part relates',
      ],
      explanation: [
        'A clear argument lets the reader disagree with you accurately. If they cannot tell what you claim, they cannot test it.',
        'Say your main point early. Give each paragraph one job. Prefer the concrete word to the grand one, and name who does what: "the committee cancelled the trip" tells more than "a cancellation occurred".',
        '**Signposting** is telling the reader where they are: "My first reason is", "The strongest objection is", "Even so". Good signposts show the logic, whether a sentence adds a reason, limits a claim or answers an objection.',
        'Signposts cannot supply logic that is missing. "Therefore" in front of an unrelated sentence only makes the gap look official.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'A route you can follow',
          text: '"We should compost canteen waste, for two reasons. The first is cost: we pay for each bin collected. The second is the garden, which now buys soil. The main worry is smell, and a sealed bin deals with most of it."',
          analysis:
            'The claim comes first, the count of reasons sets expectations, and the worry is marked as a worry before it is answered.',
        },
        {
          kind: 'counterexample',
          title: 'Fog',
          text: '"In terms of the waste situation, there are a number of factors which, moving forward, may be considered with regard to potential optimisation."',
          analysis:
            'No one does anything and nothing is claimed. Long words fill the place where a point should be.',
        },
      ],
      exercises: [
        {
          id: 'clarity-and-signposting-signpost',
          type: 'choice',
          skill: 'multiple_choice',
          prompt: 'Which word or phrase belongs in the gap?',
          stimulus:
            'Walking to the museum would save the coach fee. ____, it takes fifty minutes each way, which leaves little time inside.',
          options: [
            {
              id: 'clarity-and-signposting-signpost-a',
              text: 'Therefore',
              correct: false,
              why: 'It would claim that the long walk follows from the saving. It does not.',
            },
            {
              id: 'clarity-and-signposting-signpost-b',
              text: 'Moreover',
              correct: false,
              why: 'It announces a further point on the same side, but this one counts against walking.',
            },
            {
              id: 'clarity-and-signposting-signpost-c',
              text: 'However',
              correct: true,
              why: 'The second sentence weighs against the first, and this says so.',
            },
            {
              id: 'clarity-and-signposting-signpost-d',
              text: 'For example',
              correct: false,
              why: 'The walking time is not an instance of saving the fee.',
            },
          ],
          takeaway: 'A signpost should tell the truth about how two sentences are related.',
        },
        {
          id: 'clarity-and-signposting-opening',
          type: 'choice',
          skill: 'multiple_choice',
          prompt:
            'Which opening tells a reader most clearly what is claimed and how the case will run?',
          options: [
            {
              id: 'clarity-and-signposting-opening-a',
              text: '"Since the dawn of time, humans have wondered how best to spend lunch."',
              correct: false,
              why: 'It sounds like an opening, but claims nothing about this case and gives no route.',
            },
            {
              id: 'clarity-and-signposting-opening-b',
              text: '"Lunch should be longer: people now queue for half of it and skip clubs."',
              correct: true,
              why: 'It states the proposal and names the two reasons to expect.',
            },
            {
              id: 'clarity-and-signposting-opening-c',
              text: '"There are many interesting arguments on both sides of the lunch question, and I will look at some."',
              correct: false,
              why: 'It seems balanced and organised, but never says what the writer holds or which arguments are coming.',
            },
            {
              id: 'clarity-and-signposting-opening-d',
              text: '"Firstly, secondly and thirdly, I will now set out, in order, my points about lunch."',
              correct: false,
              why: 'It is full of signposts that point at nothing: no claim and no named reason.',
            },
          ],
          takeaway: 'Lead with the claim, then show the reader the reasons they are about to get.',
        },
        {
          id: 'clarity-and-signposting-write',
          type: 'write',
          skill: 'rewrite',
          prompt: 'Rewrite this in plain, ordered sentences. Keep the meaning.',
          stimulus:
            'It has been noticed that, with respect to the bike shed, there is a lack of space, and also lighting could be an issue, and so action should perhaps be taken, the shed being where theft has also occurred.',
          takeaway: 'Rewriting for clarity should keep both the meaning and the level of doubt.',
          checklist: [
            'The main point comes first',
            'The problems are separated and easy to count',
            'Someone is named as doing or being asked to do something',
            'Empty phrases are gone and no new facts are added',
          ],
          modelAnswer:
            'The school should perhaps improve the bike shed. It has three problems. It does not have enough space, its lighting may be poor, and bikes have been stolen from it.',
          modelNote:
            'The original hedged both the lighting and the need for action, so the rewrite keeps those doubts. Plain does not mean more certain.',
        },
      ],
      takeaway: 'State your point, order your reasons and mark each turn honestly.',
      prerequisites: ['claims-premises-conclusions'],
      practiseIn: {
        format: 'steelman',
        why: 'Restating another argument clearly shows whether you can see its structure.',
      },
      relatedThinkerIds: ['hemingway', 'feynman'],
      criteria: ['clarity'],
      reading: [
        { title: 'Plain language', url: 'https://en.wikipedia.org/wiki/Plain_language' },
        {
          title: 'The Elements of Style',
          author: 'William Strunk',
          url: 'https://www.gutenberg.org/ebooks/37134',
          note: 'A short, old and opinionated guide. The advice on concrete, economical writing still helps.',
        },
      ],
    },
    {
      id: 'persuasion-and-manipulation',
      title: 'Persuasion and manipulation',
      description: 'Where influence stops helping someone judge and starts working around them.',
      difficulty: 'intermediate',
      minutes: 9,
      objectives: [
        "Distinguish giving reasons from getting round someone's judgement",
        'Apply practical tests to a borderline case',
      ],
      explanation: [
        '**Persuasion**, in the sense worth practising, changes minds by giving people something they can weigh: reasons, evidence, and feelings that fit the facts. They remain free to say no.',
        '**Manipulation** influences people by getting round or exploiting the way they judge: false urgency, flattery used as a lever, playing on guilt, or arranging true facts to plant a false belief.',
        'Philosophers do not agree on one definition. Some stress that manipulation bypasses reason, others that it involves something like deception, others that it applies improper pressure. Each account faces hard cases.',
        'Useful questions: Would this still work if the person could see what I was doing? Am I trying to get them to believe or feel something the facts do not support? Would I think it fair if it were done to me?',
        'Manipulation can be used for an aim you think good, and it can work without a single false sentence. Neither settles whether it was fair.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'Pressure with a real reason',
          text: '"The forms are due on Friday, and after that the office cannot take them. If you want a place, decide by then."',
          analysis:
            'The urgency is real and stated openly, with the reason for it. It helps the listener plan their decision.',
        },
        {
          kind: 'counterexample',
          title: 'True words, false picture',
          text: 'A seller says "Three other people have looked at this bicycle today", knowing all three were friends killing time, so that the buyer will rush.',
          analysis:
            'The sentence is true and chosen to make the buyer believe in rival buyers. It would lose its force if the buyer knew who they were.',
        },
      ],
      exercises: [
        {
          id: 'persuasion-and-manipulation-classify',
          type: 'choice',
          skill: 'classify',
          prompt: 'Which of these is most clearly manipulation?',
          options: [
            {
              id: 'persuasion-and-manipulation-classify-a',
              text: 'A friend says they are worried about your late nights and explains what they have noticed.',
              correct: false,
              why: 'It involves feeling, but the worry is open and comes with observations you can dispute.',
            },
            {
              id: 'persuasion-and-manipulation-classify-b',
              text: 'A charity shows a real photograph of a flooded village and says what a donation would buy.',
              correct: false,
              why: 'The picture moves people, but it shows the actual situation and the request is plain.',
            },
            {
              id: 'persuasion-and-manipulation-classify-c',
              text: 'A classmate says "I thought you were one of the clever ones, who would see it my way".',
              correct: true,
              why: 'It offers no reason about the question. It ties your self-image to agreeing, so that doubting feels like losing status.',
            },
            {
              id: 'persuasion-and-manipulation-classify-d',
              text: 'A doctor strongly recommends a treatment and sets out its benefits and risks.',
              correct: false,
              why: 'The advice is forceful and comes from authority, but it gives you what you need to weigh it.',
            },
          ],
          takeaway:
            'Strong feeling or a firm view is not the mark of manipulation. Look for pressure that stands in place of reasons.',
        },
        {
          id: 'persuasion-and-manipulation-reply',
          type: 'choice',
          skill: 'best_rebuttal',
          prompt: 'Which reply best protects your judgement?',
          stimulus:
            '"Sign up for the trip right now. Everyone else already has. You do not want to be the one left out, do you?"',
          options: [
            {
              id: 'persuasion-and-manipulation-reply-a',
              text: '"You are manipulating me, so the trip must be a bad one."',
              correct: false,
              why: 'Spotting pressure does not show that what is being pushed is bad. The trip needs judging on its merits.',
            },
            {
              id: 'persuasion-and-manipulation-reply-b',
              text: '"What is the deadline, and what does it cost?"',
              correct: true,
              why: 'It sets the pressure aside and asks for the things that bear on the decision.',
            },
            {
              id: 'persuasion-and-manipulation-reply-c',
              text: '"If everyone really has signed up, it must be worth it. Put me down."',
              correct: false,
              why: 'Others choosing it may hint at something, but this accepts an unchecked claim and skips your own reasons.',
            },
            {
              id: 'persuasion-and-manipulation-reply-d',
              text: '"I never do what other people do."',
              correct: false,
              why: 'It resists the push, but lets the crowd decide your answer in reverse.',
            },
          ],
          takeaway: 'Slow down and ask for the information the pressure was standing in for.',
        },
        {
          id: 'persuasion-and-manipulation-write',
          type: 'write',
          skill: 'rewrite',
          prompt:
            'Rewrite this message so that it persuades without manipulating. You may add plausible invented facts.',
          stimulus:
            'After everything I have done for this band, you would really miss Saturday? Fine. I suppose some of us care more than others.',
          takeaway: 'Keep the honest wish and the real reason. Drop the penalty for saying no.',
          checklist: [
            'You say plainly what you are asking',
            'You give a reason that concerns the rehearsal itself',
            'Guilt and comparisons of loyalty are gone',
            'The other person can decline without being punished',
          ],
          modelAnswer:
            'Can you make Saturday? It is our last full rehearsal before the concert and we have not yet played the second piece with drums. I would really like you there. If you cannot come, could we find an hour another day?',
          modelNote:
            'The wish is still stated openly. What has gone is the attempt to make refusal feel like betrayal.',
        },
      ],
      takeaway:
        'Persuade in ways you could explain to the person while doing it, and that leave their judgement in charge.',
      prerequisites: ['ethos-pathos-logos', 'framing-and-audience'],
      practiseIn: {
        format: 'free',
        why: 'Try to move your opponent with reasons only, and notice any moment you reach for pressure.',
      },
      relatedThinkerIds: ['kant', 'machiavelli'],
      criteria: ['fairness', 'engagement'],
      reading: [
        {
          title: 'The Ethics of Manipulation',
          url: 'https://plato.stanford.edu/entries/ethics-manipulation/',
          note: 'Stanford Encyclopedia of Philosophy. Compares the main accounts and their hard cases.',
        },
      ],
    },
  ],
};
