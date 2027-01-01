import type { Track } from '../../domain/curriculum.js';

export const track: Track = {
  id: 'foundations-of-logic',
  title: 'Foundations of Logic',
  description:
    'Take arguments apart, see how their pieces are meant to fit, and test whether they do.',
  lessons: [
    {
      id: 'claims-premises-conclusions',
      title: 'Claims, premises and conclusions',
      description: 'Find what an argument is trying to show, and what it offers as reasons.',
      difficulty: 'introductory',
      minutes: 7,
      objectives: [
        'Tell an argument apart from a description, an explanation or a bare opinion',
        'Identify the conclusion and the premises that support it',
      ],
      explanation: [
        'A **claim** is a statement that can be true or false. "The library closes at six" is a claim. "Close the window" and "What time is it?" are not.',
        'An **argument** is a set of claims in which some are offered as reasons to accept another. The reasons are the **premises**. The claim they are meant to support is the **conclusion**.',
        'The conclusion can come first, last or in the middle. Words such as "so" and "therefore" often point to a conclusion, and "because" and "since" often point to a premise. They are only clues. Ask which claim the writer wants you to accept, and what they give you for it.',
        'Not every "because" makes an argument. If you already agree that the bread did not rise, "it did not rise because the yeast was dead" is an **explanation**: it says why something happened and is not trying to convince you that it did.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'Conclusion first',
          text: 'We should move the bus stop. Students cross a busy road to reach it, and there is space for a shelter on the school side.',
          analysis:
            'The first sentence is the conclusion. The two facts after it are premises, even though no word such as "because" announces them.',
        },
        {
          kind: 'counterexample',
          title: 'Opinions side by side',
          text: 'The new stadium is ugly. Ticket prices are too high. I miss the old ground.',
          analysis:
            'These are three claims or feelings, and none is offered as a reason for another. Strong views are not yet an argument.',
        },
      ],
      exercises: [
        {
          id: 'claims-premises-conclusions-find',
          type: 'choice',
          skill: 'identify_part',
          prompt: 'Which claim is the conclusion?',
          stimulus:
            'The orchestra should rehearse in the hall this term. The music room only seats twenty, and we now have thirty-one players. Besides, the hall is free on Tuesdays.',
          options: [
            {
              id: 'claims-premises-conclusions-find-a',
              text: 'The music room only seats twenty.',
              correct: false,
              why: 'It is a firm fact and comes early, but it is given as a reason for moving.',
            },
            {
              id: 'claims-premises-conclusions-find-b',
              text: 'The hall is free on Tuesdays.',
              correct: false,
              why: 'It comes last, where conclusions often sit, but "besides" signals one more supporting reason.',
            },
            {
              id: 'claims-premises-conclusions-find-c',
              text: 'The orchestra should rehearse in the hall this term.',
              correct: true,
              why: 'Every other sentence is there to support it. Nothing here is offered in support of those sentences.',
            },
            {
              id: 'claims-premises-conclusions-find-d',
              text: 'The orchestra has grown far too large for the music room it uses.',
              correct: false,
              why: 'It is a fair reading of the numbers, but the passage never says it. At most it is a step on the way to the recommendation.',
            },
          ],
          takeaway:
            'Find the conclusion by asking what the other sentences are working for. Position in the passage does not settle it.',
        },
        {
          id: 'claims-premises-conclusions-explain',
          type: 'choice',
          skill: 'classify',
          prompt: 'Which passage is an argument rather than an explanation?',
          options: [
            {
              id: 'claims-premises-conclusions-explain-a',
              text: 'The pitch must have been watered this morning, because the grass is wet and it has not rained.',
              correct: true,
              why: 'Whether the pitch was watered is the thing in doubt. The wet grass and dry weather are offered as reasons to believe it.',
            },
            {
              id: 'claims-premises-conclusions-explain-b',
              text: 'The match was cancelled because the pitch flooded.',
              correct: false,
              why: 'It contains "because", but the cancellation is taken as known. The sentence says why it happened.',
            },
            {
              id: 'claims-premises-conclusions-explain-c',
              text: 'Ice floats because it is less dense than liquid water.',
              correct: false,
              why: 'The science can make it sound like a proof, but nobody needs persuading that ice floats. It explains a known fact.',
            },
            {
              id: 'claims-premises-conclusions-explain-d',
              text: 'I think the referee was dreadful today, and I will say exactly that to anyone at all who cares to ask me.',
              correct: false,
              why: 'It is forceful and makes a judgement, but it gives no reason for the judgement.',
            },
          ],
          takeaway:
            '"Because" can introduce a reason to believe something or a cause of something already believed. Ask which is in doubt.',
        },
        {
          id: 'claims-premises-conclusions-write',
          type: 'write',
          skill: 'rewrite',
          prompt:
            'Rewrite this message as a numbered list of premises followed by the conclusion. Leave out anything that does no work.',
          stimulus:
            'Honestly, what a week. We ought to sell soup at the winter fair. Last year people were freezing, and soup is cheap to make in bulk. My cousin has a large pot we can borrow.',
          takeaway:
            'Setting out premises and conclusion shows what is being argued before you decide whether you agree.',
          checklist: [
            'The conclusion is the recommendation to sell soup',
            'Each premise is a complete claim on its own line',
            'The remark about the week is left out',
            'You have not added reasons the writer did not give',
          ],
          modelAnswer:
            "1. People at last year's winter fair were very cold. 2. Soup is cheap to make in bulk. 3. We can borrow a large pot. Therefore, we ought to sell soup at the winter fair.",
          modelNote:
            'The argument quietly assumes that this year will be cold too and that cold visitors will buy soup. Laying out premises makes such gaps easier to see, but first report what was actually said.',
        },
      ],
      takeaway:
        'An argument is reasons offered for a conclusion. Find the conclusion first, then ask what is holding it up.',
      prerequisites: [],
      practiseIn: {
        format: 'free',
        why: 'State one conclusion and the reasons for it, and see which reason gets questioned.',
      },
      relatedThinkerIds: ['socrates', 'sherlock'],
      criteria: ['clarity', 'reasoning'],
      reading: [
        {
          title: 'Argument and Argumentation',
          url: 'https://plato.stanford.edu/entries/argument/',
          note: 'Stanford Encyclopedia of Philosophy. What arguments are and what they are for.',
        },
        { title: 'Premise', url: 'https://en.wikipedia.org/wiki/Premise' },
      ],
    },
    {
      id: 'deduction-and-induction',
      title: 'Deduction and induction',
      description:
        'Some arguments aim to guarantee their conclusions. Others aim to make them likely.',
      difficulty: 'introductory',
      minutes: 8,
      objectives: [
        'Distinguish deductive from inductive arguments by the support they aim to give',
        'Judge an inductive argument as stronger or weaker',
      ],
      explanation: [
        'A **deductive argument** aims to show that its conclusion must be true if its premises are. All mammals have lungs; a whale is a mammal; so a whale has lungs.',
        'An **inductive argument** aims to show that its conclusion is probable given its premises. The ferry has been on time every morning for two months, so it will probably be on time tomorrow. The premise could be true and the conclusion false.',
        'Induction comes in degrees. It is **strong** when the premises, if true, make the conclusion very likely, and weak when they barely raise its chances. A strong inductive argument whose premises are true is often called **cogent**. New information can make a strong argument weak.',
        'You may have heard that deduction goes from general to particular and induction from particular to general. That is often so but not always. "Ana is in my class, Ben is in my class, so Ana and Ben are both in my class" is deductive and starts from particulars. What matters is the kind of support claimed.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'A strong induction',
          text: 'The chef has tasted forty ladles from different parts of the well-stirred pot, and all were too salty. The whole pot is too salty.',
          analysis:
            'The conclusion is not guaranteed, since an untasted ladle could differ. Stirring and a wide sample make it very likely.',
        },
        {
          kind: 'counterexample',
          title: 'Mathematical induction',
          text: 'The first domino falls. Whenever any domino falls, the next one does too. So every domino in the line falls.',
          analysis:
            'Proofs of this shape are called "mathematical induction", yet they are deductive: if both premises are true the conclusion cannot be false. The shared name misleads.',
        },
      ],
      exercises: [
        {
          id: 'deduction-and-induction-match',
          type: 'match',
          prompt: 'Match each argument to the best description of its support.',
          pairs: [
            {
              id: 'deduction-and-induction-match-guarantee',
              left: 'Every locker on this floor is blue. Locker 14 is on this floor. So locker 14 is blue.',
              right: 'The premises leave no way for the conclusion to be false.',
              why: 'If the first two claims hold, locker 14 has to be blue. This is deduction.',
            },
            {
              id: 'deduction-and-induction-match-strong',
              left: 'For thirty years the river near our invented town has risen each spring. It will rise this spring.',
              right: 'The conclusion is very likely but could still turn out false.',
              why: 'A long, regular record supports the prediction well, though a dry year could break it.',
            },
            {
              id: 'deduction-and-induction-match-weak',
              left: 'The two left-handed people I know are good at chess. So left-handed people are good at chess.',
              right: 'The premises give only slight support.',
              why: 'Two acquaintances say very little about left-handed people in general.',
            },
            {
              id: 'deduction-and-induction-match-broken',
              left: 'If the oven is on, the light is on. The light is on. So the oven must be on.',
              right: 'It claims a guarantee that the premises do not deliver.',
              why: '"Must" claims deduction, but something else could switch the light on. This is an unsuccessful deductive argument.',
            },
          ],
          takeaway:
            'First ask what level of support is claimed, then ask whether the premises deliver it.',
        },
        {
          id: 'deduction-and-induction-defeat',
          type: 'choice',
          skill: 'evaluate_evidence',
          prompt: 'Which new piece of information weakens this argument the most?',
          stimulus:
            'Our tomato plants by the south wall have given a good crop in each of the last five summers. So they will give a good crop this summer.',
          options: [
            {
              id: 'deduction-and-induction-defeat-a',
              text: 'Five summers is not every summer there has ever been.',
              correct: false,
              why: 'True of almost every induction. It shows the conclusion is not certain, which was never claimed.',
            },
            {
              id: 'deduction-and-induction-defeat-b',
              text: 'A new building now shades the south wall for most of the day.',
              correct: true,
              why: 'The past summers were good evidence while conditions stayed similar. This changes a condition that matters to the crop.',
            },
            {
              id: 'deduction-and-induction-defeat-c',
              text: 'A neighbour two streets away had a very poor tomato crop in the summer before last.',
              correct: false,
              why: 'It is about tomatoes and failure, but your wall still produced well that summer.',
            },
            {
              id: 'deduction-and-induction-defeat-d',
              text: 'The wall was repainted a slightly different shade.',
              correct: false,
              why: 'Something did change, but there is no clear reason to think a slight shade affects the crop.',
            },
          ],
          takeaway:
            'Inductive support depends on the new case resembling the old ones in the ways that count.',
        },
        {
          id: 'deduction-and-induction-write',
          type: 'write',
          skill: 'rewrite',
          prompt:
            'This argument overstates its support. Rewrite the conclusion so that the premises earn it, and name one thing that would make it stronger.',
          stimulus:
            "Three of my friends tried the new revision app and their marks went up. So the app definitely raises everyone's marks.",
          takeaway:
            'A weaker conclusion that the evidence supports is worth more than a bold one it does not.',
          checklist: [
            'The conclusion no longer says "definitely" or "everyone"',
            'The new wording matches evidence from three people',
            'You name further evidence, such as more users or a comparison with similar students who did not use it',
          ],
          modelAnswer:
            'Three friends improved after using the app, so it may be worth trying. It would be stronger if many more students had used it and had improved more than similar students who revised without it.',
          modelNote:
            'A comparison group matters because marks often rise as exams get closer, app or no app.',
        },
      ],
      takeaway:
        'Deduction aims at certainty given the premises; induction aims at probability. Judge each by its own standard.',
      prerequisites: ['claims-premises-conclusions'],
      practiseIn: {
        format: 'devils_advocate',
        why: 'Defend a prediction and see which new facts your opponent uses to weaken it.',
      },
      relatedThinkerIds: ['sherlock', 'darwin'],
      criteria: ['reasoning', 'calibration'],
      reading: [
        {
          title: 'Inductive Logic',
          url: 'https://plato.stanford.edu/entries/logic-inductive/',
          note: 'Stanford Encyclopedia of Philosophy. The later sections are technical.',
        },
        { title: 'Deductive reasoning', url: 'https://en.wikipedia.org/wiki/Deductive_reasoning' },
        { title: 'Inductive reasoning', url: 'https://en.wikipedia.org/wiki/Inductive_reasoning' },
      ],
    },
    {
      id: 'validity-and-soundness',
      title: 'Validity and soundness',
      description: 'Separate the shape of an argument from the truth of what goes into it.',
      difficulty: 'intermediate',
      minutes: 9,
      objectives: [
        'Define validity and soundness',
        'Show that an argument is invalid by building a counterexample',
      ],
      explanation: [
        'An argument is **valid** when it is impossible for all its premises to be true and its conclusion false. Validity is about the link between them, not about whether anything is actually true.',
        'So a valid argument can have false premises. "All fish can fly. A trout is a fish. So a trout can fly." The shape is fine. The first premise is not.',
        'An argument is **sound** when it is valid and all its premises are true. A sound argument must have a true conclusion.',
        'An invalid argument can still have a true conclusion, by luck or for other reasons. Invalid means only that these premises do not guarantee it. To show this, describe a possible situation where every premise is true and the conclusion false. That situation is a **counterexample**.',
        'Validity is the standard for deductive arguments. A good inductive argument is invalid by design, so calling it invalid is no complaint against it.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'Valid but unsound',
          text: 'Every instrument with strings is played with a bow. A harp has strings. So a harp is played with a bow.',
          analysis:
            'Grant both premises and the conclusion follows. The first premise is false, so the argument is valid and unsound.',
        },
        {
          kind: 'counterexample',
          title: 'True all round, still invalid',
          text: 'All squares have four sides. This window has four sides. So this window is a square.',
          analysis:
            'Each sentence may well be true, but the premises do not settle it. A tall, narrow window has four sides and is not a square.',
        },
      ],
      exercises: [
        {
          id: 'validity-and-soundness-classify',
          type: 'choice',
          skill: 'classify',
          prompt: 'How should this argument be classed?',
          stimulus: 'All planets are made of cheese. Mars is a planet. So Mars is made of cheese.',
          options: [
            {
              id: 'validity-and-soundness-classify-a',
              text: 'Invalid, because the conclusion is false',
              correct: false,
              why: 'A false conclusion shows that something is wrong, but here the fault is a premise. The link itself holds.',
            },
            {
              id: 'validity-and-soundness-classify-b',
              text: 'Sound, because the logic holds',
              correct: false,
              why: 'Holding logic gives validity only. Soundness also needs true premises.',
            },
            {
              id: 'validity-and-soundness-classify-c',
              text: 'Invalid and unsound',
              correct: false,
              why: 'It is unsound, but not invalid: if both premises were true, Mars would have to be cheese.',
            },
            {
              id: 'validity-and-soundness-classify-d',
              text: 'Valid but unsound',
              correct: true,
              why: 'The premises would force the conclusion, and one of them is false.',
            },
          ],
          takeaway: 'Check the link and the premises as two separate questions.',
        },
        {
          id: 'validity-and-soundness-counterexample',
          type: 'choice',
          skill: 'find_flaw',
          prompt: 'Which situation shows that this argument is invalid?',
          stimulus:
            'If the server has crashed, the site is down. The site is down. So the server has crashed.',
          options: [
            {
              id: 'validity-and-soundness-counterexample-a',
              text: 'The server is running, but a severed cable has taken the site offline.',
              correct: true,
              why: 'Both premises can be true here while the conclusion is false. That is exactly what a counterexample must do.',
            },
            {
              id: 'validity-and-soundness-counterexample-b',
              text: 'The server has crashed, but visitors can still use the site because a backup has taken over.',
              correct: false,
              why: 'This makes both premises false. A counterexample has to keep the premises true.',
            },
            {
              id: 'validity-and-soundness-counterexample-c',
              text: 'The server has crashed and the site is down.',
              correct: false,
              why: 'Premises and conclusion are all true. It fits the argument and tests nothing.',
            },
            {
              id: 'validity-and-soundness-counterexample-d',
              text: 'The site is up and the server is running normally.',
              correct: false,
              why: 'It avoids a crash, but it also makes the second premise false.',
            },
          ],
          takeaway:
            'This pattern, "if P then Q; Q; so P", is called affirming the consequent. Another route to Q breaks it.',
        },
        {
          id: 'validity-and-soundness-write',
          type: 'write',
          skill: 'rebut',
          prompt:
            'This argument is valid. Reply to it without claiming the logic is broken: say which premise you doubt and why.',
          stimulus:
            'Any food that contains sugar is bad for health. Apples contain sugar. So apples are bad for health.',
          takeaway: 'To resist a valid argument, reject a premise and say why.',
          checklist: [
            'You accept that the conclusion follows from the premises',
            'You pick out one premise to challenge, most naturally the first',
            'You give a reason or an example against that premise',
          ],
          modelAnswer:
            'The conclusion does follow, but I do not accept the first premise. The amount of sugar and what comes with it matter: a food can contain sugar and still be a healthy part of a diet, as whole fruit with its fibre usually is.',
          modelNote:
            'When an argument is valid, rejecting the conclusion commits you to rejecting at least one premise. Saying which one moves the discussion forward.',
        },
      ],
      takeaway:
        'Valid means the premises would guarantee the conclusion. Sound means they would, and they are true.',
      prerequisites: ['deduction-and-induction'],
      practiseIn: {
        format: 'oxford',
        why: 'In the rebuttal round, decide whether to attack a premise or the step from premises to conclusion.',
      },
      relatedThinkerIds: ['kant', 'turing'],
      criteria: ['reasoning', 'engagement'],
      reading: [
        {
          title: 'Logical Consequence',
          url: 'https://plato.stanford.edu/entries/logical-consequence/',
          note: 'Stanford Encyclopedia of Philosophy. What it means for a conclusion to follow.',
        },
        { title: 'Soundness', url: 'https://en.wikipedia.org/wiki/Soundness' },
      ],
    },
    {
      id: 'necessary-and-sufficient',
      title: 'Necessary and sufficient conditions',
      description: 'What is required, what is enough, and why swapping them leads you astray.',
      difficulty: 'intermediate',
      minutes: 9,
      objectives: [
        'Tell a necessary condition from a sufficient one',
        'Read "if" and "only if" statements correctly',
      ],
      explanation: [
        'A **necessary condition** for something is one it cannot happen or hold without. Being at least 18 might be necessary to join an adult choir, and still not enough.',
        'A **sufficient condition** is one whose presence is enough to guarantee the thing. Scoring full marks is sufficient for passing a test, though you can pass without it.',
        'The two are mirror images. "If it is a violin, it has strings" says that being a violin is sufficient for having strings, and having strings is necessary for being a violin.',
        '"P if Q" says Q is enough for P. "P only if Q" says Q is required for P. "You can board only if you have a ticket" does not promise that a ticket will get you on. When a condition is both necessary and sufficient, people write "if and only if".',
        'In everyday speech "necessary" and "sufficient" are usually meant within a setting. A spark may be enough to light a stove only when there is gas and air.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'Necessary, not sufficient',
          text: 'A seed needs water to germinate.',
          analysis:
            'No water, no germination. Water alone will not do it if the seed is dead or far too cold.',
        },
        {
          kind: 'counterexample',
          title: 'The swap',
          text: 'The rule says anyone who is late gets a warning. Sam got a warning, so Sam was late.',
          analysis:
            'Lateness is sufficient for a warning, and the argument treats it as necessary. Sam may have been warned for something else.',
        },
      ],
      exercises: [
        {
          id: 'necessary-and-sufficient-match',
          type: 'match',
          prompt: 'Match each pair of conditions to how they are related.',
          pairs: [
            {
              id: 'necessary-and-sufficient-match-necessary',
              left: 'Having oxygen, for a candle to burn',
              right: 'Necessary but not sufficient',
              why: 'An ordinary candle cannot burn without oxygen, yet a room full of air does not light it.',
            },
            {
              id: 'necessary-and-sufficient-match-sufficient',
              left: 'Being a square, for being a rectangle',
              right: 'Sufficient but not necessary',
              why: 'Every square is a rectangle, and many rectangles are not squares.',
            },
            {
              id: 'necessary-and-sufficient-match-both',
              left: 'Being a whole number divisible by two, for being even',
              right: 'Both necessary and sufficient',
              why: 'This is what even means for whole numbers, so each guarantees the other.',
            },
            {
              id: 'necessary-and-sufficient-match-neither',
              left: 'Being tall, for being a good goalkeeper',
              right: 'Neither necessary nor sufficient',
              why: 'Height can help, but some good keepers are short and some tall ones are poor.',
            },
          ],
          takeaway:
            'Test two questions separately. Can you have the thing without the condition? Can you have the condition without the thing?',
        },
        {
          id: 'necessary-and-sufficient-onlyif',
          type: 'choice',
          skill: 'multiple_choice',
          prompt: 'What follows from the rule and the fact together?',
          stimulus:
            'Rule: You may use the laser cutter only if you have passed the safety course. Fact: Priya has passed the safety course.',
          options: [
            {
              id: 'necessary-and-sufficient-onlyif-a',
              text: 'Priya may use the laser cutter.',
              correct: false,
              why: 'This reads "only if" as "if". The course is required, but there may be other requirements.',
            },
            {
              id: 'necessary-and-sufficient-onlyif-b',
              text: 'Nothing yet about whether Priya may use it.',
              correct: true,
              why: 'Passing removes one barrier. The rule does not say that it is enough.',
            },
            {
              id: 'necessary-and-sufficient-onlyif-c',
              text: 'Priya must now use the laser cutter.',
              correct: false,
              why: 'The rule is about permission and its requirement. It obliges nobody to use anything.',
            },
            {
              id: 'necessary-and-sufficient-onlyif-d',
              text: 'Everyone who may use it is like Priya in every way.',
              correct: false,
              why: 'The rule does tell us something shared by all permitted users, but only that they passed the course.',
            },
          ],
          takeaway: '"Only if" introduces a requirement, not a guarantee.',
        },
        {
          id: 'necessary-and-sufficient-flaw',
          type: 'choice',
          skill: 'find_flaw',
          prompt: 'What has gone wrong in this reasoning?',
          stimulus:
            'Every great baker practises a lot. Kofi practises baking a lot. So Kofi is a great baker.',
          options: [
            {
              id: 'necessary-and-sufficient-flaw-a',
              text: 'It assumes practice has no effect on skill.',
              correct: false,
              why: 'The argument leans the opposite way, treating practice as very powerful.',
            },
            {
              id: 'necessary-and-sufficient-flaw-b',
              text: 'The first premise is about bakers in general, so it cannot be used on one person.',
              correct: false,
              why: 'General premises apply to individuals perfectly well. "All great bakers practise; Kofi is a great baker; so Kofi practises" is valid.',
            },
            {
              id: 'necessary-and-sufficient-flaw-c',
              text: 'It treats something required for greatness as enough for it.',
              correct: true,
              why: 'The first premise makes practice necessary. The conclusion needs it to be sufficient.',
            },
            {
              id: 'necessary-and-sufficient-flaw-d',
              text: 'It does not say how many hours Kofi practises.',
              correct: false,
              why: 'A fair question, but any number of hours would leave the same gap in the logic.',
            },
          ],
          takeaway:
            '"All great bakers practise" does not run backwards into "all who practise are great".',
        },
      ],
      takeaway:
        'Necessary: no result without it. Sufficient: it is enough by itself, in that setting.',
      prerequisites: ['validity-and-soundness'],
      practiseIn: {
        format: 'socratic',
        why: 'Offer a definition and let the questions test whether your conditions are required, enough, or neither.',
      },
      relatedThinkerIds: ['socrates', 'ada_lovelace'],
      criteria: ['reasoning', 'clarity'],
      reading: [
        {
          title: 'Necessary and Sufficient Conditions',
          url: 'https://plato.stanford.edu/entries/necessary-sufficient/',
          note: 'Stanford Encyclopedia of Philosophy. Includes complications for the simple account.',
        },
      ],
    },
    {
      id: 'contradiction-and-consistency',
      title: 'Contradiction and consistency',
      description: 'Check whether a set of beliefs could all be true at once.',
      difficulty: 'intermediate',
      minutes: 8,
      objectives: [
        'Distinguish contradictory from contrary statements',
        'Find and repair an inconsistent set of claims',
      ],
      explanation: [
        'A set of claims is **consistent** if all of them could be true at the same time, and **inconsistent** if they could not.',
        'Two statements are **contradictory** when exactly one of them must be true: they cannot both be true and cannot both be false. "Every seat is taken" contradicts "at least one seat is not taken".',
        'Two statements are **contrary** when they cannot both be true but could both be false. "The soup is boiling" and "the soup is frozen" are contraries, since it may simply be warm.',
        'Consistency is not truth. A made-up story can be perfectly consistent. But an inconsistent set must contain at least one falsehood, even when you cannot yet tell which.',
        'Apparent contradictions often vanish once you fix the time, the place or the meaning of a word. "The shop is open and not open" is fine if the front counter is open and the kitchen is not.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'Three claims, one problem',
          text: 'All club members paid the fee. Noor is a club member. Noor did not pay the fee.',
          analysis:
            'Any two of these can be true together. All three cannot. Inconsistency can hide across several sentences.',
        },
        {
          kind: 'counterexample',
          title: 'A change of time',
          text: 'In March I said the bridge was safe. Today I say it is not safe.',
          analysis:
            'No contradiction: the statements are about different times, and a flood may have come between them. Changing your mind on new evidence is not inconsistency.',
        },
      ],
      exercises: [
        {
          id: 'contradiction-and-consistency-contradict',
          type: 'choice',
          skill: 'multiple_choice',
          prompt: 'Which statement contradicts "All the exhibits are from before 1900"?',
          options: [
            {
              id: 'contradiction-and-consistency-contradict-a',
              text: 'None of the exhibits is from before 1900.',
              correct: false,
              why: 'It feels like the opposite, but both are false if some exhibits are older and some newer. With exhibits on show, these are contraries.',
            },
            {
              id: 'contradiction-and-consistency-contradict-b',
              text: 'Some of the exhibits are from before 1900.',
              correct: false,
              why: 'Both can be true together. "Some" does not mean "only some".',
            },
            {
              id: 'contradiction-and-consistency-contradict-c',
              text: 'All the exhibits are from after 1950.',
              correct: false,
              why: 'It clashes, but both are false if an exhibit dates from 1920.',
            },
            {
              id: 'contradiction-and-consistency-contradict-d',
              text: 'Some exhibit is not from before 1900.',
              correct: true,
              why: 'Exactly one of the two must be true, whatever is in the museum.',
            },
          ],
          takeaway:
            'To contradict "all", you need only "not all". You do not need to claim "none".',
        },
        {
          id: 'contradiction-and-consistency-set',
          type: 'choice',
          skill: 'find_flaw',
          prompt: 'Which set of claims is inconsistent?',
          options: [
            {
              id: 'contradiction-and-consistency-set-a',
              text: 'The moon is made of wood. All wood burns. The moon has never once burned.',
              correct: false,
              why: 'The first claim is false, but all three could be true in some possible world, for example one where nothing ever set the moon alight.',
            },
            {
              id: 'contradiction-and-consistency-set-b',
              text: 'Ren is older than Al. Al is older than Mo. Mo is older than Ren.',
              correct: true,
              why: 'The first two put Ren above Mo in age, which rules out the third.',
            },
            {
              id: 'contradiction-and-consistency-set-c',
              text: 'I love running. I did not run today. I will run tomorrow.',
              correct: false,
              why: 'Skipping a day can feel at odds with loving it, but nothing says lovers of running run daily.',
            },
            {
              id: 'contradiction-and-consistency-set-d',
              text: 'The test was hard. Everyone passed the test.',
              correct: false,
              why: 'It is surprising, but a hard test can be passed by everyone.',
            },
          ],
          takeaway:
            'Inconsistent means the claims cannot all be true together. False or surprising claims can still be consistent.',
        },
        {
          id: 'contradiction-and-consistency-write',
          type: 'write',
          skill: 'reflect',
          prompt:
            'A student holds all three claims below. Explain why they clash, then pick one to revise and say how.',
          stimulus:
            '(1) It is always wrong to break a promise. (2) I promised to meet a friend at noon. (3) It would be right to miss that meeting to help someone who has just been badly hurt.',
          takeaway:
            'Finding a clash tells you that something must change. Deciding what takes further reasons.',
          checklist: [
            'You show why the three cannot all be true',
            'You choose one claim to change',
            'Your revision removes the clash',
            'You say what your revision costs or leaves open',
          ],
          modelAnswer:
            'Claims 1 and 2 imply that missing the meeting would be wrong, while claim 3 says it would be right. I would revise claim 1 to: it is usually wrong to break a promise, but an urgent need can outweigh it. That leaves the harder question of how urgent is urgent enough.',
          modelNote:
            'Logic tells you that something has to give, not what. Someone could instead reject claim 3, and would then owe a reason why keeping the appointment matters more.',
        },
      ],
      takeaway:
        'An inconsistent set cannot all be true. Find the clash, check that the words mean the same throughout, then decide what to give up.',
      prerequisites: ['validity-and-soundness'],
      practiseIn: {
        format: 'socratic',
        why: 'Answer a chain of questions and watch for answers that cannot all be true.',
      },
      relatedThinkerIds: ['socrates', 'plato'],
      criteria: ['reasoning', 'calibration'],
      reading: [
        {
          title: 'Contradiction',
          url: 'https://plato.stanford.edu/entries/contradiction/',
          note: 'Stanford Encyclopedia of Philosophy. History and debates, including challenges to the usual view.',
        },
        { title: 'Consistency', url: 'https://en.wikipedia.org/wiki/Consistency' },
      ],
    },
  ],
};
