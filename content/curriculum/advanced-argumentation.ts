import type { Track } from '../../domain/curriculum.js';

export const track: Track = {
  id: 'advanced-argumentation',
  title: 'Advanced Argumentation',
  description:
    'Argue against the best version of a view, question it honestly and handle what stays unsettled.',
  lessons: [
    {
      id: 'steelmanning',
      title: 'Steelmanning',
      description:
        'State the opposing case so well that its holders would accept your version, then answer that.',
      difficulty: 'intermediate',
      minutes: 9,
      objectives: [
        'Tell a steelman from a straw man',
        "Keep an opponent's reasons and drop their weakest wording",
      ],
      explanation: [
        'To **steelman** a position is to state the strongest reasonable version of it before you respond. A straw man does the reverse, replacing it with a weaker or distorted version that is easier to knock down.',
        'A good steelman keeps the conclusion your opponent actually holds, gives their best reasons and uses terms they would accept. It may repair a clumsy step. It must not swap their view for one you like better.',
        'This follows the **principle of charity**: where words allow more than one reading, prefer the one that makes the most sense of what the speaker is doing. Charity is not agreement.',
        'A useful check is whether a thoughtful holder of the view would say, yes, that is what I mean. If you then defeat the steelman, you have answered something that matters.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'Homework',
          text: "Claim heard: 'Homework is pointless.' Steelman: 'Much homework takes evening hours without measurably improving learning, and those hours have other value, so it should be set only when it does something lessons cannot.'",
          analysis:
            'The restatement trades a sweeping slogan for a defensible claim with reasons, while keeping its direction.',
        },
        {
          kind: 'counterexample',
          title: 'A polite straw man',
          text: "'I see your point: you just want students to have more free time, which is understandable.'",
          analysis:
            'The tone is kind, but the argument about whether homework improves learning has vanished. Politeness is not accuracy.',
        },
      ],
      exercises: [
        {
          type: 'choice',
          id: 'steelmanning-best',
          skill: 'multiple_choice',
          prompt: 'Which is the best steelman?',
          stimulus: "A neighbour says: 'Closing our street to cars on Sundays is a silly idea.'",
          options: [
            {
              id: 'steelmanning-best-a',
              text: 'You think that the convenience of people who drive is more important than giving children a safe place to play for one day a week, and so you reject the whole idea.',
              correct: false,
              why: 'This assigns a motive and a value the neighbour did not state.',
            },
            {
              id: 'steelmanning-best-b',
              text: 'You dislike change and would object to any new scheme.',
              correct: false,
              why: 'This explains the neighbour away instead of stating their case.',
            },
            {
              id: 'steelmanning-best-c',
              text: 'You worry it would cut off people who cannot walk far and push traffic onto nearby streets, costs you think outweigh the gain.',
              correct: true,
              why: 'It gives substantial reasons a holder could endorse and states how they bear on the conclusion. You should still check that these are their worries.',
            },
            {
              id: 'steelmanning-best-d',
              text: 'You have some concerns, though you can see it would mostly be a good thing.',
              correct: false,
              why: 'This quietly changes the position into mild support, which the neighbour does not hold.',
            },
          ],
          takeaway: 'Strengthen the reasons, keep the conclusion.',
        },
        {
          type: 'write',
          id: 'steelmanning-phones',
          skill: 'steelman',
          prompt: 'Write the strongest version of this position.',
          stimulus: 'Schools should not let students use calculators until they are sixteen.',
          checklist: [
            'Keeps the same conclusion',
            'Gives at least one substantial reason',
            'Makes no insult or assumption about motives',
            'Someone who holds the view could accept it',
          ],
          modelAnswer:
            'Students build a sense of number by doing calculations themselves. That sense lets them notice wrong answers and follow later ideas in algebra. If calculators arrive early, many will skip the practice that builds it, so access should wait until the foundation is secure, with exceptions for those who need one to take part.',
          modelNote:
            'The exception for students who need a calculator removes an easy objection without weakening the core claim. You may still disagree about the age.',
          takeaway: 'If your version is easy to knock down, you have probably not finished.',
        },
        {
          type: 'choice',
          id: 'steelmanning-check',
          skill: 'best_rebuttal',
          prompt: 'Which reply engages the steelman?',
          stimulus:
            "Steelman: 'A four-day school week would give students a day to rest and pursue interests, and longer days could keep teaching time the same.'",
          options: [
            {
              id: 'steelmanning-check-a',
              text: 'A four-day week is obviously unworkable.',
              correct: false,
              why: 'This rejects the conclusion without touching any reason given.',
            },
            {
              id: 'steelmanning-check-b',
              text: 'Teachers would surely enjoy having a day off.',
              correct: false,
              why: 'This changes the subject to something the argument did not claim.',
            },
            {
              id: 'steelmanning-check-c',
              text: 'People who put forward ideas like this have usually not spent enough time in schools to know how tiring a school day already is for pupils.',
              correct: false,
              why: 'This attacks the proposer and leaves the reasoning standing.',
            },
            {
              id: 'steelmanning-check-d',
              text: 'Equal hours may not mean equal learning, since attention often drops late in a long day.',
              correct: true,
              why: 'It grants the arithmetic and challenges the step from equal time to no loss of teaching.',
            },
          ],
          takeaway: 'A rebuttal should land on a premise or an inference, not on the person.',
        },
      ],
      takeaway: 'Answer the best version of the other side, in words its holders would recognise.',
      prerequisites: ['claims-premises-conclusions'],
      practiseIn: {
        format: 'steelman',
        why: 'This format asks you to restate fairly before you may rebut.',
      },
      relatedThinkerIds: ['socrates'],
      criteria: ['fairness', 'engagement'],
      reading: [
        {
          title: 'Principle of charity',
          url: 'https://en.wikipedia.org/wiki/Principle_of_charity',
          note: 'The idea and its versions.',
        },
        {
          title: 'Straw man',
          url: 'https://en.wikipedia.org/wiki/Straw_man',
          note: 'What steelmanning guards against.',
        },
      ],
    },
    {
      id: 'socratic-questioning',
      title: 'Socratic questioning',
      description:
        'Use honest questions to clarify a claim, test it against cases and find what it commits you to.',
      difficulty: 'intermediate',
      minutes: 9,
      objectives: [
        'Ask questions that test a claim',
        'Tell an open question from a disguised assertion',
      ],
      explanation: [
        "**Socratic questioning** examines a view by asking its holder questions and following the answers. It takes its name from Socrates as portrayed in Plato's dialogues.",
        'In many of those dialogues the pattern is this: someone offers a definition or claim, agrees to some further statements, and then finds that together these conflict with the claim. This testing is often called **elenchus**.',
        'Useful questions ask what a word means, for an example, for a possible counterexample, for the reason, or for what follows. Each should be one the other person can answer honestly either way.',
        'Finding a conflict shows that something in the set must give. It does not show which. The holder might revise the claim or withdraw one of the things they agreed to. Ending in puzzlement can be progress.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'What is a brave act?',
          text: "'Bravery is not running away.' 'Is a firefighter who backs out of a collapsing room to save a colleague running away?' 'Yes, but that is brave.' 'Then can bravery sometimes include retreat?'",
          analysis:
            'The case was agreed by both and it conflicts with the definition. The speaker can now improve it.',
        },
        {
          kind: 'counterexample',
          title: 'A question that is a speech',
          text: "'Do you not agree that only a thoughtless person could support such a timetable?'",
          analysis:
            'This is an accusation with a question mark. Any honest disagreement is ruled out before it is given.',
        },
      ],
      exercises: [
        {
          type: 'choice',
          id: 'socratic-questioning-next',
          skill: 'best_rebuttal',
          prompt: 'Which question best tests the claim?',
          stimulus: "'A fair way to share is always to give everyone the same amount.'",
          options: [
            {
              id: 'socratic-questioning-next-a',
              text: 'If one hiker has no water and another has two full bottles, is giving each one more cup fair?',
              correct: true,
              why: 'It offers a concrete case where equal amounts and fairness may part, and leaves the speaker free to answer either way.',
            },
            {
              id: 'socratic-questioning-next-b',
              text: 'Surely you can see that equal shares are often unfair?',
              correct: false,
              why: 'This states your view and invites only agreement.',
            },
            {
              id: 'socratic-questioning-next-c',
              text: 'Where did you first come across the idea that sharing fairly means giving everyone the very same amount, and did the person who told you give a reason?',
              correct: false,
              why: 'The origin of a belief does not test whether it is true.',
            },
            {
              id: 'socratic-questioning-next-d',
              text: 'Do you like it when things are shared out?',
              correct: false,
              why: 'The answer would not bear on whether equal amounts are always fair.',
            },
          ],
          takeaway: 'A good test question picks a case where the claim might fail.',
        },
        {
          type: 'match',
          id: 'socratic-questioning-kinds',
          prompt: 'Match each question to what it is doing.',
          pairs: [
            {
              id: 'socratic-questioning-kinds-p1',
              left: "What do you mean by 'successful'?",
              right: 'Clarifying a term',
              why: 'Until the word is fixed, the claim cannot be tested.',
            },
            {
              id: 'socratic-questioning-kinds-p2',
              left: 'Is there a case with all that where you would still not call it success?',
              right: 'Looking for a counterexample',
              why: 'It asks whether the conditions given are enough.',
            },
            {
              id: 'socratic-questioning-kinds-p3',
              left: 'What leads you to think so?',
              right: 'Asking for the reason',
              why: 'It requests support for the claim.',
            },
            {
              id: 'socratic-questioning-kinds-p4',
              left: 'If that is right, what should the club do about the reserve team?',
              right: 'Drawing out a consequence',
              why: 'It asks the speaker to see what else the claim commits them to.',
            },
          ],
          takeaway: 'Different questions open different parts of a view.',
        },
        {
          type: 'write',
          id: 'socratic-questioning-ask',
          skill: 'reflect',
          prompt: 'Write three questions, in order, to examine this claim.',
          stimulus: 'A good friend always takes your side.',
          checklist: [
            'One question clarifies a term',
            'One offers a case that might not fit',
            'Each can honestly be answered either way',
            'None hides your own verdict inside it',
          ],
          modelAnswer:
            "When you say 'takes your side', do you mean agrees with you, or looks out for you? Suppose you are about to send an angry message you will regret and your friend tells you not to. Are they taking your side? If a friend may disagree for your sake, how would you now put your claim?",
          modelNote: 'The last question hands the revision back to the person whose view it is.',
          takeaway: 'Question to find out, not to trap.',
        },
      ],
      takeaway:
        'Ask one clear question, listen to the answer and let the next question depend on it.',
      prerequisites: ['steelmanning'],
      practiseIn: {
        format: 'socratic',
        why: 'This format asks one focused question at a time and shows what your answers commit you to.',
      },
      relatedThinkerIds: ['socrates', 'plato'],
      criteria: ['engagement', 'clarity', 'reasoning'],
      reading: [
        {
          title: 'Socratic method',
          url: 'https://en.wikipedia.org/wiki/Socratic_method',
          note: 'The method and its later uses.',
        },
        {
          title: 'Socrates',
          url: 'https://plato.stanford.edu/entries/socrates/',
          note: 'What we know of Socrates and how Plato portrays him.',
        },
        {
          title: 'Euthyphro',
          author: 'Plato',
          url: 'https://www.gutenberg.org/ebooks/1642',
          note: 'A short dialogue that shows the questioning at work.',
        },
      ],
    },
    {
      id: 'reductio-ad-absurdum',
      title: 'Reductio ad absurdum',
      description:
        'Test a claim by following where it leads. If it leads to nonsense, something has to give.',
      difficulty: 'advanced',
      minutes: 10,
      objectives: [
        'Set out a reductio step by step',
        'Tell a sound reductio from a distortion or a slippery slope',
      ],
      explanation: [
        'A **reductio ad absurdum** argues against a claim by assuming it and showing that it leads to something absurd or contradictory. In logic and mathematics the strict form derives a contradiction, and is closely related to proof by contradiction.',
        'In everyday argument the result is often something plainly unacceptable, not a strict contradiction. The force then depends on the other person agreeing that it is unacceptable.',
        'Two things must hold. The absurd result must really follow from the claim, perhaps together with premises that are stated and accepted. And it must really be absurd, not merely surprising.',
        'When a reductio works, at least one assumption used must be rejected. It may not be the one you aimed at. A defender can also accept the consequence and argue it is not absurd.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'No largest whole number',
          text: 'Suppose there is a largest whole number, n. Then n + 1 is a whole number and is larger than n. So n is the largest and not the largest.',
          analysis: 'The contradiction follows strictly, so the supposition is false.',
        },
        {
          kind: 'counterexample',
          title: 'Stretching the claim',
          text: "'You say exercise is good, so you think people should run until they collapse.'",
          analysis:
            'The claim that exercise is good does not say that more is always better. The absurd result does not follow, so this distorts the view instead of testing it.',
        },
      ],
      exercises: [
        {
          type: 'choice',
          id: 'reductio-ad-absurdum-works',
          skill: 'multiple_choice',
          prompt: 'Which is a sound reductio of the rule as stated?',
          stimulus: 'Rule: nobody may ever make any noise in the library, for any reason.',
          options: [
            {
              id: 'reductio-ad-absurdum-works-a',
              text: 'Then the library might as well close, and soon the whole town will stop reading.',
              correct: false,
              why: 'This is a chain of unsupported predictions, not something the rule itself requires.',
            },
            {
              id: 'reductio-ad-absurdum-works-b',
              text: 'Then a person who sees smoke may not call out a warning, which surely no one accepts.',
              correct: true,
              why: "The rule says 'any reason', so the consequence follows directly, and it is plainly unacceptable. The rule needs an exception.",
            },
            {
              id: 'reductio-ad-absurdum-works-c',
              text: 'Then anyone who supports the rule must believe that noise is worse than every other harm there is, which is absurd.',
              correct: false,
              why: 'The rule says nothing about how noise compares with other harms.',
            },
            {
              id: 'reductio-ad-absurdum-works-d',
              text: 'Then some visitors would be annoyed by the rule.',
              correct: false,
              why: 'This may well follow, but annoyance is not absurd. Many reasonable rules annoy someone.',
            },
          ],
          takeaway:
            'The consequence must follow from the claim and be something that cannot be accepted.',
        },
        {
          type: 'choice',
          id: 'reductio-ad-absurdum-slope',
          skill: 'classify',
          prompt: 'How is this argument best described?',
          stimulus:
            "'If we let one club use the hall on Fridays, next every club will demand every night, and in the end there will be no school left.'",
          options: [
            {
              id: 'reductio-ad-absurdum-slope-a',
              text: 'A reductio, because it ends in something absurd.',
              correct: false,
              why: 'An absurd ending is not enough. Nothing shows that the first step commits anyone to it.',
            },
            {
              id: 'reductio-ad-absurdum-slope-b',
              text: 'A proof by contradiction.',
              correct: false,
              why: 'No contradiction is derived from any statement.',
            },
            {
              id: 'reductio-ad-absurdum-slope-c',
              text: 'A fair counterexample to the proposal, since it gives a case where letting one club use the hall turns out badly.',
              correct: false,
              why: 'A counterexample presents an actual or agreed case. This predicts events without support.',
            },
            {
              id: 'reductio-ad-absurdum-slope-d',
              text: 'A slippery slope that needs reasons for each predicted step.',
              correct: true,
              why: 'It claims one event will cause a chain of others. That is a causal prediction, which could be reasonable only if each link were supported.',
            },
          ],
          takeaway:
            'A reductio is about what a claim implies. A slippery slope is about what will happen next.',
        },
        {
          type: 'write',
          id: 'reductio-ad-absurdum-age',
          skill: 'rebut',
          prompt: 'Give a reductio of this claim, then say how a defender might repair it.',
          stimulus: "'Anything that is natural is good for you.'",
          checklist: [
            'Uses a case that clearly counts as natural',
            'Shows the claim commits its holder to the result',
            'Offers a fair repair and not a mockery',
          ],
          modelAnswer:
            'Some wild berries are natural and poisonous. If anything natural is good for you, eating them is good for you, which is plainly false. A defender might say that some natural foods have advantages over some processed ones. That is far weaker, and now each case needs its own evidence.',
          modelNote:
            "The repair escapes the reductio by giving up the word 'anything', which was doing the work.",
          takeaway:
            'A good reductio often shows that a claim was stated more broadly than anyone meant.',
        },
      ],
      takeaway: 'Check both links: does it follow, and is it really unacceptable?',
      prerequisites: ['validity-and-soundness', 'contradiction-and-consistency'],
      practiseIn: {
        format: 'free',
        why: 'Try testing a general claim by following it to a case its holder would reject.',
      },
      relatedThinkerIds: ['socrates'],
      criteria: ['reasoning', 'counterargument'],
      reading: [
        {
          title: 'Reductio ad absurdum',
          url: 'https://en.wikipedia.org/wiki/Reductio_ad_absurdum',
          note: 'Forms of the argument from logic, mathematics and philosophy.',
        },
      ],
    },
    {
      id: 'concession-and-qualification',
      title: 'Concession and qualification',
      description:
        'Grant what is true in the other case and say exactly how far your own claim goes.',
      difficulty: 'intermediate',
      minutes: 8,
      objectives: ['Concede a point without giving up the argument', 'Qualify a claim precisely'],
      explanation: [
        'To **concede** is to grant that something your opponent says is right. To **qualify** is to limit your own claim, saying when, where or how strongly it holds.',
        'A concession is worth making when the point is true. It shows what the disagreement really turns on, and lets you spend your effort there.',
        "A useful shape is: grant the point, say why it does not settle the question, and give your reason. 'Yes, and' or 'Yes, but' only helps if what follows is a real argument.",
        "Precise qualification differs from hedging everything. 'This usually works for small groups' can be checked. 'This might perhaps work in some sense' says almost nothing.",
      ],
      examples: [
        {
          kind: 'example',
          title: 'The cycle lane',
          text: "'You are right that the lane would remove some parking, and that matters for the chemist. It does not follow that trade will fall, because most of its customers live within walking distance.'",
          analysis:
            'The speaker grants a real cost and locates the dispute in what the cost leads to. The claim about customers now needs support.',
        },
        {
          kind: 'counterexample',
          title: 'The concession that gives nothing',
          text: "'Of course you may have your little concerns, but anyone sensible can see the lane is needed.'",
          analysis:
            'No specific point is granted and no reason is given why the concern does not settle things.',
        },
      ],
      exercises: [
        {
          type: 'choice',
          id: 'concession-and-qualification-reply',
          skill: 'best_rebuttal',
          prompt: 'Which reply concedes and still argues?',
          stimulus: "'School gardens cost money that could buy books.'",
          options: [
            {
              id: 'concession-and-qualification-reply-a',
              text: 'That is true, so I withdraw the proposal.',
              correct: false,
              why: 'A cost does not by itself show that the cost outweighs the benefit, so this gives up too much.',
            },
            {
              id: 'concession-and-qualification-reply-b',
              text: 'Books are not really what schools need.',
              correct: false,
              why: "This denies the other side's value instead of weighing it.",
            },
            {
              id: 'concession-and-qualification-reply-c',
              text: 'It does cost money. A small plot run with donated tools would cost far less than you suppose, and gives science lessons books cannot.',
              correct: true,
              why: 'It grants the true point, disputes its size and adds a reason on the other side. Both claims can be checked.',
            },
            {
              id: 'concession-and-qualification-reply-d',
              text: 'I completely understand why you feel that way, and I respect your view and your concern for the school, but on balance I still think that school gardens are a very good thing to have and well worth it.',
              correct: false,
              why: 'It is polite and grants nothing specific, and gives no new reason.',
            },
          ],
          takeaway: 'Concede the fact, then argue about what follows from it.',
        },
        {
          type: 'match',
          id: 'concession-and-qualification-qualify',
          prompt: 'Match each overstatement to the qualification that fixes its specific fault.',
          pairs: [
            {
              id: 'concession-and-qualification-qualify-p1',
              left: 'This recipe never fails.',
              right: 'In the eight times I have made it, it has not failed.',
              why: 'It limits the claim to what was observed.',
            },
            {
              id: 'concession-and-qualification-qualify-p2',
              left: 'Trees make streets cooler.',
              right:
                'On sunny summer afternoons, shaded pavement is usually cooler than unshaded pavement.',
              why: 'It states the conditions under which the effect holds.',
            },
            {
              id: 'concession-and-qualification-qualify-p3',
              left: 'Students prefer printed books.',
              right: 'Most of the students I asked in my year prefer printed books for revision.',
              why: 'It says who was asked and for what purpose.',
            },
          ],
          takeaway: 'A good qualifier tells the listener where the claim stops.',
        },
        {
          type: 'write',
          id: 'concession-and-qualification-hedge',
          skill: 'rewrite',
          prompt: 'Rewrite this so that it is qualified precisely and not vaguely.',
          stimulus:
            'It could possibly be argued that, in some ways, practising an instrument might perhaps help some people with certain things.',
          checklist: [
            'Names who and what',
            'Keeps one clear qualifier',
            'Makes a claim that evidence could bear on',
          ],
          modelAnswer:
            'Children who practise an instrument regularly are likely to get better at keeping a steady beat.',
          modelNote:
            "One qualifier, 'likely', is enough. Your version may claim something else, as long as a reader can tell what would count for or against it.",
          takeaway: 'Qualify once, and make it count.',
        },
      ],
      takeaway:
        'Give ground where the other side is right, and be exact about the ground you keep.',
      prerequisites: ['scope-and-qualification'],
      practiseIn: {
        format: 'oxford',
        why: 'Rebuttal rounds are the place to grant a point cleanly and move the argument to what it leaves open.',
      },
      relatedThinkerIds: ['benjamin_franklin'],
      criteria: ['fairness', 'calibration', 'counterargument'],
      reading: [
        {
          title: 'On Liberty',
          author: 'John Stuart Mill',
          url: 'https://www.gutenberg.org/ebooks/34901',
          note: 'Chapter 2 argues that opposing views often hold part of the truth.',
        },
        {
          title: 'Principle of charity',
          url: 'https://en.wikipedia.org/wiki/Principle_of_charity',
          note: 'Reading opponents fairly.',
        },
      ],
    },
    {
      id: 'dialectic-and-synthesis',
      title: 'Dialectic and synthesis',
      description:
        'Let two opposed positions correct each other, and tell a real synthesis from splitting the difference.',
      difficulty: 'advanced',
      minutes: 10,
      objectives: [
        'Describe dialectical reasoning',
        'Judge whether a proposed synthesis resolves the tension',
      ],
      explanation: [
        '**Dialectic**, broadly, is reasoning through the exchange between opposing positions. The word has had different meanings for Plato, Aristotle, Hegel and others.',
        'A **synthesis** is a position that keeps what is right in each side and drops what set them against each other, often by noticing a distinction both missed or changing the question.',
        "The pattern 'thesis, antithesis, synthesis' is often attached to Hegel. It is a textbook shorthand, and scholars warn against applying it to his work as a formula.",
        "A synthesis is not the midpoint. If one side says a bridge can hold a lorry and the other says it cannot, 'half a lorry' is no insight. Sometimes one side is simply right.",
      ],
      examples: [
        {
          kind: 'example',
          title: 'Rules and judgement in a kitchen',
          text: 'One cook says follow the recipe exactly. Another says cook by feel. A third proposes: measure exactly where small errors ruin the result, as with leavening, and adjust by taste where ingredients vary, as with seasoning.',
          analysis:
            'Each side was right about some decisions. The distinction between kinds of step removes the clash.',
        },
        {
          kind: 'counterexample',
          title: 'Splitting the difference',
          text: 'One planner wants the new pool 25 metres long for competitions. Another wants 15 metres to save money. The committee settles on 20.',
          analysis:
            'A 20-metre pool may satisfy neither purpose. Averaging the numbers did not answer either reason.',
        },
      ],
      exercises: [
        {
          type: 'choice',
          id: 'dialectic-and-synthesis-synth',
          skill: 'multiple_choice',
          prompt: 'Which proposal is a genuine synthesis?',
          stimulus:
            'Side one: a museum should leave objects untouched so they survive. Side two: visitors learn by handling things.',
          options: [
            {
              id: 'dialectic-and-synthesis-synth-a',
              text: 'Let visitors handle every object on alternate days.',
              correct: false,
              why: 'This still exposes fragile objects to damage, so the first concern is not met.',
            },
            {
              id: 'dialectic-and-synthesis-synth-b',
              text: 'Let half of the visitors handle the real objects under supervision and ask the other half to look at them through glass.',
              correct: false,
              why: 'A numerical middle that answers neither the worry about damage nor the point about learning for everyone.',
            },
            {
              id: 'dialectic-and-synthesis-synth-c',
              text: 'Keep fragile originals protected and make sturdy replicas that everyone can handle.',
              correct: true,
              why: 'It meets both aims by separating what had been treated as one thing: the object to preserve and the experience of handling.',
            },
            {
              id: 'dialectic-and-synthesis-synth-d',
              text: 'Decide that survival matters and handling does not.',
              correct: false,
              why: 'This may be defended, but it chooses a side instead of combining what each gets right.',
            },
          ],
          takeaway: 'Look for a distinction that lets both concerns be met.',
        },
        {
          type: 'match',
          id: 'dialectic-and-synthesis-move',
          prompt: 'Match each dispute to the distinction that helps most.',
          pairs: [
            {
              id: 'dialectic-and-synthesis-move-p1',
              left: "'The team played well.' 'No, it lost.'",
              right: 'Quality of play versus the result',
              why: 'Both can be true, since a team can play well and lose.',
            },
            {
              id: 'dialectic-and-synthesis-move-p2',
              left: "'The app saves time.' 'No, setting it up took all evening.'",
              right: 'Short-term cost versus long-term saving',
              why: 'The two are talking about different periods.',
            },
            {
              id: 'dialectic-and-synthesis-move-p3',
              left: "'The old song is better.' 'No, the cover is more skilful.'",
              right: 'Personal preference versus technical skill',
              why: 'Skill and liking can come apart.',
            },
          ],
          takeaway:
            'Some clashes dissolve when a word is split in two. Others remain, and that is worth knowing.',
        },
        {
          type: 'write',
          id: 'dialectic-and-synthesis-both',
          skill: 'reflect',
          prompt:
            'Write what each side gets right, then propose a synthesis or explain why there is none.',
          stimulus:
            'Side one: a town should plant fast-growing trees for shade now. Side two: it should plant slow-growing native oaks for the long term.',
          checklist: [
            'States a real strength of each side',
            'The proposal answers both reasons, or says why it cannot',
            'Names a remaining cost',
          ],
          modelAnswer:
            'Shade soon matters to people living with hot streets now, and long-lived native trees support wildlife and last for generations. Where there is room, plant both, with the fast trees placed to be thinned as the oaks grow. Narrow streets may fit only one, and there the town must still choose. The plan also costs more to maintain.',
          modelNote: 'Admitting where the synthesis does not reach is part of the answer.',
          takeaway: 'A synthesis should answer the reasons, not average the demands.',
        },
      ],
      takeaway: 'Ask what each side sees, and whether one position can honestly hold both.',
      prerequisites: ['steelmanning', 'concession-and-qualification'],
      practiseIn: {
        format: 'devils_advocate',
        why: 'Argue a side, then swap and look for what a fair account of both would keep.',
      },
      relatedThinkerIds: ['plato', 'confucius'],
      criteria: ['fairness', 'reasoning', 'engagement'],
      reading: [
        {
          title: "Hegel's Dialectics",
          url: 'https://plato.stanford.edu/entries/hegel-dialectics/',
          note: 'What Hegel did, and the limits of the three-step shorthand.',
        },
        {
          title: 'Dialectic',
          url: 'https://en.wikipedia.org/wiki/Dialectic',
          note: "The word's history across traditions.",
        },
      ],
    },
    {
      id: 'unresolved-disagreement',
      title: 'Uncertainty and unresolved disagreement',
      description:
        'Not every dispute ends in agreement. Find what it turns on and leave it in good order.',
      difficulty: 'advanced',
      minutes: 9,
      objectives: [
        'Locate the source of a disagreement',
        "Decide how much another person's view should change yours",
        'End a discussion with an accurate summary',
      ],
      explanation: [
        'People can disagree about facts, about what words mean, or about what matters. Each calls for different work: evidence for the first, definitions for the second, and an open weighing of values for the third. Many disputes mix all three.',
        'A **crux** is a point on which the disagreement turns: if one of you changed your mind about it, your overall view would change too. Finding it is progress even if you cannot yet settle it.',
        "When someone as informed and careful as you disagree, should you move? Philosophers differ. Some hold that you should lower your confidence. Others hold that you may stay put if your reasons really are good. The person's knowledge of the question matters on any view.",
        'Suspending judgement is a position too, and sometimes the right one. It is not the same as saying every view is equally good.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'Agreeing on the crux',
          text: 'Two gardeners differ on removing an old tree. Both value safety and the birds in it. They find they would agree if they knew whether the trunk is rotten inside.',
          analysis:
            'The dispute turns on a fact they can have checked. Until then they can say precisely what they are waiting for.',
        },
        {
          kind: 'counterexample',
          title: 'A false truce',
          text: "'Let us just say we are both right,' about whether the tree is rotten.",
          analysis:
            'The trunk cannot be both rotten and sound in the same sense. This ends the talk by hiding the disagreement.',
        },
      ],
      exercises: [
        {
          type: 'choice',
          id: 'unresolved-disagreement-crux',
          skill: 'identify_part',
          prompt: 'What is the crux between them?',
          stimulus:
            "Ravi: 'Ban phones at lunch, because they stop people talking to each other.' Sol: 'I also want people to talk. But the ones on phones are mostly people who would otherwise sit alone in silence.'",
          options: [
            {
              id: 'unresolved-disagreement-crux-a',
              text: 'Whether talking at lunch is a good thing.',
              correct: false,
              why: 'Both say they want it, so this is shared ground.',
            },
            {
              id: 'unresolved-disagreement-crux-b',
              text: 'Whether phones are what stops people talking.',
              correct: true,
              why: 'Ravi says phones cause the silence and Sol says the silence would be there anyway. Settling that would move at least one of them.',
            },
            {
              id: 'unresolved-disagreement-crux-c',
              text: 'Whether the lunch break is long enough for people both to eat and to talk.',
              correct: false,
              why: 'Neither mentions it, and the answer would not obviously change either view.',
            },
            {
              id: 'unresolved-disagreement-crux-d',
              text: 'Whether Sol has a phone.',
              correct: false,
              why: "Sol's own habits do not decide what phones do to conversation.",
            },
          ],
          takeaway:
            'Set aside what you share, and ask which single difference would change a mind.',
        },
        {
          type: 'choice',
          id: 'unresolved-disagreement-peer',
          skill: 'evaluate_evidence',
          prompt: 'What is the most reasonable next step?',
          stimulus:
            'You and a classmate, equally good at maths, worked the same problem carefully and got different answers.',
          options: [
            {
              id: 'unresolved-disagreement-peer-a',
              text: 'Keep your answer, since you followed your own working.',
              correct: false,
              why: 'Your classmate followed theirs too, so this reason applies equally to both.',
            },
            {
              id: 'unresolved-disagreement-peer-b',
              text: "Adopt your classmate's answer, since being open-minded means giving way when an equal disagrees with you.",
              correct: false,
              why: 'Nothing shows that theirs is the better one.',
            },
            {
              id: 'unresolved-disagreement-peer-c',
              text: 'Take the average of the two answers.',
              correct: false,
              why: 'A midpoint between two results is not a method for finding an error.',
            },
            {
              id: 'unresolved-disagreement-peer-d',
              text: 'Hold your answer more loosely and compare the working step by step.',
              correct: true,
              why: 'The disagreement is evidence that one of you slipped, and you do not yet know who. Checking can find out.',
            },
          ],
          takeaway: 'Disagreement from a capable person is a reason to look again.',
        },
        {
          type: 'write',
          id: 'unresolved-disagreement-summary',
          skill: 'reflect',
          prompt: 'Write a fair closing summary of a disagreement that is not settled.',
          stimulus:
            "Two friends disagree about whether their town should keep its outdoor market through winter. One stresses traders' income. The other stresses the cost of lighting and the few shoppers in January.",
          checklist: [
            'States both positions so each friend would accept them',
            'Names any shared ground',
            'Identifies what the difference turns on',
            'Says what could be checked and what is a matter of weighing',
          ],
          modelAnswer:
            "We both want the market to thrive and traders to earn a living. One of us thinks winter trading matters enough to traders' income to justify the cost, and the other doubts it. We could check what traders take in January and what lighting costs. Even with those figures, we may still differ on how much the town should spend to support them.",
          modelNote:
            'The summary separates the part that facts could settle from the part that is a choice about priorities.',
          takeaway: 'A good ending says exactly where you still differ and why.',
        },
      ],
      takeaway: 'Leave a disagreement clearer than you found it, even when you cannot close it.',
      prerequisites: ['falsifiability-and-uncertainty', 'concession-and-qualification'],
      practiseIn: {
        format: 'free',
        why: 'Ask for a neutral summary and compare it with your own account of where things stand.',
      },
      relatedThinkerIds: ['voltaire'],
      criteria: ['calibration', 'fairness', 'engagement'],
      reading: [
        {
          title: 'Disagreement',
          url: 'https://plato.stanford.edu/entries/disagreement/',
          note: 'The debate about what to do when equals disagree.',
        },
      ],
    },
  ],
};
