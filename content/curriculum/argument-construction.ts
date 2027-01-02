import type { Track } from '../../domain/curriculum.js';

export const track: Track = {
  id: 'argument-construction',
  title: 'Argument Construction',
  description:
    'Build a case that holds: reasons that connect, terms that stay put, and claims no bigger than your support.',
  lessons: [
    {
      id: 'claim-evidence-warrant',
      title: 'Claim, evidence and warrant',
      description:
        'Say what connects your evidence to your claim, so the connection can be tested.',
      difficulty: 'introductory',
      minutes: 8,
      objectives: ['Separate claim, evidence and warrant', 'State an unspoken warrant and test it'],
      explanation: [
        'The philosopher Stephen Toulmin described a working argument in parts. The **claim** is what you want accepted. The **evidence**, which he called data or grounds, is what you point to.',
        'The **warrant** is the general step that lets you move from that evidence to that claim. "The dough has doubled in size (evidence), so it is ready to shape (claim)." The warrant: dough that has doubled has usually risen enough.',
        'Warrants often go unsaid because they seem obvious. That is also where many arguments fail, and where two people with the same facts part company.',
        'Toulmin added three more parts: **backing**, the support for the warrant itself; a **qualifier**, such as "probably"; and a **rebuttal**, the conditions under which the claim would not follow.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'Warrant made visible',
          text: 'The crossing should get a signal. Twelve near misses were logged there this month. Repeated near misses are a sign that a serious collision is likely unless something changes.',
          analysis:
            'Claim, evidence, warrant, in that order. A critic can now question the log, or question whether near misses predict collisions there.',
        },
        {
          kind: 'counterexample',
          title: 'Evidence with no bridge',
          text: 'Our school should start later. The canteen has new chairs.',
          analysis:
            'Both may be true, but no believable general step leads from the chairs to the start time. A fact placed next to a claim is not yet evidence for it.',
        },
      ],
      exercises: [
        {
          id: 'claim-evidence-warrant-unstated',
          type: 'choice',
          skill: 'find_assumption',
          prompt: 'Which unstated warrant does this argument rely on?',
          stimulus: 'This app has over a million downloads, so it must teach languages well.',
          options: [
            {
              id: 'claim-evidence-warrant-unstated-a',
              text: 'Apps that teach well can attract many downloads.',
              correct: false,
              why: 'It runs the wrong way. Good apps may get downloads while many downloaded apps are still poor.',
            },
            {
              id: 'claim-evidence-warrant-unstated-b',
              text: 'Widely downloaded language apps teach well.',
              correct: true,
              why: 'This is the step that carries you from the download count to the quality. Stated aloud, it looks doubtful.',
            },
            {
              id: 'claim-evidence-warrant-unstated-c',
              text: 'The download figure has been reported accurately.',
              correct: false,
              why: 'The argument does need the figure to be right, but that concerns the evidence and not the link to the claim.',
            },
            {
              id: 'claim-evidence-warrant-unstated-d',
              text: 'Learning a language is worth the effort.',
              correct: false,
              why: 'Many readers may share it, but the argument about teaching quality works the same without it.',
            },
          ],
          takeaway:
            'To find a warrant, ask: what general rule would make this evidence count for this claim?',
        },
        {
          id: 'claim-evidence-warrant-match',
          type: 'match',
          prompt: 'Match each claim to the evidence that supports it most directly.',
          pairs: [
            {
              id: 'claim-evidence-warrant-match-queue',
              left: 'The lunch queue is slow mainly at the payment step.',
              right:
                'Timings showing students wait far longer at the till than at the serving counter',
              why: 'It compares the stages of the queue, which is what the claim is about.',
            },
            {
              id: 'claim-evidence-warrant-match-pond',
              left: 'The school pond supports more kinds of insect than it did last year.',
              right: 'Species counts taken the same way in the same months of both years',
              why: 'A like-for-like count measures variety and change over time.',
            },
            {
              id: 'claim-evidence-warrant-match-popular',
              left: 'Students want the library open later.',
              right: 'A survey of a random sample of students asking about later hours',
              why: 'It asks the people the claim is about, chosen without favouring those already in the library.',
            },
            {
              id: 'claim-evidence-warrant-match-heat',
              left: 'The top-floor classrooms get hotter than the ground-floor ones.',
              right: 'Temperature readings from both floors at the same times',
              why: 'It measures the difference claimed and holds the time of day fixed.',
            },
          ],
          takeaway: 'Good evidence measures the very thing the claim is about.',
        },
        {
          id: 'claim-evidence-warrant-write',
          type: 'write',
          skill: 'rewrite',
          prompt:
            'Write out the warrant for this argument, then add one sentence giving a condition under which the claim would not follow.',
          stimulus: 'Our team should train in the morning. It is cooler then.',
          takeaway:
            'A warrant stated with its exceptions is easier to defend than one left unsaid.',
          checklist: [
            'The warrant is a general statement, not a repeat of the evidence',
            'It links cooler conditions to why training should happen then',
            'Your exception is a real situation where cooler would not settle the matter',
          ],
          modelAnswer:
            'Warrant: a team should generally train at the time when heat puts least strain on players. This would not settle it if most players could not get there in the morning, or if mornings were cool only in a season when heat is no concern anyway.',
          modelNote:
            'The exception is what Toulmin called a rebuttal. Naming it yourself shows you know where your argument stops.',
        },
      ],
      takeaway:
        'Evidence supports a claim only through a warrant. Say the warrant out loud and see whether it survives.',
      prerequisites: ['claims-premises-conclusions'],
      practiseIn: {
        format: 'oxford',
        why: 'Your opening is a chance to state claim, evidence and warrant for each point.',
      },
      relatedThinkerIds: ['rbg', 'sherlock'],
      criteria: ['evidence', 'reasoning'],
      reading: [
        {
          title: 'Stephen Toulmin',
          url: 'https://en.wikipedia.org/wiki/Stephen_Toulmin',
          note: 'See the section on the Toulmin model of argument.',
        },
      ],
    },
    {
      id: 'defining-terms',
      title: 'Defining your terms',
      description: 'Pin down key words, including how you would tell whether they apply.',
      difficulty: 'introductory',
      minutes: 8,
      objectives: [
        'Give a definition that is neither too broad nor too narrow',
        'Turn a vague term into something that can be checked',
        'Notice when a word changes meaning mid-argument',
      ],
      explanation: [
        'Some disagreements are only about words. If one person means "popular" by **success** and another means "well made", they can argue for an hour without meeting.',
        'A definition is **too broad** if it lets in things that do not belong, and **too narrow** if it shuts out things that do. "A bird is an animal that flies" manages both: bats get in and penguins are left out.',
        'An **operational definition** says how a term will be checked or measured in a particular case: "by a punctual bus we mean one leaving within five minutes of the timetable". It makes a claim testable. It can also miss part of what people care about, so say why your measure fits.',
        'Using a word in one sense in a premise and another sense later is called **equivocation**. Defining a word so that your side wins the point before any reasons are given is a **persuasive definition**. Both need catching.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'Making "healthier" checkable',
          text: "By a healthier canteen menu we mean one with more vegetables per meal and less added salt than this term's menu.",
          analysis:
            'Anyone can now check a proposed menu. They may also argue that sugar should count, which is a useful argument to have in the open.',
        },
        {
          kind: 'counterexample',
          title: 'A word that slides',
          text: 'A feather is light. What is light cannot be dark. So a feather cannot be dark.',
          analysis:
            '"Light" means not heavy in the first sentence and not dark in the second. The argument only seems to connect.',
        },
      ],
      exercises: [
        {
          id: 'defining-terms-operational',
          type: 'choice',
          skill: 'evaluate_evidence',
          prompt:
            'A council wants to test the claim "the new park layout made the park busier". Which definition of "busier" serves best?',
          options: [
            {
              id: 'defining-terms-operational-a',
              text: 'The park feels livelier to people who go there.',
              correct: false,
              why: 'It matches what people mean casually, but gives no agreed way to check or compare.',
            },
            {
              id: 'defining-terms-operational-b',
              text: 'More people visited in one sunny week in July than in one week in January.',
              correct: false,
              why: 'It uses numbers, but season and weather would swamp any effect of the layout.',
            },
            {
              id: 'defining-terms-operational-c',
              text: 'More visitors a day than in the same months before.',
              correct: true,
              why: 'It says what is counted, over what period, and compared with what.',
            },
            {
              id: 'defining-terms-operational-d',
              text: 'The park has more benches, paths and things to do than before.',
              correct: false,
              why: 'Those might attract visitors, but they describe the layout itself and not how busy it is.',
            },
          ],
          takeaway: 'A usable definition names what to observe and what to compare it with.',
        },
        {
          id: 'defining-terms-equivocation',
          type: 'choice',
          skill: 'find_flaw',
          prompt: 'Where does this argument go wrong?',
          stimulus:
            'Scientists call gravity a theory. A theory is just a guess. So gravity is just a guess.',
          options: [
            {
              id: 'defining-terms-equivocation-a',
              text: '"Theory" shifts from its scientific sense to its casual sense.',
              correct: true,
              why: 'In science a theory is a well-tested explanatory account. The second premise uses the everyday sense of a hunch.',
            },
            {
              id: 'defining-terms-equivocation-b',
              text: 'The conclusion does not follow from the premises even if the words keep one meaning.',
              correct: false,
              why: 'If "theory" meant the same in both premises, the step would be valid. The trouble is that it does not.',
            },
            {
              id: 'defining-terms-equivocation-c',
              text: 'It relies on what scientists say instead of on evidence.',
              correct: false,
              why: 'Scientists are mentioned only to report a usage. The conclusion does not rest on their authority.',
            },
            {
              id: 'defining-terms-equivocation-d',
              text: 'It never defines "gravity".',
              correct: false,
              why: 'A definition of gravity would not repair anything, since the slide is in another word.',
            },
          ],
          takeaway: 'When a tidy argument reaches a strange place, check each repeated word.',
        },
        {
          id: 'defining-terms-write',
          type: 'write',
          skill: 'reflect',
          prompt:
            'Two friends disagree about whether chess is a sport. Offer a definition of "sport", test it on one easy case and one hard case, and say what it leaves open.',
          takeaway: 'Test a definition on easy cases and hard ones, and report where it strains.',
          checklist: [
            'Your definition does not simply mention chess',
            'You test it on a clear case, such as football or reading',
            'You test it on a borderline case and report the result honestly',
            'You say whether the disagreement is about facts or about where to draw the line',
          ],
          modelAnswer:
            'A sport is a rule-governed competition in which physical skill largely decides the result. Football fits. Chess does not, since moving the pieces takes no special skill; darts fits although it asks little of stamina. Someone who defines sport by competition and training would include chess, so much of our dispute is about which features matter.',
          modelNote:
            'There is more than one reasonable definition here. The aim is to make yours visible so that the other person can say which part they reject.',
        },
      ],
      takeaway:
        'Say what your key words mean and how you would check them, and keep the meaning fixed.',
      prerequisites: ['necessary-and-sufficient'],
      practiseIn: {
        format: 'socratic',
        why: 'Propose a definition and let the questions look for cases it gets wrong.',
      },
      relatedThinkerIds: ['socrates', 'confucius'],
      criteria: ['clarity', 'fairness'],
      reading: [
        {
          title: 'Definitions',
          url: 'https://plato.stanford.edu/entries/definitions/',
          note: 'Stanford Encyclopedia of Philosophy. The opening sections are the most accessible.',
        },
        {
          title: 'Operational definition',
          url: 'https://en.wikipedia.org/wiki/Operational_definition',
        },
      ],
    },
    {
      id: 'burden-of-proof',
      title: 'Burden of proof',
      description: 'Work out who needs to give reasons, and for what.',
      difficulty: 'intermediate',
      minutes: 8,
      objectives: [
        'Identify who has taken on a claim that needs support',
        'Distinguish doubting a claim from asserting its opposite',
      ],
      explanation: [
        'The **burden of proof** is the duty to give reasons for a position. As a working rule in discussion, whoever asserts something should be ready to support it. "Prove me wrong" does not discharge that duty.',
        'Doubting is not the same as denying. "I am not convinced the well is safe" asks for support. "The well is poisoned" is a new claim and needs support of its own.',
        'Concluding that a claim is true because nobody has shown it false, or false because nobody has shown it true, is an **appeal to ignorance**.',
        'Absence of evidence can still count when a proper search would very likely have found something. If a thorough sweep of a small kitchen finds no mouse traces for a month, that is real evidence of no mice.',
        'How much proof is enough depends on the setting and on what is at stake. Courts set explicit standards. In ordinary talk, a surprising or costly claim reasonably needs more than a routine one.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'Taking it on',
          text: '"I think the library should drop late fines. Here is why." A listener replies: "I am not sure. Would books still come back?"',
          analysis:
            'The proposer carries the burden and accepts it. The listener raises a doubt without yet claiming that books would not come back.',
        },
        {
          kind: 'counterexample',
          title: 'Handing it off',
          text: '"The old theatre is haunted. Nobody has ever proved that it is not."',
          analysis:
            'The speaker asserts, then asks others to do the work. A failure to disprove is not a reason to believe.',
        },
      ],
      exercises: [
        {
          id: 'burden-of-proof-reply',
          type: 'choice',
          skill: 'best_rebuttal',
          prompt: 'Which reply handles the burden of proof best?',
          stimulus:
            'Dana says: "This herbal drink cures colds. Show me one study saying it does not."',
          options: [
            {
              id: 'burden-of-proof-reply-a',
              text: '"It definitely does nothing. Show me one study saying it works."',
              correct: false,
              why: "It turns Dana's move around, but now claims certainty without support.",
            },
            {
              id: 'burden-of-proof-reply-b',
              text: '"You may be right, since I cannot find a study against it."',
              correct: false,
              why: 'It sounds modest, but treats the lack of disproof as support. Nobody may have tested it at all.',
            },
            {
              id: 'burden-of-proof-reply-c',
              text: '"Herbal remedies are nonsense, so there is nothing to discuss."',
              correct: false,
              why: 'It dismisses a whole category instead of asking about this claim, and asserts much without reasons.',
            },
            {
              id: 'burden-of-proof-reply-d',
              text: '"You say it cures colds. Why think so?"',
              correct: true,
              why: 'It returns the duty to the person who made the claim without making an unsupported claim of its own.',
            },
          ],
          takeaway: 'You can decline to accept a claim without asserting that it is false.',
        },
        {
          id: 'burden-of-proof-absence',
          type: 'choice',
          skill: 'evaluate_evidence',
          prompt: 'In which case is finding nothing good evidence that there is nothing?',
          options: [
            {
              id: 'burden-of-proof-absence-a',
              text: 'Nobody has reported a rare beetle in a forest that no one has surveyed.',
              correct: false,
              why: 'No reports is what you would expect whether or not the beetle lives there.',
            },
            {
              id: 'burden-of-proof-absence-b',
              text: 'A careful search of every shelf finds no copy of a book on the list.',
              correct: true,
              why: 'If a copy were shelved there, this search would very likely have found it.',
            },
            {
              id: 'burden-of-proof-absence-c',
              text: 'A quick glance into a dark garage shows no spare wheel.',
              correct: false,
              why: 'There was a look, but one that could easily miss a wheel that is there.',
            },
            {
              id: 'burden-of-proof-absence-d',
              text: 'No one has proved that a certain old legend never happened.',
              correct: false,
              why: 'A lack of disproof says nothing when there may be no way a disproof would turn up.',
            },
          ],
          takeaway:
            'Ask how likely the search was to find the thing if it were there. That sets how much an empty result is worth.',
        },
        {
          id: 'burden-of-proof-write',
          type: 'write',
          skill: 'reflect',
          prompt:
            'Your group is split on whether to switch the charity bake sale to a fun run. Who needs to give reasons for what? Answer in a few sentences.',
          takeaway: 'Each assertion carries its own duty of support, whichever side it comes from.',
          checklist: [
            'The person proposing the change is asked to support it',
            'Anyone claiming the run would fail also has something to support',
            'You separate raising a doubt from asserting the opposite',
          ],
          modelAnswer:
            'Whoever proposes the run should say why it would raise more or involve more people. Someone who only asks about cost or turnout is raising doubts. Someone who says the run would lose money is making a claim and should show the sums. Wanting to keep the bake sale also needs a reason once it is put forward as the better choice.',
          modelNote:
            'Keeping things as they are may get some benefit of the doubt when change is costly, but "we have always done it" does not show that it is better.',
        },
      ],
      takeaway:
        'Support what you assert. Doubt is allowed without proof of the opposite, and a failed disproof proves little.',
      prerequisites: ['claim-evidence-warrant'],
      practiseIn: {
        format: 'free',
        why: 'Notice each time you or your opponent assert something and see who is asked to support it.',
      },
      relatedThinkerIds: ['rbg', 'socrates'],
      criteria: ['evidence', 'calibration'],
      reading: [
        {
          title: 'Burden of proof (philosophy)',
          url: 'https://en.wikipedia.org/wiki/Burden_of_proof_(philosophy)',
        },
      ],
    },
    {
      id: 'scope-and-qualification',
      title: 'Scope and qualification',
      description: 'Make claims as large as your support allows, and no larger.',
      difficulty: 'intermediate',
      minutes: 8,
      objectives: [
        'Notice the difference between all, most, some and none',
        'Qualify a claim precisely without emptying it',
      ],
      explanation: [
        'The **scope** of a claim is how much it covers. "Cats dislike water" may mean all cats, most cats or the ones you have met. Each needs different support.',
        'A universal claim, "all" or "never", can be refuted by one genuine exception. A claim about "most" cannot: one exception is what "most" leaves room for.',
        'A **qualifier** limits a claim: usually, in small classes, during winter, probably. A good one says where or how often the claim holds.',
        'Qualifying too much empties a claim. "This might in some cases possibly help" is hard to disagree with because it says almost nothing. Aim for the strongest statement you can actually support.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'A useful limit',
          text: 'On the two steepest streets in our model town, cyclists going downhill often exceed the speed limit.',
          analysis:
            'It says where, which riders, which direction and how often. It can be checked, and it does not accuse every cyclist.',
        },
        {
          kind: 'counterexample',
          title: 'Hedged into nothing',
          text: 'Some people might argue that exercise could perhaps be linked to mood in certain ways.',
          analysis:
            'Four hedges and no commitment. The reader cannot tell what the writer thinks or what would count against it.',
        },
      ],
      exercises: [
        {
          id: 'scope-and-qualification-counter',
          type: 'choice',
          skill: 'best_rebuttal',
          prompt:
            'Your friend says: "Most of the songs on this album are in a minor key." Which reply would actually count against it?',
          options: [
            {
              id: 'scope-and-qualification-counter-a',
              text: 'Track three is in a major key.',
              correct: false,
              why: 'One exception would sink "all". It is perfectly compatible with "most".',
            },
            {
              id: 'scope-and-qualification-counter-b',
              text: 'Seven of its twelve songs are in a major key.',
              correct: true,
              why: 'That leaves at most five in a minor key, which is not most of twelve.',
            },
            {
              id: 'scope-and-qualification-counter-c',
              text: "The band's other albums are mostly in major keys.",
              correct: false,
              why: 'It is about the same band, but outside the scope of the claim.',
            },
            {
              id: 'scope-and-qualification-counter-d',
              text: 'Minor keys do not always sound sad.',
              correct: false,
              why: 'Possibly so, but the claim was about keys and said nothing about mood.',
            },
          ],
          takeaway: 'What it takes to refute a claim depends on its scope.',
        },
        {
          id: 'scope-and-qualification-fit',
          type: 'choice',
          skill: 'evaluate_evidence',
          prompt: 'Which conclusion fits the evidence best?',
          stimulus:
            'Invented data: a gardener grew 20 bean plants with compost and 20 without, side by side in one bed, one summer. The compost plants produced noticeably more beans on average.',
          options: [
            {
              id: 'scope-and-qualification-fit-a',
              text: 'Compost increases the yield of every crop.',
              correct: false,
              why: 'Only beans were grown, so "every crop" goes far past the trial.',
            },
            {
              id: 'scope-and-qualification-fit-b',
              text: 'Nothing can be concluded from a single summer.',
              correct: false,
              why: 'Caution is right, but this throws away a real side-by-side comparison.',
            },
            {
              id: 'scope-and-qualification-fit-c',
              text: 'In this bed that summer, compost went with a higher bean yield.',
              correct: true,
              why: 'It keeps to the crop, place and time observed and reports what was seen. Wider claims need further trials.',
            },
            {
              id: 'scope-and-qualification-fit-d',
              text: 'Each bean plant with compost produced more beans than each plant without it.',
              correct: false,
              why: 'It stays within the bed, but a higher average does not mean every plant beat every other.',
            },
          ],
          takeaway:
            'Match the scope of the conclusion to the scope of what you observed, neither wider nor emptied out.',
        },
        {
          id: 'scope-and-qualification-write',
          type: 'write',
          skill: 'rewrite',
          prompt: 'Rewrite this claim so that a thoughtful person could defend it.',
          stimulus: 'Video games are bad for concentration.',
          takeaway:
            'Narrow a claim until you can say what would support it and what would count against it.',
          checklist: [
            'You say which games, players or amounts you mean',
            'You state how strong the link is, such as "can" or "tends to"',
            'Something could still count against your version',
            'You have not stacked hedges until it says nothing',
          ],
          modelAnswer:
            'Playing fast-paced games late into the night is likely to leave many teenagers less able to concentrate the next morning, mainly because they sleep less.',
          modelNote:
            'This is still a claim that needs evidence. Narrowing it has made clear what evidence that would be.',
        },
      ],
      takeaway:
        'Choose your quantifier and qualifiers on purpose. A precise, limited claim is stronger than a sweeping one you cannot hold.',
      prerequisites: ['claim-evidence-warrant'],
      practiseIn: {
        format: 'devils_advocate',
        why: 'Your opponent will hunt for exceptions, which shows how much your claim really covers.',
      },
      relatedThinkerIds: ['darwin', 'feynman'],
      criteria: ['calibration', 'clarity'],
      reading: [
        { title: 'Hedge (linguistics)', url: 'https://en.wikipedia.org/wiki/Hedge_(linguistics)' },
        {
          title: 'Defeasible Reasoning',
          url: 'https://plato.stanford.edu/entries/reasoning-defeasible/',
          note: 'Stanford Encyclopedia of Philosophy. Advanced: conclusions that hold unless something defeats them.',
        },
      ],
    },
    {
      id: 'chains-of-reasoning',
      title: 'Chains of reasoning',
      description: 'Link several steps into a case and find the one most likely to break.',
      difficulty: 'advanced',
      minutes: 10,
      objectives: [
        'Lay out a multi-step argument with its intermediate conclusions',
        'Find missing or weak links',
        'See why uncertainty builds up along a chain',
      ],
      explanation: [
        'Longer arguments work in stages. A conclusion reached from some premises becomes a premise for the next step. It is then called an **intermediate conclusion**.',
        'The simplest chain runs: if A then B; if B then C; so if A then C. This is valid, and is known as hypothetical syllogism. It needs B to mean the same thing at both joints.',
        'When steps are only probable, doubt accumulates. Suppose each of four links holds 90% of the time, given that the earlier ones held. All four hold 0.9 x 0.9 x 0.9 x 0.9 = about 66% of the time.',
        'Reasons can also work side by side. If three independent reasons each support a conclusion, losing one leaves the others standing. In a chain, losing one link breaks the route. Know which structure you have built.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'A chain with its joints showing',
          text: 'If we plant shade trees along the route, the pavement will be cooler in summer. If it is cooler, more people will walk to the shops. If more walk, fewer short car trips will be made.',
          analysis:
            'Each step can be checked separately. The second is probably the weakest: people may drive for reasons other than heat.',
        },
        {
          kind: 'counterexample',
          title: 'A broken joint',
          text: 'Music practice builds discipline. Discipline in the army means obeying orders. So music practice makes people obey orders.',
          analysis:
            '"Discipline" changes meaning at the join, from steady self-control to obedience. The two links never connect.',
        },
      ],
      exercises: [
        {
          id: 'chains-of-reasoning-gap',
          type: 'choice',
          skill: 'find_assumption',
          prompt: 'Which missing link would connect this chain?',
          stimulus:
            'If the bakery buys a second oven, it can bake more loaves each morning. So if it buys a second oven, it will earn more.',
          options: [
            {
              id: 'chains-of-reasoning-gap-a',
              text: 'More loaves will mean more profit.',
              correct: true,
              why: 'It carries you from capacity to earnings. Stated aloud, it shows that buyers and costs both need checking.',
            },
            {
              id: 'chains-of-reasoning-gap-b',
              text: 'If it earns more, it will be able to afford a second oven.',
              correct: false,
              why: 'It joins the same two ideas in the reverse direction, so it does not get you to the conclusion.',
            },
            {
              id: 'chains-of-reasoning-gap-c',
              text: 'If it does not buy a second oven, it cannot bake more loaves.',
              correct: false,
              why: 'It makes the oven necessary for more bread, which still says nothing about money.',
            },
            {
              id: 'chains-of-reasoning-gap-d',
              text: 'The bakery has room in its kitchen for a second oven.',
              correct: false,
              why: 'It matters for whether the plan can be done, not for whether doing it raises earnings.',
            },
          ],
          takeaway:
            'Look for the term in the conclusion that the premises never reach. The missing link has to get you there.',
        },
        {
          id: 'chains-of-reasoning-probability',
          type: 'choice',
          skill: 'evaluate_evidence',
          prompt: 'How likely is it that all three steps come off?',
          stimulus:
            'Invented forecast: there is an 80% chance the parts arrive on time. If they do, there is an 80% chance the robot is built in time. If it is, there is an 80% chance it passes the entry check.',
          options: [
            {
              id: 'chains-of-reasoning-probability-a',
              text: '80%, because every step is 80%',
              correct: false,
              why: 'Each step alone is 80%, but all three must succeed, which is harder than any one.',
            },
            {
              id: 'chains-of-reasoning-probability-b',
              text: '40%, because 20% is lost at each of three steps',
              correct: false,
              why: 'Subtracting 20 points each time takes every loss from the original whole. Later losses come only from what remains.',
            },
            {
              id: 'chains-of-reasoning-probability-c',
              text: 'About 99%, because there are three good chances',
              correct: false,
              why: 'That is the chance that at least one of three independent 80% attempts succeeds. Here every step is required.',
            },
            {
              id: 'chains-of-reasoning-probability-d',
              text: 'About 51%, because the chances multiply',
              correct: true,
              why: '0.8 x 0.8 x 0.8 = 0.512. Three likely steps leave the whole chain close to a coin toss.',
            },
          ],
          takeaway: 'A chain of likely steps can end somewhere that is far from likely.',
        },
        {
          id: 'chains-of-reasoning-write',
          type: 'write',
          skill: 'rebut',
          prompt:
            'Pick the weakest link in this chain, say why it is weak, and say what evidence would repair it.',
          stimulus:
            'If the school gives everyone a tablet, students will carry fewer books. If they carry fewer books, their bags will be lighter. If their bags are lighter, they will arrive less tired. If they arrive less tired, their marks will rise.',
          takeaway: 'A useful objection names the step that fails and how it could fail.',
          checklist: [
            'You name one specific link',
            'You give a way the first half could happen without the second',
            'You say what observation would strengthen that link',
          ],
          modelAnswer:
            'The weakest link is the last. Students might arrive a little less tired and still score the same, since marks depend on much else and the tiredness from a bag may be small. It would be stronger with evidence that students who switched to lighter bags did better than similar students who did not.',
          modelNote:
            'The third link is also doubtful. Any well-argued choice counts, provided you show how the step could fail.',
        },
      ],
      takeaway:
        'Write the links out one by one. A chain needs every joint, and its overall confidence is usually lower than that of any single step.',
      prerequisites: ['validity-and-soundness', 'claim-evidence-warrant'],
      practiseIn: {
        format: 'oxford',
        why: 'Cross-examination is the round for pressing the weakest link in a case.',
      },
      relatedThinkerIds: ['sherlock', 'ada_lovelace'],
      criteria: ['reasoning', 'counterargument'],
      reading: [
        {
          title: 'Hypothetical syllogism',
          url: 'https://en.wikipedia.org/wiki/Hypothetical_syllogism',
        },
        {
          title: 'A System of Logic, Ratiocinative and Inductive',
          author: 'John Stuart Mill',
          url: 'https://www.gutenberg.org/ebooks/27942',
          note: 'A classic long work, for the determined reader. Book II treats reasoning and trains of inference.',
        },
      ],
    },
  ],
};
