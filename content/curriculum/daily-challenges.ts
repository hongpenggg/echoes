import type { DailyChallenge } from '../../domain/curriculum.js';

/** Bump when the list changes in a way that should reshuffle which day gets which item. */
export const CHALLENGE_CATALOGUE_VERSION = 1;

const right = (id: string, text: string, why: string) => ({ id, text, correct: true, why });
const wrong = (id: string, text: string, why: string) => ({ id, text, correct: false, why });

// Types repeat in a fixed cycle of eight, so neighbouring days never share one.
export const DAILY_CHALLENGES: readonly DailyChallenge[] = [
  {
    id: 'daily-late-bus',
    type: 'hidden_assumption',
    title: 'The earlier bus',
    lessonId: 'assumptions-and-first-principles',
    practiseIn: {
      format: 'socratic',
      topic: 'Should schools start later in the morning?',
    },
    exercise: {
      id: 'assumptions-and-first-principles-daily-late-bus',
      type: 'choice',
      skill: 'find_assumption',
      prompt: 'Which unstated assumption does the argument need?',
      stimulus:
        'Students keep arriving late. So the town should run the school bus fifteen minutes earlier.',
      options: [
        wrong(
          'punctual',
          'Arriving on time matters for learning.',
          'This supports caring about lateness at all, but it does not connect an earlier bus to fewer late arrivals.',
        ),
        wrong(
          'all-bus',
          'Every student who is arriving late travels to school on the town bus.',
          'Tempting, but too strong. The change could help enough even if only many of the late students take the bus.',
        ),
        right(
          'bus-cause',
          'A good share of the lateness happens because the bus gets in too late.',
          'If lateness came mainly from walkers oversleeping, moving the bus would do nothing. The proposal depends on this link.',
        ),
        wrong(
          'cheap',
          'Running the bus earlier would cost no more.',
          'Cost could count against the plan, but the argument does not need it to be free for the plan to reduce lateness.',
        ),
      ],
      takeaway:
        'To find a hidden assumption, ask what would make the reason irrelevant to the conclusion if it were false.',
    },
  },
  {
    id: 'daily-five-heads',
    type: 'reasoning_flaw',
    title: 'Five heads in a row',
    lessonId: 'cognitive-biases',
    practiseIn: {
      format: 'devils_advocate',
      topic: 'Does a run of good form make a player more likely to succeed next time?',
    },
    exercise: {
      id: 'cognitive-biases-daily-coin',
      type: 'choice',
      skill: 'find_flaw',
      prompt: 'What is wrong with the reasoning?',
      stimulus:
        'This coin is fair, and it has landed heads five times in a row. Tails is now overdue, so the next toss is more likely to be tails.',
      options: [
        right(
          'memory',
          'It treats separate tosses as though earlier results change the next one.',
          "A fair coin's tosses are independent. The chance of tails is still one half.",
        ),
        wrong(
          'sample',
          'Five tosses are too few to show that the coin is fair.',
          'The stimulus takes fairness as given, so the problem is not about testing it.',
        ),
        wrong(
          'heads',
          'A run of heads shows that heads is now more likely.',
          'This makes the opposite mistake. With a coin known to be fair, a run does not raise the chance of either side.',
        ),
        wrong(
          'balance',
          'It forgets that heads and tails even out only over an even number of tosses.',
          'There is no number of tosses at which they must balance. The proportion tends towards one half without past runs being repaid.',
        ),
      ],
      takeaway: 'Chance has no memory. A long-run proportion does not create a debt.',
    },
  },
  {
    id: 'daily-steelman-zoo',
    type: 'steelman',
    title: 'Keeping animals in zoos',
    lessonId: 'steelmanning',
    practiseIn: { format: 'steelman', topic: 'Can zoos be morally justified?' },
    exercise: {
      id: 'steelmanning-daily-zoo',
      type: 'write',
      skill: 'steelman',
      prompt: 'Put this position in its strongest reasonable form, whatever you think of it.',
      stimulus: 'Zoos are fine because people like seeing animals.',
      checklist: [
        'Does it give a better reason than enjoyment alone?',
        'Does it limit the claim to zoos that meet some standard?',
        'Does it face the cost to the animals?',
        'Would a defender of zoos accept it as their view?',
      ],
      modelAnswer:
        'A well-run zoo can be justified when it protects species that would otherwise be lost, gives its animals space and lives suited to them, and leads visitors who would never see these creatures to care about keeping them in the wild. The loss of freedom is real, so the case holds only where these goods are actually delivered.',
      modelNote:
        'The weak version rests on visitor pleasure. This one names stronger goods, states conditions and admits the main cost.',
      takeaway:
        'A steelman may replace a poor reason with a better one, as long as the conclusion stays recognisably the same.',
    },
  },
  {
    id: 'daily-breakfast',
    type: 'correlation',
    title: 'Breakfast and marks',
    lessonId: 'confounders',
    practiseIn: { format: 'free', topic: 'Should schools provide free breakfast?' },
    exercise: {
      id: 'confounders-daily-breakfast',
      type: 'choice',
      skill: 'causal',
      prompt: 'Which third factor would most plausibly explain both findings?',
      stimulus:
        'In an imagined school, students who eat breakfast get higher marks than those who skip it. A poster says: eating breakfast raises your marks.',
      options: [
        wrong(
          'canteen',
          'The canteen serves a wider choice on Fridays.',
          'This concerns the food on one day and offers no route to both eating breakfast and higher marks.',
        ),
        wrong(
          'focus',
          'Eating breakfast helps students to concentrate better during their morning lessons.',
          'This is a way breakfast might cause better marks. It supports the poster and is not a third factor.',
        ),
        wrong(
          'proud',
          'Students with high marks feel more confident.',
          'Confidence here follows from the marks, so it cannot be a common cause of the marks and breakfast.',
        ),
        right(
          'sleep',
          'Students who sleep enough wake in time to eat and also learn better.',
          'Sleep could produce both the breakfast habit and the marks, even if breakfast itself did nothing.',
        ),
      ],
      takeaway:
        'A confounder influences both the supposed cause and the supposed effect. A middle step between them is something else.',
    },
  },
  {
    id: 'daily-structure-trees',
    type: 'structure',
    title: 'Trees on Mill Road',
    lessonId: 'claims-premises-conclusions',
    practiseIn: { format: 'oxford', topic: 'This house would plant trees before widening roads.' },
    exercise: {
      id: 'claims-premises-conclusions-daily-trees',
      type: 'choice',
      skill: 'identify_part',
      prompt: 'Which statement is the main conclusion?',
      stimulus:
        'Mill Road gets dangerously hot in summer. Street trees give shade, which lowers the temperature of pavements. So the council ought to plant trees there, especially since there is room beside the kerb.',
      options: [
        wrong(
          'hot',
          'Mill Road gets dangerously hot in summer.',
          'It comes first, but it is offered as a reason and nothing else in the passage supports it.',
        ),
        right(
          'plant',
          'The council ought to plant trees on Mill Road.',
          'The other statements are all reasons for this one, and "so" introduces it.',
        ),
        wrong(
          'shade',
          'Street trees give shade, which lowers the temperature of pavements.',
          'This is a general fact used as a premise to link trees with the heat problem.',
        ),
        wrong(
          'room',
          'There is room beside the kerb.',
          'It comes last, which makes it look like the upshot, but "since" marks it as a further reason.',
        ),
      ],
      takeaway: 'The conclusion is what the other statements are for, wherever it appears.',
    },
  },
  {
    id: 'daily-rebut-homework',
    type: 'rebuttal',
    title: 'No homework at all',
    lessonId: 'burden-of-proof',
    practiseIn: { format: 'oxford', topic: 'This house would abolish homework.' },
    exercise: {
      id: 'burden-of-proof-daily-homework',
      type: 'write',
      skill: 'rebut',
      prompt: 'Write a short rebuttal that answers the reasoning, not only the conclusion.',
      stimulus:
        'Nobody has ever proved to me that homework helps. So it does not help, and it should be scrapped.',
      checklist: [
        'Does it separate "not proved" from "shown to be false"?',
        'Does it say who needs to offer evidence, and for which claim?',
        'Does it suggest what evidence would settle the matter?',
        'Does it avoid claiming more than you can support?',
      ],
      modelAnswer:
        'Not having seen proof that homework helps leaves the question open. It does not show that homework is useless. Both "it helps" and "it does not help" need support. We could compare similar classes that set different amounts, by subject and age, and decide from what we find.',
      modelNote:
        'The reply does not defend homework. It shows that the step from no proof to proof of the opposite fails.',
      takeaway: 'Absence of proof is not by itself proof of absence.',
    },
  },
  {
    id: 'daily-evidence-scan',
    type: 'evidence',
    title: 'The crack detector',
    lessonId: 'base-rates',
    practiseIn: {
      format: 'free',
      topic: 'Should we act on an automated warning that is often wrong?',
    },
    exercise: {
      id: 'base-rates-daily-pipes',
      type: 'choice',
      skill: 'evaluate_evidence',
      prompt: 'A scanned pipe sets off the alarm. About how likely is it to be cracked?',
      stimulus:
        'Invented figures: 1 pipe in 100 is cracked. A scanner flags 90 out of every 100 cracked pipes. It also flags 5 out of every 100 sound pipes.',
      options: [
        wrong(
          'ninety',
          'About 90 in 100',
          'This is the share of cracked pipes that get flagged, not the share of flagged pipes that are cracked.',
        ),
        wrong(
          'ninety-five',
          'About 95 in 100',
          'This comes from taking away the 5 in 100 false alarm rate from everything, which ignores how rare cracks are.',
        ),
        right(
          'fifteen',
          'About 15 in 100',
          'Of 2,000 pipes, 20 are cracked and 18 of those are flagged. Of the 1,980 sound ones, 99 are flagged. So 18 of 117 flagged pipes are cracked.',
        ),
        wrong(
          'one',
          'Still about 1 in 100',
          'The alarm is real evidence. It raises the chance a good deal, though not to near certainty.',
        ),
      ],
      takeaway:
        'When the thing tested for is rare, even a good test can raise mostly false alarms.',
    },
  },
  {
    id: 'daily-mind-phones',
    type: 'change_mind',
    title: 'Phones in the library',
    lessonId: 'falsifiability-and-uncertainty',
    practiseIn: {
      format: 'devils_advocate',
      topic: 'Should phones be banned in school libraries?',
    },
    exercise: {
      id: 'falsifiability-and-uncertainty-daily-phones',
      type: 'write',
      skill: 'reflect',
      prompt: 'Take a side, then describe one finding that would move you towards the other side.',
      stimulus: 'Claim: banning phones in the library helps students concentrate.',
      checklist: [
        'Is the finding something that could actually be observed?',
        'Could it turn out either way?',
        'Does it say what would be compared with what?',
        'Would you really change your view if you saw it?',
      ],
      modelAnswer:
        'I lean towards the ban. I would change my mind if, over a term, study periods with phones allowed produced as much finished work as matched periods without them, as judged by someone who did not know which was which.',
      modelNote:
        'The test is specific, could come out against the writer and guards against seeing what one expects.',
      takeaway: 'If nothing could change your mind, evidence is not what is holding your view up.',
    },
  },
  {
    id: 'daily-assume-app',
    type: 'hidden_assumption',
    title: 'Downloads and quality',
    lessonId: 'claim-evidence-warrant',
    practiseIn: { format: 'free', topic: 'Is popularity a good guide to quality?' },
    exercise: {
      id: 'claim-evidence-warrant-daily-app',
      type: 'choice',
      skill: 'find_assumption',
      prompt: 'What warrant is needed to get from the evidence to the claim?',
      stimulus:
        'Claim: this language app teaches better than the others. Evidence: it has been downloaded more than any of them.',
      options: [
        right(
          'tracks',
          'How often an app is downloaded is a reliable sign of how well it teaches.',
          'This is exactly the bridge the argument uses, and stating it shows how doubtful it is.',
        ),
        wrong(
          'free',
          'The app costs nothing to download.',
          'Price might explain the downloads, which would weaken the argument rather than connect its parts.',
        ),
        wrong(
          'count',
          'The download figure has been counted correctly.',
          'This is about whether the evidence is true, not about why it would support the claim.',
        ),
        wrong(
          'learn',
          'At least some of the people who download the app go on to learn a new language with it.',
          'This could be true of every app, so it cannot show that this one teaches better.',
        ),
      ],
      takeaway:
        'A warrant is the general link that makes the evidence count. Say it out loud and test it.',
    },
  },
  {
    id: 'daily-flaw-affirm',
    type: 'reasoning_flaw',
    title: 'The wet pitch',
    lessonId: 'necessary-and-sufficient',
    practiseIn: { format: 'socratic', topic: 'Can an effect ever tell us its cause for certain?' },
    exercise: {
      id: 'necessary-and-sufficient-daily-pitch',
      type: 'choice',
      skill: 'find_flaw',
      prompt: 'Why does the conclusion fail to follow?',
      stimulus:
        'If it rains heavily overnight, the pitch is waterlogged. The pitch is waterlogged this morning. So it rained heavily overnight.',
      options: [
        wrong(
          'premise',
          'The first premise might be false.',
          'A false premise would affect soundness. The question is whether the conclusion follows even if both premises are true.',
        ),
        wrong(
          'necessary',
          'Heavy rain is treated as though it were never enough on its own to waterlog the pitch in one night.',
          'The first premise says it is enough. The mistake concerns whether it is needed.',
        ),
        wrong(
          'time',
          'The premise is about the night but the observation is about the morning.',
          'A night of rain leaving a wet pitch in the morning is exactly what the premise describes.',
        ),
        right(
          'sufficient',
          'Heavy rain is enough to waterlog the pitch, but it need not be the only thing that can.',
          'A burst pipe or a stuck sprinkler would also do it. This is affirming the consequent.',
        ),
      ],
      takeaway: 'From "if A then B" and "B", you cannot conclude "A".',
    },
  },
  {
    id: 'daily-steelman-uniform',
    type: 'steelman',
    title: 'For school uniform',
    lessonId: 'steelmanning',
    practiseIn: { format: 'steelman', topic: 'Should school uniform be compulsory?' },
    exercise: {
      id: 'steelmanning-daily-uniform',
      type: 'write',
      skill: 'steelman',
      prompt: 'Rewrite this as the best case a thoughtful supporter could make.',
      stimulus: 'We need uniforms because rules are rules and kids look scruffy without them.',
      checklist: [
        'Does it appeal to something an opponent also values?',
        'Does it drop the reasons that only repeat the conclusion?',
        'Does it say what problem uniform is meant to solve?',
        'Is it free of insults to the other side?',
      ],
      modelAnswer:
        'A simple, affordable uniform can reduce pressure to compete over clothes and make it less obvious whose family has more money. It removes a daily source of worry and comparison. The cost to self-expression is worth weighing, and is smaller if students have a say in the design.',
      modelNote:
        'Fairness and freedom from comparison are goods a critic can recognise. "Rules are rules" gave a doubter nothing.',
      takeaway: 'Look for the value your opponent is protecting, then argue from it.',
    },
  },
  {
    id: 'daily-corr-reverse',
    type: 'correlation',
    title: 'Tutors and test scores',
    lessonId: 'correlation-and-causation',
    practiseIn: { format: 'free', topic: 'Does private tutoring improve results?' },
    exercise: {
      id: 'correlation-and-causation-daily-tutor',
      type: 'choice',
      skill: 'causal',
      prompt: 'Which explanation should be checked before concluding that tutoring lowers marks?',
      stimulus:
        'At an invented school, students with a maths tutor score lower on average than students without one.',
      options: [
        wrong(
          'harm',
          'Tutors confuse students by teaching methods that clash with the ones used in class.',
          'This is a way tutoring might lower marks. It accepts the causal direction instead of testing it.',
        ),
        right(
          'reverse',
          'Students who were already struggling are the ones who get tutors.',
          'Low marks would then lead to tutoring. Tutored students could be improving and still score below the rest.',
        ),
        wrong(
          'small',
          'The difference in averages might be only a few marks.',
          'Size matters for how much to care, but a small difference would still need explaining and this says nothing about direction.',
        ),
        wrong(
          'enjoy',
          'Some students enjoy maths more than others.',
          'As stated it does not link enjoyment to having a tutor, so it cannot account for the gap.',
        ),
      ],
      takeaway: 'Before saying that A causes B, ask whether B could be causing A.',
    },
  },
  {
    id: 'daily-structure-match',
    type: 'structure',
    title: 'Four kinds of sentence',
    lessonId: 'chains-of-reasoning',
    practiseIn: {
      format: 'oxford',
      topic: 'This house would make first aid a compulsory subject.',
    },
    exercise: {
      id: 'chains-of-reasoning-daily-first-aid',
      type: 'match',
      prompt: 'Match each role in this chain of reasoning to the sentence that plays it.',
      stimulus:
        'Most emergencies at home happen before help arrives. Someone trained in first aid can act in those minutes. So first aid training can save lives. Schools reach nearly all young people. Therefore schools should teach it.',
      pairs: [
        {
          id: 'basic',
          left: 'Premise for the middle conclusion',
          right: 'Someone trained in first aid can act in those minutes.',
          why: 'It is given as a reason and nothing in the passage argues for it.',
        },
        {
          id: 'middle',
          left: 'Middle conclusion, then used as a premise',
          right: 'First aid training can save lives.',
          why: 'It follows from the two sentences before it and then supports the final claim.',
        },
        {
          id: 'added',
          left: 'Premise added after the middle conclusion',
          right: 'Schools reach nearly all young people.',
          why: 'It is a new reason, needed to get from saving lives to schools being the place.',
        },
        {
          id: 'final',
          left: 'Final conclusion',
          right: 'Therefore schools should teach it.',
          why: 'Everything else leads here, and it supports nothing further.',
        },
      ],
      takeaway: 'A conclusion reached partway through can become a premise for the next step.',
    },
  },
  {
    id: 'daily-rebut-always',
    type: 'rebuttal',
    title: 'The rule of always',
    lessonId: 'reductio-ad-absurdum',
    practiseIn: { format: 'socratic', topic: 'Is it ever right to break a promise?' },
    exercise: {
      id: 'reductio-ad-absurdum-daily-promise',
      type: 'write',
      skill: 'rebut',
      prompt: 'Test the claim by following it to a consequence its holder is likely to reject.',
      stimulus: 'You must always keep a promise, whatever happens.',
      checklist: [
        'Does your case follow from the claim exactly as worded?',
        'Is the consequence one most people would find unacceptable?',
        'Do you say what the holder could give up or qualify?',
        'Do you avoid treating one bad case as showing promises do not matter?',
      ],
      modelAnswer:
        'Suppose you promise to meet a friend at noon, and on the way you find someone badly hurt who needs you to stay. The rule says leave them and keep the appointment. If that is wrong, then "whatever happens" is too strong. Perhaps promises bind unless something much more serious is at stake.',
      modelNote:
        'The case uses the rule as stated, draws out the problem and offers a repaired version instead of throwing the whole idea away.',
      takeaway:
        'A reductio shows that something must give. It does not by itself say which part to give up.',
    },
  },
  {
    id: 'daily-evidence-source',
    type: 'evidence',
    title: 'Which source?',
    lessonId: 'study-design-and-sources',
    practiseIn: { format: 'free', topic: 'How should we decide which sources to trust?' },
    exercise: {
      id: 'study-design-and-sources-daily-plants',
      type: 'choice',
      skill: 'evaluate_evidence',
      prompt: 'Which is the strongest evidence that a new plant feed increases tomato yield?',
      stimulus: 'All four reports are invented.',
      options: [
        wrong(
          'maker',
          'The maker reports that thousands of customers are satisfied.',
          'Satisfaction is not yield, there is no comparison and the maker has a stake in the answer.',
        ),
        wrong(
          'before',
          'A gardener fed every plant this year and picked more tomatoes than last year.',
          'It measures yield, but weather and care also change from year to year.',
        ),
        right(
          'random',
          'A grower fed a randomly chosen half of one bed, treated all plants alike otherwise and weighed the crop.',
          'Random choice and a side-by-side comparison rule out most other explanations, though one bed is still a small test.',
        ),
        wrong(
          'survey',
          'A survey of hundreds of growers found that those who use the feed pick more tomatoes on average than those who do not.',
          'The numbers are larger, but keener or better-equipped growers may be the ones who buy it.',
        ),
      ],
      takeaway: 'How a comparison is set up often matters more than how many people answered.',
    },
  },
  {
    id: 'daily-mind-history',
    type: 'change_mind',
    title: 'The dating of a letter',
    lessonId: 'knowledge-and-justification',
    practiseIn: { format: 'socratic', topic: 'What is needed to know something about the past?' },
    exercise: {
      id: 'knowledge-and-justification-daily-letter',
      type: 'write',
      skill: 'reflect',
      prompt: 'What would make you more confident, and what would make you less?',
      stimulus:
        'An undated letter found in an attic mentions a great flood. A family member says it was written in the year of the best-known local flood.',
      checklist: [
        'Do you name evidence for and evidence against?',
        'Is each piece independent of the family story?',
        'Do you consider that there was more than one flood?',
        'Do you say how sure you are now?',
      ],
      modelAnswer:
        'At present it is a fair guess and no more. A dated postmark, or names of people who can be placed by other records, would raise my confidence. Paper or ink not made until later would lower it, and so would a record of another large flood that fits the details better.',
      modelNote:
        'It states a starting level of confidence and gives tests that could push it either way.',
      takeaway:
        'Justification comes in degrees. Say what would raise yours and what would lower it.',
    },
  },
  {
    id: 'daily-assume-nature',
    type: 'hidden_assumption',
    title: 'All natural',
    lessonId: 'deduction-and-induction',
    practiseIn: { format: 'devils_advocate', topic: 'Is natural food better for us?' },
    exercise: {
      id: 'deduction-and-induction-daily-natural',
      type: 'choice',
      skill: 'find_assumption',
      prompt: 'Which added premise would make this argument valid?',
      stimulus: 'This drink contains only natural ingredients. Therefore it is safe to drink.',
      options: [
        wrong(
          'some',
          'Many natural ingredients are safe to drink.',
          'It makes safety more believable but leaves room for these ingredients to be among the unsafe ones.',
        ),
        wrong(
          'reverse',
          'Everything that is safe to drink is made of natural ingredients.',
          'This runs the wrong way. It says natural ingredients are needed for safety, not that they guarantee it.',
        ),
        wrong(
          'artificial',
          'Artificial ingredients are sometimes unsafe.',
          'This says nothing about whether natural ingredients are safe.',
        ),
        right(
          'all',
          'Any drink made only of natural ingredients is safe to drink.',
          'With this premise the conclusion must follow. The premise is false, since some plants are poisonous, so the argument is valid but not sound.',
        ),
      ],
      takeaway: 'Making an argument valid often exposes the premise most worth doubting.',
    },
  },
  {
    id: 'daily-flaw-contradiction',
    type: 'reasoning_flaw',
    title: 'Two things said at once',
    lessonId: 'contradiction-and-consistency',
    practiseIn: { format: 'socratic', topic: 'Should rules ever allow exceptions?' },
    exercise: {
      id: 'contradiction-and-consistency-daily-rules',
      type: 'choice',
      skill: 'multiple_choice',
      prompt: 'Which pair of statements cannot both be true?',
      options: [
        wrong(
          'late',
          '"Some trains on this line are late" and "some trains on this line are not late".',
          'Both hold if the line has a late train and a punctual one.',
        ),
        right(
          'all',
          '"Every member paid the fee" and "at least one member did not pay the fee".',
          'The second is precisely the denial of the first, so exactly one of them is true.',
        ),
        wrong(
          'like',
          '"I love this song" and "this song is badly written".',
          'Liking something and judging it poorly made is unusual but not contradictory.',
        ),
        wrong(
          'if',
          '"If it snows, school closes" and "school is closed and it did not snow".',
          'The first says snow is enough to close the school, not that nothing else can.',
        ),
      ],
      takeaway: 'Statements are inconsistent only if there is no way for all of them to be true.',
    },
  },
  {
    id: 'daily-steelman-space',
    type: 'steelman',
    title: 'Against space spending',
    lessonId: 'concession-and-qualification',
    practiseIn: { format: 'steelman', topic: 'Is space exploration worth its cost?' },
    exercise: {
      id: 'concession-and-qualification-daily-space',
      type: 'write',
      skill: 'steelman',
      prompt: 'Give the strongest qualified version of this view.',
      stimulus: 'Space research is a total waste of money. We have problems down here.',
      checklist: [
        'Does it drop "total" where that cannot be defended?',
        'Does it concede a real benefit?',
        'Does it compare the spending with an alternative?',
        'Is the main objection to the spending still there?',
      ],
      modelAnswer:
        'Some space research has brought clear benefits, such as weather satellites. Costly projects with mainly symbolic aims are harder to defend while urgent and well-understood problems remain short of money. Where the same funds would do far more good elsewhere, they should go there.',
      modelNote:
        'Conceding satellites removes an easy counterexample and leaves a claim about priorities that is much harder to dismiss.',
      takeaway: 'A well-chosen concession can make a position stronger, not weaker.',
    },
  },
  {
    id: 'daily-corr-regression',
    type: 'correlation',
    title: 'After the telling-off',
    lessonId: 'samples',
    practiseIn: { format: 'free', topic: 'Does criticism improve performance more than praise?' },
    exercise: {
      id: 'samples-daily-regression',
      type: 'choice',
      skill: 'causal',
      prompt: 'What else could explain the improvement?',
      stimulus:
        'A coach shouts at whichever runner had their worst time of the month. Next session, that runner is usually faster.',
      options: [
        right(
          'regression',
          'An unusually bad time is likely to be followed by a more typical one anyway.',
          'This is regression towards the mean. The runner was picked for an extreme result, which partly reflects chance.',
        ),
        wrong(
          'fear',
          'The runner tries much harder at the next session because they fear being shouted at all over again.',
          "This is the coach's causal story in more detail, not an alternative to it.",
        ),
        wrong(
          'fitness',
          'The whole squad gets slowly fitter over the season.',
          'Slow general gains would not explain why a jump comes right after the worst session.',
        ),
        wrong(
          'count',
          'One month does not contain enough sessions to measure a time.',
          'Each time can be measured perfectly well. The problem is how the runner was selected.',
        ),
      ],
      takeaway:
        'Things chosen for being extreme tend to look more ordinary next time, whatever you do to them.',
    },
  },
  {
    id: 'daily-structure-implicit',
    type: 'structure',
    title: 'The unspoken ending',
    lessonId: 'validity-and-soundness',
    practiseIn: { format: 'free', topic: 'Is a persuasive argument the same as a good one?' },
    exercise: {
      id: 'validity-and-soundness-daily-ending',
      type: 'choice',
      skill: 'identify_part',
      prompt: 'Which conclusion follows validly from these premises?',
      stimulus:
        'Every recipe in the blue folder has been tested. This soup recipe has not been tested.',
      options: [
        wrong(
          'bad',
          'This soup recipe will not work.',
          'Untested does not mean faulty, and neither premise says anything about whether recipes work.',
        ),
        wrong(
          'others',
          'Every tested recipe is in the blue folder.',
          'The first premise does not say the folder holds all the tested recipes.',
        ),
        right(
          'not-blue',
          'This soup recipe is not in the blue folder.',
          'If it were in the folder it would have been tested, and it has not been.',
        ),
        wrong(
          'none',
          'No recipe outside the blue folder has been tested.',
          'Recipes elsewhere could have been tested too. The premises are silent about them.',
        ),
      ],
      takeaway: 'A valid conclusion adds nothing that the premises do not already guarantee.',
    },
  },
  {
    id: 'daily-rebut-framing',
    type: 'rebuttal',
    title: 'Ninety per cent fat free',
    lessonId: 'framing-and-audience',
    practiseIn: { format: 'free', topic: 'Is framing a fact to your advantage dishonest?' },
    exercise: {
      id: 'framing-and-audience-daily-label',
      type: 'write',
      skill: 'rebut',
      prompt: 'Reply to the seller, showing what the framing does.',
      stimulus: 'These crisps are 90 per cent fat free, so they are obviously a light choice.',
      checklist: [
        'Do you restate the figure the other way round?',
        'Do you say what comparison is missing?',
        'Do you avoid calling the figure false when it is not?',
        'Do you say what would show whether they are a light choice?',
      ],
      modelAnswer:
        'Ninety per cent fat free means ten per cent fat. The first wording invites us to picture what is missing and the second what is there. Neither tells us whether that is low. For that we would compare the fat and energy per portion with other snacks.',
      modelNote:
        'The figure is accepted. The reply challenges the conclusion drawn from its wording.',
      takeaway: 'Turn a framed number round and see whether it still sounds the same.',
    },
  },
  {
    id: 'daily-evidence-chart',
    type: 'evidence',
    title: 'The towering bar',
    lessonId: 'misleading-charts',
    practiseIn: { format: 'free', topic: 'Should charts always start their axis at zero?' },
    exercise: {
      id: 'misleading-charts-daily-bar',
      type: 'choice',
      skill: 'evaluate_evidence',
      prompt: 'What does the chart actually show?',
      stimulus:
        'An invented bar chart of library visits has a vertical axis that starts at 950. Last year reads 1,000 and this year reads 1,050, so the second bar is twice as tall as the first.',
      options: [
        wrong(
          'double',
          'Visits doubled.',
          'The heights above 950 are 50 and 100, which is what doubled. The visits did not.',
        ),
        wrong(
          'fifty',
          'Visits rose by half.',
          'This mixes the rise of 50 visits with a rise of 50 per cent.',
        ),
        wrong(
          'nothing',
          'Nothing, because a chart with a cut axis gives false numbers.',
          'The labelled values can still be read correctly. It is the bar heights that mislead.',
        ),
        right(
          'five',
          'Visits rose by 5 per cent.',
          'The rise is 50 on a starting figure of 1,000.',
        ),
      ],
      takeaway: 'Read the axis and the numbers before you trust the shapes.',
    },
  },
  {
    id: 'daily-mind-disagree',
    type: 'change_mind',
    title: 'Where you part company',
    lessonId: 'unresolved-disagreement',
    practiseIn: { format: 'free', topic: 'Should a town rewild its park or keep it mown?' },
    exercise: {
      id: 'unresolved-disagreement-daily-park',
      type: 'write',
      skill: 'reflect',
      prompt:
        'Separate what evidence could settle from what it could not, then say what would move you.',
      stimulus:
        'Two neighbours disagree about letting part of a park grow wild. One talks about insects, the other about children having room to play.',
      checklist: [
        'Do you name at least one factual question?',
        'Do you name at least one question about what matters more?',
        'Do you say what finding would shift your view?',
        'Do you allow that both may be reasoning well?',
      ],
      modelAnswer:
        'How many more insects a wild patch would support, and how much play space is used now, can both be checked. How to weigh wildlife against play cannot be read off those figures. I would favour rewilding unless counts showed the area is in daily use and there is nowhere else nearby to play.',
      modelNote:
        'It does not pretend data will end the disagreement, but still says what would change the verdict.',
      takeaway: 'Find out whether you disagree about the facts, the values or both.',
    },
  },
  {
    id: 'daily-assume-definition',
    type: 'hidden_assumption',
    title: 'Is it a sport?',
    lessonId: 'defining-terms',
    practiseIn: { format: 'oxford', topic: 'This house believes chess is a sport.' },
    exercise: {
      id: 'defining-terms-daily-chess',
      type: 'choice',
      skill: 'find_assumption',
      prompt: 'What does the speaker take for granted?',
      stimulus: 'Chess involves hardly any physical effort, so it cannot be a sport.',
      options: [
        wrong(
          'skill',
          'Chess takes less skill than most sports.',
          'The argument is about physical effort and says nothing about skill.',
        ),
        right(
          'effort',
          'Anything that counts as a sport must involve substantial physical effort.',
          'The argument relies on this definition. Someone who defines sport by organised, skilled competition would reject it.',
        ),
        wrong(
          'enough',
          'Anything involving physical effort is a sport.',
          'This makes effort enough for sport. The argument needs effort to be required.',
        ),
        wrong(
          'none',
          'Chess players do not need any physical fitness in order to play the game well.',
          'This could be false while the argument stands, since being fit helps without being what the game consists of.',
        ),
      ],
      takeaway:
        'Many arguments about whether something counts are really arguments about a definition.',
    },
  },
  {
    id: 'daily-flaw-confirm',
    type: 'reasoning_flaw',
    title: 'Testing the rule',
    lessonId: 'confirmation-bias',
    practiseIn: { format: 'socratic', topic: 'How should we test a belief we hope is true?' },
    exercise: {
      id: 'confirmation-bias-daily-sequence',
      type: 'choice',
      skill: 'find_flaw',
      prompt: 'Which next test could best show that the guess is wrong?',
      stimulus:
        'A friend has a secret rule for number triples and says 2, 4, 6 fits it. You guess the rule is "even numbers going up by two". You may propose one triple and hear whether it fits.',
      options: [
        wrong(
          'eight',
          '8, 10, 12',
          'Your guess predicts a yes, and a yes would also come from many wider rules, such as any rising numbers.',
        ),
        wrong(
          'hundred',
          '100, 102, 104',
          'Larger numbers feel like a tougher test, but your guess and the wider rules still predict the same answer.',
        ),
        right(
          'odd',
          '3, 5, 7',
          'Your guess says no. If the friend says yes, the guess is refuted and you learn that evenness is not required.',
        ),
        wrong(
          'twenty',
          '20, 22, 24',
          'This repeats the same kind of case. Repetition adds confidence without separating your guess from its rivals.',
        ),
      ],
      takeaway: 'Look for the case your belief forbids, not only the cases it allows.',
    },
  },
  {
    id: 'daily-steelman-method',
    type: 'steelman',
    title: 'Handwritten notes',
    lessonId: 'dialectic-and-synthesis',
    practiseIn: { format: 'steelman', topic: 'Should students take notes by hand?' },
    exercise: {
      id: 'dialectic-and-synthesis-daily-notes',
      type: 'write',
      skill: 'steelman',
      prompt:
        'State each side at its strongest, then propose a view that keeps what is right in both.',
      stimulus: 'One person says laptops ruin note-taking. Another says paper is outdated.',
      checklist: [
        'Would each side accept your statement of it?',
        'Does the new view do more than split the difference?',
        'Does it say when each method fits?',
        'Do you note what is still unsettled?',
      ],
      modelAnswer:
        'For paper: writing slowly can force you to choose and rephrase, and there is less to distract you. For laptops: notes can be searched, reorganised and made accessible to people who struggle to write. A synthesis: what helps is processing ideas rather than copying them, so choose the tool that lets you do that in this lesson. Which does so for most people is still an empirical question.',
      modelNote:
        'The synthesis finds what both sides care about and turns a dispute about tools into a question that can be tested.',
      takeaway: 'A synthesis changes the question enough that both insights fit inside it.',
    },
  },
  {
    id: 'daily-corr-match',
    type: 'correlation',
    title: 'Four patterns, four explanations',
    lessonId: 'correlation-and-causation',
    practiseIn: {
      format: 'free',
      topic: 'When are we entitled to say that one thing causes another?',
    },
    exercise: {
      id: 'correlation-and-causation-daily-match',
      type: 'match',
      prompt: 'Match each invented pattern to the most plausible explanation.',
      pairs: [
        {
          id: 'common',
          left: 'Sunglasses sales and wasp stings rise together.',
          right: 'A third factor drives both.',
          why: 'Sunny summer weather brings out both shoppers for sunglasses and wasps.',
        },
        {
          id: 'reverse',
          left: 'Streets with more police patrols report more theft.',
          right: 'The influence probably runs the other way.',
          why: 'Patrols are likely to be sent where theft is already high.',
        },
        {
          id: 'chance',
          left: 'Across six years, one club scored more when a certain song topped the charts.',
          right: 'Coincidence in a very small set of cases.',
          why: 'Six points and a pairing chosen because it matched can easily arise by luck.',
        },
        {
          id: 'direct',
          left: 'Randomly chosen loaves given more yeast rose faster than the rest.',
          right: 'The first thing causes the second.',
          why: 'Random assignment with a controlled change supports a causal reading.',
        },
      ],
      takeaway: 'Cause, reverse cause, common cause and chance can all produce a pattern.',
    },
  },
  {
    id: 'daily-structure-ethos',
    type: 'structure',
    title: 'What is doing the work?',
    lessonId: 'ethos-pathos-logos',
    practiseIn: { format: 'oxford', topic: 'This house would fund music before sport in schools.' },
    exercise: {
      id: 'ethos-pathos-logos-daily-speech',
      type: 'match',
      prompt: 'Match each line from a speech to what it mainly relies on.',
      stimulus: 'A speaker is asking the school to keep its music room.',
      pairs: [
        {
          id: 'ethos',
          left: 'I have run the lunchtime band in that room for three years.',
          right: "Ethos: the speaker's standing",
          why: 'It gives a reason to think the speaker knows the room and can be trusted about it.',
        },
        {
          id: 'pathos',
          left: 'Imagine the first day the corridor is silent where the drums used to be.',
          right: "Pathos: the audience's feelings",
          why: 'It asks listeners to feel the loss.',
        },
        {
          id: 'logos',
          left: 'No other room is soundproofed, so without it lessons next door would be disrupted.',
          right: 'Logos: reasons and evidence',
          why: 'It gives a premise and draws a consequence that can be checked.',
        },
      ],
      takeaway:
        'All three can be legitimate. The test is whether each bears honestly on the question.',
    },
  },
  {
    id: 'daily-rebut-urgency',
    type: 'rebuttal',
    title: 'Last chance',
    lessonId: 'persuasion-and-manipulation',
    practiseIn: {
      format: 'devils_advocate',
      topic: 'Where does persuasion end and manipulation begin?',
    },
    exercise: {
      id: 'persuasion-and-manipulation-daily-offer',
      type: 'write',
      skill: 'rebut',
      prompt: 'Answer this message in a way that takes back your time to think.',
      stimulus:
        'Only two places left and everyone smart has signed up. Decide in the next ten minutes or you will miss out forever.',
      checklist: [
        'Do you identify the pressure being applied?',
        'Do you ask for the information a decision needs?',
        'Do you allow that a real deadline could exist?',
        'Is your reply calm and free of accusation?',
      ],
      modelAnswer:
        'If places really are limited, that is useful to know, but it does not tell me whether the course is good for me. What does it cover, what does it cost and can I cancel? If I cannot find that out before the deadline, I would rather miss it than guess.',
      modelNote:
        'It does not assume the deadline is fake. It refuses to let urgency and flattery stand in for reasons.',
      takeaway:
        'Manipulation tends to work around your judgement. Persuasion gives it something to work on.',
    },
  },
  {
    id: 'daily-evidence-clarity',
    type: 'evidence',
    title: 'Say what you measured',
    lessonId: 'scope-and-qualification',
    practiseIn: {
      format: 'oxford',
      topic: 'This house believes most headlines overstate their evidence.',
    },
    exercise: {
      id: 'scope-and-qualification-daily-headline',
      type: 'choice',
      skill: 'evaluate_evidence',
      prompt: 'Which claim goes as far as the evidence and no further?',
      stimulus:
        'Invented result: in one class of 28, those who did a short quiz each week remembered more on an end-of-term test than they had on a similar test the term before, when there were no quizzes.',
      options: [
        wrong(
          'proves',
          'Weekly quizzes improve memory for all students.',
          'One class cannot support "all", and other things differed between the terms.',
        ),
        right(
          'modest',
          'This class did better in the term with quizzes, which is a reason to test the idea more carefully.',
          'It reports what happened, keeps to this class and does not yet claim the quizzes caused it.',
        ),
        wrong(
          'useless',
          'The result shows nothing at all, since there was no second class.',
          'The lack of a comparison group limits the conclusion, but the result is still a lead worth following.',
        ),
        wrong(
          'cause',
          'Weekly quizzes caused the improvement in this particular class, although they might not have the same effect in others.',
          'Limiting it to one class sounds careful, but the term also brought different material and more practice at the test style.',
        ),
      ],
      takeaway: 'Qualify both how widely a claim applies and how firmly you assert it.',
    },
  },
  {
    id: 'daily-mind-signpost',
    type: 'change_mind',
    title: 'Your own position, signposted',
    lessonId: 'clarity-and-signposting',
    practiseIn: {
      format: 'oxford',
      topic: 'This house would give every student a gardening plot.',
    },
    exercise: {
      id: 'clarity-and-signposting-daily-garden',
      type: 'write',
      skill: 'reflect',
      prompt:
        'In three or four sentences, give your view, your main reason and what would change your mind. Make each part easy to spot.',
      stimulus: 'Proposal: every school should have a vegetable garden.',
      checklist: [
        'Can a reader find your view in the first sentence?',
        'Is your main reason marked as a reason?',
        'Is the thing that would change your mind specific?',
        'Could any sentence be cut without loss?',
      ],
      modelAnswer:
        'I think schools with spare ground should have a garden. My main reason is that growing food teaches patience and biology in a way a worksheet does not. I would change my mind if gardens were mostly left untended after the first year, so that the cost bought very little.',
      modelNote:
        'Each sentence has one job and says which. The view is also narrower than the proposal, and the reason for that is clear.',
      takeaway: 'Tell the reader what each sentence is doing, then let it do only that.',
    },
  },
];
