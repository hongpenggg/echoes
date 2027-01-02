import type { Track } from '../../domain/curriculum.js';

export const track: Track = {
  id: 'evidence-and-scientific-reasoning',
  title: 'Evidence and Scientific Reasoning',
  description: 'Judge causes, samples, probabilities, studies and charts with care.',
  lessons: [
    {
      id: 'correlation-and-causation',
      title: 'Correlation and causation',
      description:
        'Two things moving together is a clue, not a verdict. Learn the other explanations to rule out.',
      difficulty: 'introductory',
      minutes: 9,
      objectives: [
        'List the explanations for a correlation',
        'Say what further evidence would support a causal claim',
      ],
      explanation: [
        'Two variables are **correlated** when they tend to vary together. A positive correlation means higher values of one tend to come with higher values of the other. A negative one means higher with lower.',
        'One thing **causes** another, in the sense used here, when changing the first would change the second, or change how likely it is. A correlation alone does not show this.',
        'If A and B are correlated, A may cause B, B may cause A, a third thing may affect both, the pattern may be chance, or the way the data were gathered may have produced it. More than one of these can be true at once.',
        'Correlation is still evidence worth having. It is strengthened as a sign of cause when the cause comes first, when other explanations are ruled out, when there is a plausible mechanism and above all when deliberately changing one thing changes the other.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'Heaters and hot drinks',
          text: 'A shop finds that days with high sales of cocoa are also days with high use of heaters.',
          analysis:
            'Neither plausibly causes much of the other. Cold weather raises both. Giving out free cocoa would not switch on heaters.',
        },
        {
          kind: 'counterexample',
          title: 'A cause with a correlation',
          text: 'A gardener waters a random half of the seedling trays with a feed and the rest with water. The fed trays grow taller.',
          analysis:
            'Here the gardener chose which trays got the feed, by chance, so other differences between trays are unlikely to explain the gap. This is much better grounds for a causal claim, though a repeat would help.',
        },
      ],
      exercises: [
        {
          type: 'choice',
          id: 'correlation-and-causation-tutor',
          skill: 'causal',
          prompt: 'What is the best response to this argument?',
          stimulus:
            'Students at a school who attend the optional tutoring have lower marks than those who do not. So the tutoring is harming them.',
          options: [
            {
              id: 'correlation-and-causation-tutor-a',
              text: 'The result must be chance, because tutoring always helps.',
              correct: false,
              why: 'This assumes the conclusion in the other direction. Some programmes may not help, and chance is not shown either.',
            },
            {
              id: 'correlation-and-causation-tutor-b',
              text: 'Students who were already struggling may be the ones who choose to attend.',
              correct: true,
              why: 'Low marks could lead to tutoring and not the other way round. Comparing marks before and after, or similar students with and without it, would help tell these apart.',
            },
            {
              id: 'correlation-and-causation-tutor-c',
              text: 'Marks are not a perfect measure of learning, so the two groups may in fact have learned equally much.',
              correct: false,
              why: 'True, but it does not explain why the two groups differ in the measure used.',
            },
            {
              id: 'correlation-and-causation-tutor-d',
              text: 'The tutoring should be stopped until the reason is known.',
              correct: false,
              why: 'This is a proposal about action. It does not address whether the evidence shows harm.',
            },
          ],
          takeaway: 'Check whether the supposed effect could be producing the supposed cause.',
        },
        {
          type: 'match',
          id: 'correlation-and-causation-arrows',
          prompt: 'Match each correlation to the most plausible main explanation.',
          pairs: [
            {
              id: 'correlation-and-causation-arrows-p1',
              left: 'Towns with more bakeries also have more pharmacies.',
              right: 'A third factor affects both',
              why: 'Larger populations support more of both.',
            },
            {
              id: 'correlation-and-causation-arrows-p2',
              left: 'Streets with more collisions have more speed cameras.',
              right: 'The second thing leads to the first',
              why: 'Cameras are often placed where collisions have already happened.',
            },
            {
              id: 'correlation-and-causation-arrows-p3',
              left: "Across one month, the number of times a class said 'triangle' rose and fell with a river's depth.",
              right: 'A coincidence is the likeliest account',
              why: 'There is no plausible link, and searching many pairs of series will turn up some that match.',
            },
            {
              id: 'correlation-and-causation-arrows-p4',
              left: 'Days when a cyclist pedals harder are days with a higher speed.',
              right: 'The first thing causes the second',
              why: 'More power on the same bicycle increases speed, and the cyclist can vary it at will.',
            },
          ],
          takeaway: 'Ask what else, besides cause from A to B, could produce the pattern.',
        },
        {
          type: 'write',
          id: 'correlation-and-causation-claim',
          skill: 'rewrite',
          prompt:
            'Rewrite the conclusion so that it claims only what the observation supports, and name one test.',
          stimulus:
            'People who keep a study diary get better grades, so keeping a diary raises your grades.',
          checklist: [
            'States an association without asserting cause',
            'Names at least one other explanation',
            'Proposes a comparison or trial that could separate them',
          ],
          modelAnswer:
            'Keeping a study diary is associated with better grades. Organised students may be more likely both to keep one and to do well. We could ask for volunteers, then assign half of them by chance to keep a diary for a term, and compare their grades.',
          modelNote:
            'Assigning by chance matters because it stops organised students from sorting themselves into the diary group.',
          takeaway:
            "'Is associated with' and 'raises' are different claims and need different evidence.",
        },
      ],
      takeaway:
        'Before saying A causes B, ask about reverse cause, a common cause, chance and how the data were collected.',
      prerequisites: [],
      practiseIn: {
        format: 'free',
        why: 'Make a causal claim and see which other explanations you are asked to rule out.',
      },
      relatedThinkerIds: [],
      criteria: ['evidence', 'reasoning', 'calibration'],
      reading: [
        {
          title: 'Correlation does not imply causation',
          url: 'https://en.wikipedia.org/wiki/Correlation_does_not_imply_causation',
          note: 'The possible explanations, with examples.',
        },
        {
          title: 'Probabilistic Causation',
          url: 'https://plato.stanford.edu/entries/causation-probabilistic/',
          note: 'An advanced account of causes that change probabilities.',
        },
      ],
    },
    {
      id: 'samples',
      title: 'Sample size and representativeness',
      description:
        'Who was counted, and how many? Learn why a huge biased sample can mislead more than a small fair one.',
      difficulty: 'introductory',
      minutes: 9,
      objectives: ['Distinguish sample size from representativeness', 'Spot self-selection'],
      explanation: [
        'A **population** is the whole group you want to know about. A **sample** is the part you actually observe.',
        'A sample is **representative** when it resembles the population in the ways that matter for the question. **Sampling bias** occurs when some members are more likely to be included than others in a way that skews the result. Choosing at random from the whole population guards against this.',
        'Size is a separate matter. Small random samples vary a lot by luck, so they often give extreme results. Larger ones vary less. For a simple random sample, the typical random error shrinks with the square root of the size: four times as many people roughly halves it.',
        'Size does not repair bias. Asking a million people who chose to answer still tells you about people who choose to answer.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'The online poll',
          text: 'A club website asks visitors whether the club should spend more on the website. Of 2,000 replies, 85% say yes.',
          analysis:
            'The people most likely to see and answer are those who use the website. The large number of replies does not make them stand for all members.',
        },
        {
          kind: 'counterexample',
          title: 'A spoonful of soup',
          text: 'A cook stirs a large pot thoroughly and tastes one spoonful to judge the salt.',
          analysis:
            'A small sample is fine here because stirring makes any spoonful like the rest. Without stirring, even several spoonfuls from the top could mislead.',
        },
      ],
      exercises: [
        {
          type: 'choice',
          id: 'samples-best',
          skill: 'evaluate_evidence',
          prompt:
            'Which sample would tell you most about what all 1,200 students at a school think of the lunch menu?',
          options: [
            {
              id: 'samples-best-a',
              text: 'The 500 students who reply to a voluntary message.',
              correct: false,
              why: 'The largest option, but those with strong feelings, often complaints, are likelier to reply.',
            },
            {
              id: 'samples-best-b',
              text: '150 students stopped at the canteen door and interviewed in person over the course of one busy lunchtime.',
              correct: false,
              why: 'Students who dislike the menu enough to eat elsewhere are missed, which is exactly the view you need.',
            },
            {
              id: 'samples-best-c',
              text: '120 students drawn at random from the school roll, with nearly all of them followed up.',
              correct: true,
              why: 'Everyone has the same chance of selection and few drop out, so the sample is likely to resemble the school even though it is the smallest.',
            },
            {
              id: 'samples-best-d',
              text: 'All 200 members of the cooking club.',
              correct: false,
              why: "Their interest in food may make their views unlike other students'.",
            },
          ],
          takeaway: 'How people get into a sample usually matters more than how many there are.',
        },
        {
          type: 'choice',
          id: 'samples-small',
          skill: 'find_flaw',
          prompt: 'What is the main problem with this conclusion?',
          stimulus:
            'A district has many schools. The five with the highest average test scores are all very small. So small schools teach better.',
          options: [
            {
              id: 'samples-small-a',
              text: 'Small groups have more variable averages, so they would be expected to appear at the bottom as well as the top.',
              correct: true,
              why: "A few strong or weak pupils move a small school's average a lot. Check the lowest five and compare all small schools with all large ones.",
            },
            {
              id: 'samples-small-b',
              text: 'Test scores cannot measure anything at all about the quality of teaching, so no ranking of schools by score can tell us which kind of school teaches its pupils better.',
              correct: false,
              why: 'Scores are imperfect but not empty. This does not explain why small schools stand out.',
            },
            {
              id: 'samples-small-c',
              text: 'Five is an odd number, so the schools cannot be compared fairly.',
              correct: false,
              why: 'Nothing about an odd count affects the comparison.',
            },
            {
              id: 'samples-small-d',
              text: 'Large schools have more pupils, so their total marks are higher.',
              correct: false,
              why: 'The comparison uses averages, which already allow for the number of pupils.',
            },
          ],
          takeaway: 'Extreme results, good and bad, turn up most often in small samples.',
        },
        {
          type: 'write',
          id: 'samples-plan',
          skill: 'reflect',
          prompt:
            'Describe how you would sample to estimate how students travel to school, and one way your plan could still go wrong.',
          checklist: [
            'Defines the population',
            'Gives each student a known chance of selection',
            'Deals with people who do not answer',
            'Names a remaining source of error',
          ],
          modelAnswer:
            'The population is everyone enrolled. I would number the roll, draw 100 students by random number and ask each in person, returning for anyone absent. It could still mislead if I asked only in a dry week, since more people might walk or cycle then than in winter.',
          modelNote: 'A random draw handles who is asked, but not when or how the question is put.',
          takeaway: 'A good sample is designed before the answers arrive.',
        },
      ],
      takeaway: 'Ask how the sample was chosen before you ask how big it was.',
      prerequisites: [],
      practiseIn: {
        format: 'oxford',
        why: "In a formal debate, testing who was sampled is a precise way to answer an opponent's figures.",
      },
      relatedThinkerIds: [],
      criteria: ['evidence', 'calibration'],
      reading: [
        {
          title: 'Sampling bias',
          url: 'https://en.wikipedia.org/wiki/Sampling_bias',
          note: 'Kinds of bias, including self-selection.',
        },
        {
          title: 'Margin of error',
          url: 'https://en.wikipedia.org/wiki/Margin_of_error',
          note: 'How random error depends on sample size.',
        },
      ],
    },
    {
      id: 'base-rates',
      title: 'Base rates and conditional probability',
      description: 'Why a positive result from a good test can still most likely be a false alarm.',
      difficulty: 'intermediate',
      minutes: 12,
      objectives: [
        'Read a conditional probability in the right direction',
        'Work out a result using counts of people or things',
        'Use the base rate when judging a single case',
      ],
      explanation: [
        'A **conditional probability** is the chance of something given that something else is the case. The chance that a footballer is tall is not the chance that a tall person is a footballer. Swapping the two is a common and serious error.',
        'A **base rate** is how common something is in the relevant group before you learn anything special about this case. Neglecting it leads people to judge from the new clue alone.',
        'Counting helps. Imagine 1,000 people, of whom 1% have a condition, so 10 do. A test detects 90% of those who have it: 9 people. It also wrongly flags 10% of the 990 who do not: 99 people.',
        "So 108 people test positive and only 9 of them have the condition, about 1 in 12. The test is informative, since the chance rose from 1 in 100. It is still far from settled. Bayes' theorem is the general rule behind this counting.",
      ],
      examples: [
        {
          kind: 'example',
          title: 'Blight on the allotment',
          text: 'Of 200 plants, 4 have blight. A leaf check catches all 4 but also flags 16 healthy plants.',
          analysis:
            'Twenty plants are flagged and 4 are diseased, so a flagged plant has a 1 in 5 chance of blight, even though the check missed nothing.',
        },
        {
          kind: 'counterexample',
          title: 'When the base rate is high',
          text: 'The same leaf check is used on a bed where half of 200 plants have blight.',
          analysis:
            'It catches all 100 and flags about 17% of the 100 healthy ones, roughly 17. Now about 85% of flagged plants are diseased. The same check means something different in a different group.',
        },
      ],
      exercises: [
        {
          type: 'choice',
          id: 'base-rates-spam',
          skill: 'multiple_choice',
          prompt: 'About what share of flagged messages are scams?',
          stimulus:
            'Of 10,000 messages, 200 are scams. A filter flags 95% of scams and 5% of genuine messages.',
          options: [
            {
              id: 'base-rates-spam-a',
              text: "95%, the same as the filter's detection rate",
              correct: false,
              why: 'This is the share of scams that get flagged. The question asks the reverse: the share of flagged messages that are scams.',
            },
            {
              id: 'base-rates-spam-b',
              text: '90%',
              correct: false,
              why: 'Subtracting the 5% false alarm rate from 95% ignores that genuine messages vastly outnumber scams.',
            },
            {
              id: 'base-rates-spam-c',
              text: '2%',
              correct: false,
              why: 'This is the base rate before filtering. A flag should raise it.',
            },
            {
              id: 'base-rates-spam-d',
              text: 'About 28%',
              correct: true,
              why: 'It flags 190 scams and 5% of 9,800 genuine messages, which is 490. Then 190 out of 680 is about 28%.',
            },
          ],
          takeaway:
            'Turn percentages into counts, then ask how many of the flagged items are the real thing.',
        },
        {
          type: 'choice',
          id: 'base-rates-inverse',
          skill: 'find_flaw',
          prompt: 'What has gone wrong here?',
          stimulus:
            'Almost all professional violinists practised daily as children. Zoe practised daily as a child. So Zoe will almost certainly be a professional violinist.',
          options: [
            {
              id: 'base-rates-inverse-a',
              text: 'It assumes daily practice helps, when there is no good reason to think that practising every day as a child makes anyone play better.',
              correct: false,
              why: 'The argument goes wrong even if practice helps a great deal.',
            },
            {
              id: 'base-rates-inverse-b',
              text: "It treats 'most professionals practised daily' as if it meant 'most daily practisers become professionals'.",
              correct: true,
              why: 'The two probabilities run in opposite directions. Professionals are rare, and far more children practise daily than ever become one.',
            },
            {
              id: 'base-rates-inverse-c',
              text: "One person's case can never be judged from general figures.",
              correct: false,
              why: 'Group figures can reasonably inform a single case. The problem is that the wrong figure was used.',
            },
            {
              id: 'base-rates-inverse-d',
              text: "'Almost all' should have been 'all'.",
              correct: false,
              why: 'Making the premise stronger would still not show that daily practisers usually turn professional.',
            },
          ],
          takeaway:
            'The chance of the clue given the outcome is not the chance of the outcome given the clue.',
        },
        {
          type: 'write',
          id: 'base-rates-explain',
          skill: 'reflect',
          prompt:
            'A friend has a positive screening result and says the test is 90% accurate, so they are 90% likely to be ill. Explain what else you need to know.',
          checklist: [
            'Asks how common the condition is among people like your friend',
            'Asks how often healthy people test positive',
            'Separates the two directions of conditional probability',
            'Is kind and does not tell the friend the result can be ignored',
          ],
          modelAnswer:
            'I can see why it sounds that way. The 90% might mean the test picks up 90% of people who are ill, which is not the same as 90% of positives being ill. We need to know how common the condition is for someone like you and how often the test flags healthy people. If it is rare, most positives can be false alarms. That is a reason to get the follow-up check, not to skip it.',
          modelNote:
            'Symptoms or family history would change the relevant base rate, which is why a clinician asks about them.',
          takeaway: 'A new clue updates the starting chance. It does not replace it.',
        },
      ],
      takeaway: 'Start from how common the thing is, then let the evidence move you.',
      prerequisites: ['samples'],
      practiseIn: {
        format: 'free',
        why: 'Put a figure to a claim and practise saying which direction the probability runs.',
      },
      relatedThinkerIds: [],
      criteria: ['evidence', 'reasoning', 'calibration'],
      reading: [
        {
          title: "Bayes' Theorem",
          url: 'https://plato.stanford.edu/entries/bayes-theorem/',
          note: 'The formal rule for updating on evidence.',
        },
        {
          title: 'Base rate fallacy',
          url: 'https://en.wikipedia.org/wiki/Base_rate_fallacy',
          note: 'Worked examples of neglected base rates.',
        },
      ],
    },
    {
      id: 'confounders',
      title: 'Confounding variables',
      description:
        'A hidden third factor can create, hide or even reverse a pattern. Learn to look for it.',
      difficulty: 'advanced',
      minutes: 11,
      objectives: [
        'Identify a confounder',
        'See how grouped data can reverse a comparison',
        'Explain what random assignment does',
      ],
      explanation: [
        'A **confounder** is a factor that influences both the supposed cause and the outcome, so their effects are mixed together. It must be linked to both. Something that affects only the outcome, and is spread equally across the groups, does not create a false difference.',
        'Researchers can compare like with like, adjust statistically or assign treatments at random. Random assignment tends to balance confounders across groups, including ones nobody has thought of. It does not guarantee balance in any one study, especially a small one.',
        'Adjustment only works for factors that were measured, and adjusting for the wrong thing can mislead. If a factor is a step between cause and effect, removing its influence removes part of the effect you are trying to find.',
        "Sometimes a comparison holds in every subgroup but reverses when the groups are combined. This is called **Simpson's paradox**.",
      ],
      examples: [
        {
          kind: 'example',
          title: 'Two clinics',
          text: 'Invented figures. Clinic A: 95 of 100 mild cases recover, and 270 of 900 severe cases. Clinic B: 810 of 900 mild cases recover, and 20 of 100 severe cases.',
          analysis:
            'A does better on mild cases (95% against 90%) and on severe ones (30% against 20%). Overall B looks far better (83% against 36.5%) because A treats mostly severe cases. Severity is the confounder.',
        },
        {
          kind: 'counterexample',
          title: 'Not a confounder',
          text: 'In a random trial of a running plan, some runners in both groups happen to have new shoes, in equal numbers.',
          analysis:
            'The shoes may affect speed, but they are not linked to which plan a runner got, so they do not explain a difference between the groups.',
        },
      ],
      exercises: [
        {
          type: 'choice',
          id: 'confounders-confound',
          skill: 'causal',
          prompt: 'Which is the likeliest confounder?',
          stimulus:
            'Children who eat breakfast at school have better attendance than those who do not. Breakfast club starts at 7.45 and is optional.',
          options: [
            {
              id: 'confounders-confound-a',
              text: 'The colour of the canteen walls.',
              correct: false,
              why: 'It is the same for the building as a whole and has no clear link to who joins.',
            },
            {
              id: 'confounders-confound-b',
              text: "How settled and organised a child's mornings are at home.",
              correct: true,
              why: 'This could make a child both able to arrive early for breakfast and more likely to attend regularly.',
            },
            {
              id: 'confounders-confound-c',
              text: 'Being less hungry during lessons.',
              correct: false,
              why: 'If breakfast reduces hunger and that helps attendance, this is a step from cause to effect, not an outside factor.',
            },
            {
              id: 'confounders-confound-d',
              text: 'The number of days in the school term, which limits how many absences any child can have.',
              correct: false,
              why: 'It is the same for both groups.',
            },
          ],
          takeaway:
            'A confounder connects to who gets the treatment and, separately, to the outcome.',
        },
        {
          type: 'choice',
          id: 'confounders-clinic',
          skill: 'evaluate_evidence',
          prompt:
            'You have a severe case and may choose either clinic. Using only these figures, which is the better guide?',
          stimulus:
            'Clinic A recovers 30% of severe cases and 36.5% of all cases. Clinic B recovers 20% of severe cases and 83% of all cases.',
          options: [
            {
              id: 'confounders-clinic-a',
              text: 'B, because its overall rate is more than twice as high.',
              correct: false,
              why: 'The overall rate mostly reflects that B sees many more mild cases.',
            },
            {
              id: 'confounders-clinic-b',
              text: 'Neither figure matters, because the clinics treat different patients.',
              correct: false,
              why: 'Differences in patients are a reason to compare similar cases, which the severe figures do.',
            },
            {
              id: 'confounders-clinic-c',
              text: 'A, because among cases like yours its rate is higher.',
              correct: true,
              why: "It compares like with like on severity. Other differences between the clinics' patients could still matter.",
            },
            {
              id: 'confounders-clinic-d',
              text: 'B, because larger totals of recoveries are more reliable.',
              correct: false,
              why: "B's total comes largely from mild cases, which says little about severe ones.",
            },
          ],
          takeaway: 'When the mix of cases differs, compare within the groups that matter.',
        },
        {
          type: 'write',
          id: 'confounders-trial',
          skill: 'reflect',
          prompt:
            'Design a fair test of whether listening to a language podcast improves quiz scores. Say how you handle confounding.',
          checklist: [
            'Has a comparison group',
            'Assigns people by chance and not by choice',
            'Treats the groups alike apart from the podcast',
            'Names one limit of the design',
          ],
          modelAnswer:
            'I would recruit 60 volunteers, test them, then use random numbers to put 30 on the podcast and 30 on an audiobook in their own language for the same time each week. After a month both groups sit the same new quiz. Chance assignment means keen learners should end up in both groups. A limit is that volunteers may not be like other students.',
          modelNote:
            'Giving the comparison group something to listen to separates the effect of the podcast from the effect of setting aside listening time.',
          takeaway:
            'The safest way to break a link between a confounder and a treatment is to let chance choose.',
        },
      ],
      takeaway: 'Ask what differs between the groups besides the thing you care about.',
      prerequisites: ['correlation-and-causation', 'samples'],
      practiseIn: {
        format: 'devils_advocate',
        why: 'Your opponent can press on alternative explanations for any pattern you rely on.',
      },
      relatedThinkerIds: [],
      criteria: ['evidence', 'reasoning', 'counterargument'],
      reading: [
        {
          title: 'Confounding',
          url: 'https://en.wikipedia.org/wiki/Confounding',
          note: 'Definition and methods of control.',
        },
        {
          title: "Simpson's paradox",
          url: 'https://en.wikipedia.org/wiki/Simpson%27s_paradox',
          note: 'Why combined and separate figures can disagree.',
        },
      ],
    },
    {
      id: 'study-design-and-sources',
      title: 'Study design and source quality',
      description:
        'Not all evidence can answer all questions. Match the design to the claim and check where it comes from.',
      difficulty: 'intermediate',
      minutes: 10,
      objectives: [
        'Compare experiments with observational studies',
        'Trace a claim to its source and ask who is in a position to know',
      ],
      explanation: [
        'In an **experiment**, researchers decide who receives what. In a **randomised controlled trial** they decide by chance and compare with a control group. In an **observational study** they record what happens without assigning it.',
        'Well-run trials are usually the strongest single test of whether an intervention works. But some questions cannot ethically or practically be tried that way, and careful observational work can still give strong evidence. A badly run trial can be worse than a good observational study.',
        'A **primary source** is first-hand: the original data, a diary, the study itself. A **secondary source** reports or interprets it. Primary does not mean correct. A witness can be mistaken, and a good review can be more reliable than one study.',
        'Ask who made the claim, how they could know, what they stand to gain, and whether others working independently find the same. An interest is a reason to check harder, not proof of error.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'Following the trail',
          text: 'A poster says a study found that plants in classrooms double concentration. The study turns out to have timed 12 adults on one task in an office, and reported a small gain.',
          analysis:
            'Reading the original shows that the poster changed the people, the setting and the size of the effect.',
        },
        {
          kind: 'counterexample',
          title: 'An interested source that holds up',
          text: 'A seed company reports its new wheat resists rust. It publishes the method, and two independent farm colleges find the same.',
          analysis:
            "The company's interest was a reason to look closely. Open methods and independent repetition are what earn the claim its support.",
        },
      ],
      exercises: [
        {
          type: 'match',
          id: 'study-design-and-sources-design',
          prompt: 'Match each question to a sensible design.',
          pairs: [
            {
              id: 'study-design-and-sources-design-p1',
              left: 'Does a new glaze recipe crack less than the old one?',
              right: 'Fire randomly assigned tiles with each glaze in the same kiln loads',
              why: 'The potter can ethically control and randomise what each tile gets.',
            },
            {
              id: 'study-design-and-sources-design-p2',
              left: 'Is long-term exposure to loud workshop noise linked to hearing loss?',
              right: 'Follow people in noisier and quieter jobs over years, measuring hearing',
              why: 'It would be wrong to assign people to damaging noise, so one observes and accounts for other differences.',
            },
            {
              id: 'study-design-and-sources-design-p3',
              left: 'What did people in a village say about a flood in 1890?',
              right: 'Gather letters, records and newspapers from the time and compare them',
              why: 'This is historical source work. No experiment can rerun the event, and accounts need checking against each other.',
            },
            {
              id: 'study-design-and-sources-design-p4',
              left: 'What share of households in a town own a bicycle?',
              right: 'Survey a random sample of households',
              why: 'The question is descriptive, so a fair sample matters and no treatment is involved.',
            },
          ],
          takeaway: 'The best design depends on the question being asked.',
        },
        {
          type: 'choice',
          id: 'study-design-and-sources-source',
          skill: 'evaluate_evidence',
          prompt:
            'Which gives the strongest reason to believe a sleep app helps people fall asleep faster?',
          options: [
            {
              id: 'study-design-and-sources-source-a',
              text: 'A trial that assigned users to the app or a comparison by chance, measured sleep the same way for both and reported everyone who started.',
              correct: true,
              why: 'It has a fair comparison, consistent measurement and no quiet removal of people for whom it did not work.',
            },
            {
              id: 'study-design-and-sources-source-b',
              text: 'Many thousands of detailed and enthusiastic reviews from people who kept using it every night for months and say they now drop off far sooner than they did before.',
              correct: false,
              why: 'Those it did not help are likely to have stopped, and there is no comparison.',
            },
            {
              id: 'study-design-and-sources-source-c',
              text: 'A confident article by a well-known presenter.',
              correct: false,
              why: 'Fame is not evidence about sleep unless the article gives checkable reasons.',
            },
            {
              id: 'study-design-and-sources-source-d',
              text: "The maker's figure that users fall asleep 20% faster after a month.",
              correct: false,
              why: 'Without a comparison or a method, the change could be practice, season or who stayed on.',
            },
          ],
          takeaway: 'Look for a fair comparison and for everyone who started.',
        },
        {
          type: 'write',
          id: 'study-design-and-sources-trace',
          skill: 'reflect',
          prompt:
            'A message says scientists have proved that chocolate improves memory. Write the three questions you would ask first.',
          checklist: [
            'Asks for the original study',
            'Asks who or what was studied and against what comparison',
            'Asks how large the effect was or whether others found it',
            'Does not dismiss the claim before checking',
          ],
          modelAnswer:
            'Where is the study, and does it say what the message says? Who took part, how many, and what was the chocolate compared with? How big was the difference, and has anyone independent found it again?',
          modelNote:
            "One study rarely 'proves' a claim about people, so the wording of the message is itself worth a second look.",
          takeaway: 'Good questions about a source are specific enough to have answers.',
        },
      ],
      takeaway: 'Ask how they could know, and go as close to the original as you can.',
      prerequisites: ['correlation-and-causation'],
      practiseIn: {
        format: 'oxford',
        why: 'Rounds of rebuttal reward checking where a figure came from and what it can show.',
      },
      relatedThinkerIds: ['marie_curie'],
      criteria: ['evidence', 'calibration', 'fairness'],
      reading: [
        {
          title: 'Randomized controlled trial',
          url: 'https://en.wikipedia.org/wiki/Randomized_controlled_trial',
          note: 'How trials work and where they fall short.',
        },
        {
          title: 'Observational study',
          url: 'https://en.wikipedia.org/wiki/Observational_study',
          note: 'What can be learned without assigning treatments.',
        },
        {
          title: 'Source criticism',
          url: 'https://en.wikipedia.org/wiki/Source_criticism',
          note: 'How historians weigh sources.',
        },
      ],
    },
    {
      id: 'misleading-charts',
      title: 'Misleading charts and statistics',
      description:
        'Accurate numbers can still give a false picture. Check the axis, the baseline and the choice of summary.',
      difficulty: 'introductory',
      minutes: 9,
      objectives: [
        'Spot a truncated axis and a selective time window',
        'Tell relative change from absolute change',
        'Choose between mean and median',
      ],
      explanation: [
        'A chart turns numbers into shapes, and readers judge the shapes. In a bar chart the length of each bar stands for the value, so an axis that does not start at zero can make a small gap look huge. Line charts show change by position and need not start at zero, but the scale should be clear.',
        'Choosing where a time series begins can turn a wobble into a trend. So can uneven spacing, or drawing a picture twice as tall and twice as wide to show a value twice as large, since its area becomes four times as big.',
        '**Absolute change** is the difference between two values. **Relative change** is that difference compared with the starting value. A rise from 2% to 3% is 1 percentage point, and also a 50% increase.',
        'The **mean** is the total divided by the count. The **median** is the middle value when sorted. A few very large values can pull the mean far from what is typical.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'The tall bar',
          text: 'Two teams score 50 and 52 points. A chart starts its axis at 48, so one bar is drawn 2 units tall and the other 4.',
          analysis:
            'The second bar looks twice as big, but 52 is only 4% more than 50. Starting at zero shows nearly equal bars.',
        },
        {
          kind: 'counterexample',
          title: 'A fair non-zero axis',
          text: "A line chart of a patient's temperature runs from 35 to 41 degrees, with the scale clearly labelled.",
          analysis:
            'Starting at zero would flatten changes that matter. A limited range is honest when position, not bar length, carries the information and the scale is plain.',
        },
      ],
      exercises: [
        {
          type: 'choice',
          id: 'misleading-charts-risk',
          skill: 'evaluate_evidence',
          prompt: 'Which statement informs a reader best?',
          stimulus:
            'In an invented trial, a side effect occurred in 1 of 10,000 people on the old medicine and 2 of 10,000 on the new one.',
          options: [
            {
              id: 'misleading-charts-risk-a',
              text: 'The new medicine doubles the risk of the side effect compared with the old medicine, so patients should think very hard before switching.',
              correct: false,
              why: 'True, but without the starting level a reader cannot tell whether the added risk is large.',
            },
            {
              id: 'misleading-charts-risk-b',
              text: 'The risk rises by only 0.01%.',
              correct: false,
              why: "This uses percentage points loosely and 'only' pushes the reader towards dismissing it.",
            },
            {
              id: 'misleading-charts-risk-c',
              text: 'The new medicine is 100% more dangerous.',
              correct: false,
              why: 'The 100% applies to this one side effect, not to danger overall, and it hides how rare it is.',
            },
            {
              id: 'misleading-charts-risk-d',
              text: 'The side effect rises from 1 to 2 people in every 10,000, which is double.',
              correct: true,
              why: 'It gives the starting level, the new level and the relative change, so the reader can weigh it against the benefit.',
            },
          ],
          takeaway: 'Give the absolute numbers, and the relative change makes sense.',
        },
        {
          type: 'choice',
          id: 'misleading-charts-median',
          skill: 'multiple_choice',
          prompt: 'Which figure better describes a typical weekly amount saved in this group?',
          stimulus: 'Five friends save 4, 5, 5, 6 and 80 pounds in a week.',
          options: [
            {
              id: 'misleading-charts-median-a',
              text: 'The mean, 20 pounds, because it uses every value and so leaves none of the five friends out of the picture.',
              correct: false,
              why: 'Using every value is why the one large saver drags it far above what four of the five saved.',
            },
            {
              id: 'misleading-charts-median-b',
              text: 'The median, 5 pounds, because one very large value does not move it much.',
              correct: true,
              why: 'The middle value sits where most of the group is. Reporting the range as well would show the outlier.',
            },
            {
              id: 'misleading-charts-median-c',
              text: 'The largest value, 80 pounds, because it shows what is possible.',
              correct: false,
              why: 'This answers a different question and is not typical.',
            },
            {
              id: 'misleading-charts-median-d',
              text: 'The mean of the first and last values, 42 pounds.',
              correct: false,
              why: 'It rests entirely on the two extremes.',
            },
          ],
          takeaway: 'Pick the summary that answers the question, and say which one you picked.',
        },
        {
          type: 'write',
          id: 'misleading-charts-headline',
          skill: 'rewrite',
          prompt: 'Rewrite the headline so that it is accurate and not alarming.',
          stimulus:
            "Invented data: library loans in one town by year were 9,800, then 10,400, then 10,100. Headline: 'Library loans crash'.",
          checklist: [
            'Gives actual figures',
            'Mentions the earlier year, not just the last change',
            'Avoids words that overstate the size of the change',
          ],
          modelAnswer:
            'Library loans dip to 10,100 after rising to 10,400, still above the 9,800 of two years ago.',
          modelNote:
            'The fall is 300 loans, about 3%. Starting the story at the peak would hide that the latest figure is higher than where the series began.',
          takeaway: 'A fair summary lets the reader see the size and the context of a change.',
        },
      ],
      takeaway:
        'Before you react to a shape, read the axis, the starting point and the actual numbers.',
      prerequisites: [],
      practiseIn: {
        format: 'free',
        why: 'Quote a figure and practise giving its baseline along with it.',
      },
      relatedThinkerIds: ['ada_lovelace'],
      criteria: ['evidence', 'clarity'],
      reading: [
        {
          title: 'Misleading graph',
          url: 'https://en.wikipedia.org/wiki/Misleading_graph',
          note: 'A catalogue of methods with illustrations.',
        },
      ],
    },
  ],
};
