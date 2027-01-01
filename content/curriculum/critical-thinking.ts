import type { Track } from '../../domain/curriculum.js';

export const track: Track = {
  id: 'critical-thinking',
  title: 'Critical Thinking and Epistemology',
  description:
    'Examine assumptions, notice how judgement goes astray and ask what it takes to know something.',
  lessons: [
    {
      id: 'assumptions-and-first-principles',
      title: 'Assumptions and first principles',
      description:
        'Find what an argument takes for granted, and rebuild a problem from what you can actually support.',
      difficulty: 'introductory',
      minutes: 8,
      objectives: [
        'Spot an unstated assumption that an argument needs',
        'Tell a first principle apart from a habit or a convention',
      ],
      explanation: [
        'An **assumption** is something an argument relies on without arguing for it. Every argument has some, because you cannot defend everything at once. The trouble starts when a doubtful assumption stays hidden, so nobody checks it.',
        'One test is to negate it. Suppose the assumption were false. If the conclusion would then lose its support, the argument needs that assumption. If the argument survives, it was only background.',
        'A **first principle** is a starting point that a line of reasoning does not derive from anything else within that inquiry, such as an axiom in geometry. In everyday problem solving, reasoning from first principles means setting aside how things are usually done and asking what must be true and what you need, then building up from there.',
        'This is not a licence to ignore experience. A custom often exists for a reason you have not thought of yet. The point is to find that reason and check whether it still holds.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'The longer lunch queue',
          text: 'The canteen queue is too long, so we need a second serving counter.',
          analysis:
            'This assumes the delay happens at the counter. If most of the wait is at the single payment terminal, a second counter changes little. Asking where the time actually goes tests the assumption.',
        },
        {
          kind: 'counterexample',
          title: 'Rebuilding that forgets why',
          text: 'Nothing in physics says a recipe must rest dough overnight, so the step can be dropped.',
          analysis:
            'This sounds like first-principles thinking but skips the principle that matters. Resting gives flour time to absorb water and flavour time to develop. Reasoning from basics means finding what the step does before removing it.',
        },
      ],
      exercises: [
        {
          type: 'choice',
          id: 'assumptions-and-first-principles-bus',
          skill: 'find_assumption',
          prompt: 'Which assumption does this argument need?',
          stimulus:
            'Fewer students joined the chess club this year. Therefore students have become less interested in chess.',
          options: [
            {
              id: 'assumptions-and-first-principles-bus-a',
              text: 'Chess is a worthwhile activity that more students at this school ought to try.',
              correct: false,
              why: 'The argument is about how interested students are, not whether they should be. It survives if you think chess is worthless.',
            },
            {
              id: 'assumptions-and-first-principles-bus-b',
              text: 'Joining the club is a good sign of how interested students are in chess.',
              correct: true,
              why: 'Negate it: if membership tracks something else, such as a clash with football practice or a move to online play, the fall in members says little about interest.',
            },
            {
              id: 'assumptions-and-first-principles-bus-c',
              text: "Last year's club was unusually popular.",
              correct: false,
              why: 'This would weaken the argument if true, so the argument certainly does not rely on it.',
            },
            {
              id: 'assumptions-and-first-principles-bus-d',
              text: 'No student has lost interest in any other club.',
              correct: false,
              why: 'Other clubs could rise or fall without affecting the link between members and interest in chess.',
            },
          ],
          takeaway: 'Look for the bridge between what was measured and what was concluded.',
        },
        {
          type: 'choice',
          id: 'assumptions-and-first-principles-library',
          skill: 'multiple_choice',
          prompt: 'Which question best reasons from first principles?',
          stimulus:
            'A town library has always closed at 5 p.m. A new manager is reviewing the opening hours.',
          options: [
            {
              id: 'assumptions-and-first-principles-library-a',
              text: 'What opening hours do libraries keep in towns of a similar size, and how busy are they late on?',
              correct: false,
              why: 'Useful information, but it copies a convention. Those libraries may have inherited the same habit.',
            },
            {
              id: 'assumptions-and-first-principles-library-b',
              text: 'How long has 5 p.m. been the closing time here?',
              correct: false,
              why: 'The age of a custom does not tell you whether it still serves anyone.',
            },
            {
              id: 'assumptions-and-first-principles-library-c',
              text: 'Would staff prefer to keep things as they are?',
              correct: false,
              why: 'Staff preferences are a real constraint to weigh, but this starts from the current arrangement.',
            },
            {
              id: 'assumptions-and-first-principles-library-d',
              text: 'Who needs the library, when are they free, and what does each open hour cost?',
              correct: true,
              why: 'It asks what the hours are for and what limits them, then lets the closing time follow from the answers.',
            },
          ],
          takeaway:
            'Start from the purpose and the real constraints. Comparisons and habits are evidence to weigh afterwards.',
        },
        {
          type: 'write',
          id: 'assumptions-and-first-principles-uniform',
          skill: 'reflect',
          prompt:
            'State two assumptions this argument needs. For each, say what would follow if it were false.',
          stimulus:
            'Our phone app has a five-star rating, so adding it to every classroom will improve learning.',
          checklist: [
            'Each assumption links the rating to the conclusion about learning',
            'You said what happens to the argument if the assumption is false',
            'You did not just restate the premise or the conclusion',
          ],
          modelAnswer:
            'First, that the rating reflects how much people learn from the app. If people rate it highly because it is fun or easy, the rating tells us little about learning. Second, that what works for the people who rated it will work in our classrooms. If they are mostly adults using it by choice, students using it because they must may get much less from it.',
          modelNote:
            "Both assumptions sit in the gap between 'people like it' and 'it will teach our students'. There are others, such as that classroom time spent on it does not displace something better.",
          takeaway: 'An assumption is worth naming when the conclusion would fall without it.',
        },
      ],
      takeaway:
        'Ask what an argument needs to be true, then check those things, not only what it says out loud.',
      prerequisites: ['claims-premises-conclusions'],
      practiseIn: {
        format: 'socratic',
        why: 'Questions one at a time are a good way to uncover what your view takes for granted.',
      },
      relatedThinkerIds: ['socrates'],
      criteria: ['reasoning', 'clarity'],
      reading: [
        {
          title: 'First principle',
          url: 'https://en.wikipedia.org/wiki/First_principle',
          note: 'How the idea is used in philosophy, mathematics and science.',
        },
        {
          title: 'Informal Logic',
          url: 'https://plato.stanford.edu/entries/logic-informal/',
          note: 'Background on analysing everyday arguments, including unstated premises.',
        },
      ],
    },
    {
      id: 'cognitive-biases',
      title: 'Cognitive biases',
      description:
        'Learn how mental shortcuts can tilt judgement in predictable ways, and what helps.',
      difficulty: 'intermediate',
      minutes: 10,
      objectives: [
        'Explain what makes an error a bias and not just a mistake',
        'Recognise anchoring and the availability heuristic',
        'Treat claims about biases as evidence to be weighed',
      ],
      explanation: [
        'A **heuristic** is a mental shortcut that usually gives a good enough answer quickly. A **cognitive bias** is a systematic tendency to err in a particular direction. A random slip is not a bias. A bias pushes many judgements the same way.',
        'With the **availability heuristic**, people judge how common something is by how easily examples come to mind. Vivid or recent events are easy to recall, so they can seem more frequent than they are.',
        'In **anchoring**, a number you have just met pulls your estimate towards it, even when it is a poor guide. It is one of the more reliably reproduced findings in judgement research, though its size varies with the task.',
        "Not every famous finding about the mind has held up. Several striking results on social priming, for example, failed when others repeated the studies. Knowing a bias exists also does not make you immune. Procedures help more: write your estimate before seeing anyone else's, count instead of recalling, and ask what would show you wrong.",
      ],
      examples: [
        {
          kind: 'example',
          title: 'The first price',
          text: 'A second-hand bicycle is listed at 300. The buyer talks it down to 220 and feels pleased, without checking that similar bicycles sell for 150.',
          analysis:
            'The listed price became the anchor. The buyer measured success as distance from it. Looking up comparable prices first would have given a better starting point.',
        },
        {
          kind: 'counterexample',
          title: 'A shortcut that is not an error',
          text: 'A cook sees that milk smells sour and throws it out without testing it.',
          analysis:
            'This is quick judgement from a reliable cue. A heuristic is not a bias just because it is fast. The question is whether it errs in a systematic way in this setting.',
        },
      ],
      exercises: [
        {
          type: 'match',
          id: 'cognitive-biases-which',
          prompt: 'Match each situation to what is most plausibly going on.',
          pairs: [
            {
              id: 'cognitive-biases-which-p1',
              left: 'After a week of news about one dramatic plane incident, Sam rates flying as far more dangerous than before.',
              right: 'Availability: easy recall is standing in for frequency',
              why: 'The vivid, repeated story makes examples easy to bring to mind, while the underlying risk has hardly changed.',
            },
            {
              id: 'cognitive-biases-which-p2',
              left: 'Asked whether a mural took more or less than 900 hours, students then guess much higher than students asked about 40 hours.',
              right: 'Anchoring: an earlier number pulls the estimate',
              why: 'The only difference between the groups is the number mentioned first.',
            },
            {
              id: 'cognitive-biases-which-p3',
              left: 'A gardener who misreads one seed packet plants the beans a week late.',
              right: 'An ordinary one-off mistake, with no sign of a systematic bias',
              why: 'Nothing here suggests a tendency to err in one direction across judgements.',
            },
          ],
          takeaway:
            'Name a bias only when there is a pattern that would push judgement in a particular direction.',
        },
        {
          type: 'choice',
          id: 'cognitive-biases-estimate',
          skill: 'evaluate_evidence',
          prompt: 'Which plan does most to reduce anchoring in this meeting?',
          stimulus: 'A team must estimate how long it will take to repaint a school hall.',
          options: [
            {
              id: 'cognitive-biases-estimate-a',
              text: 'Each person writes an estimate and their reasons before anyone says a number aloud, then they compare.',
              correct: true,
              why: "Nobody's figure can pull the others before they have formed their own. Reasons make the differences discussable.",
            },
            {
              id: 'cognitive-biases-estimate-b',
              text: 'The most experienced painter gives a figure first, and others adjust from it.',
              correct: false,
              why: "Expertise is valuable, but speaking first turns that figure into everyone's anchor.",
            },
            {
              id: 'cognitive-biases-estimate-c',
              text: 'Everyone is reminded that anchoring exists and asked to watch for it carefully while the group discusses the figure.',
              correct: false,
              why: 'Awareness is welcome, but warnings alone tend to leave much of the effect in place.',
            },
            {
              id: 'cognitive-biases-estimate-d',
              text: "The team starts from last month's quicker job and discusses how much to add.",
              correct: false,
              why: 'That makes a different job the anchor, and adjustments from an anchor are often too small.',
            },
          ],
          takeaway: 'Change the procedure, not just your intentions.',
        },
        {
          type: 'choice',
          id: 'cognitive-biases-claim',
          skill: 'find_flaw',
          prompt: 'What is the weakest step here?',
          stimulus:
            'You disagree with me about the route for the school trip. People are biased, and you are a person, so your view can be set aside.',
          options: [
            {
              id: 'cognitive-biases-claim-a',
              text: 'Cognitive biases have never been shown to exist.',
              correct: false,
              why: 'Several are well supported, so this overcorrects.',
            },
            {
              id: 'cognitive-biases-claim-b',
              text: 'The speaker did not name which particular bias they mean, so the charge is too vague to count against any view about the route for the trip.',
              correct: false,
              why: 'Naming one would help, but a label still would not show that this view is wrong.',
            },
            {
              id: 'cognitive-biases-claim-c',
              text: 'Saying that bias is possible does not show this view is mistaken, and the point applies to the speaker too.',
              correct: true,
              why: 'The route still has to be judged on its reasons. A charge that applies to everyone cannot pick out which side is wrong.',
            },
            {
              id: 'cognitive-biases-claim-d',
              text: 'School trips are too minor for biases to matter.',
              correct: false,
              why: 'Bias can affect small decisions as much as large ones. The problem is the logic, not the stakes.',
            },
          ],
          takeaway:
            'A bias label is a reason to check an argument, never a substitute for checking it.',
        },
      ],
      takeaway: 'Biases are patterns, not insults. Use them to improve your own procedures first.',
      prerequisites: [],
      practiseIn: {
        format: 'free',
        why: 'Try stating your own estimate and reasons before you read the reply, then notice what moves you.',
      },
      relatedThinkerIds: [],
      criteria: ['calibration', 'reasoning'],
      reading: [
        {
          title: 'Cognitive bias',
          url: 'https://en.wikipedia.org/wiki/Cognitive_bias',
          note: 'An overview with many examples. Treat the long lists with some care.',
        },
        {
          title: 'Anchoring effect',
          url: 'https://en.wikipedia.org/wiki/Anchoring_effect',
          note: 'The evidence and proposed explanations.',
        },
        {
          title: 'Replication crisis',
          url: 'https://en.wikipedia.org/wiki/Replication_crisis',
          note: 'Why some well-known findings did not survive repetition.',
        },
      ],
    },
    {
      id: 'confirmation-bias',
      title: 'Confirmation bias and motivated reasoning',
      description:
        'Notice when you search for support instead of for the truth, and build tests that could prove you wrong.',
      difficulty: 'intermediate',
      minutes: 9,
      objectives: [
        'Describe confirmation bias and motivated reasoning',
        'Choose tests that could show a belief to be false',
      ],
      explanation: [
        '**Confirmation bias** is the tendency to search for, interpret and remember information in ways that support what you already believe. It needs no dishonesty. It can happen while you feel careful and fair.',
        '**Motivated reasoning** is reasoning steered by what you want to be true. The sign is often unequal standards: welcome news is accepted at once, while unwelcome news is examined for any possible flaw.',
        'The remedy is to look where your belief could fail. Ask what you would expect to see if you were wrong, then go and look. Ask too whether you would accept this same evidence if it pointed the other way.',
        'Wanting a conclusion does not make it false. Motivation explains why you should check more carefully, not what the check will find.',
      ],
      examples: [
        {
          kind: 'example',
          title: 'Two verdicts on one method',
          text: 'Noor believes a new revision method works. A friend who used it did well, and Noor calls that proof. Another friend used it and did badly, and Noor says they probably did it wrong.',
          analysis:
            'The same kind of evidence gets two standards. To be fair, Noor should decide in advance what counts as using the method properly, then count every result.',
        },
        {
          kind: 'counterexample',
          title: 'Careful doubt',
          text: 'A surprising measurement contradicts hundreds of earlier ones, so a student checks the thermometer before believing it.',
          analysis:
            'Extra scrutiny for a result that clashes with strong existing evidence is reasonable. It becomes motivated reasoning when the scrutiny follows your wishes and not the weight of evidence.',
        },
      ],
      exercises: [
        {
          type: 'choice',
          id: 'confirmation-bias-tickets',
          skill: 'multiple_choice',
          prompt: 'Which two tickets must you turn over to find out whether the rule is broken?',
          stimulus:
            'Rule: if a ticket is marked VIP on the front, it has a gold stripe on the back. Four tickets lie on a table showing: VIP, Standard, gold stripe, no stripe.',
          options: [
            {
              id: 'confirmation-bias-tickets-a',
              text: 'VIP and gold stripe',
              correct: false,
              why: 'The tempting choice. The gold-stripe ticket cannot break the rule whatever its front says, because the rule does not say only VIP tickets have stripes.',
            },
            {
              id: 'confirmation-bias-tickets-b',
              text: 'VIP only',
              correct: false,
              why: 'Right as far as it goes, but a ticket with no stripe might say VIP on the front, which would break the rule.',
            },
            {
              id: 'confirmation-bias-tickets-c',
              text: 'VIP and no stripe',
              correct: true,
              why: 'Only a VIP ticket without a stripe breaks the rule, and these are the two tickets that could turn out to be one.',
            },
            {
              id: 'confirmation-bias-tickets-d',
              text: 'Gold stripe and no stripe',
              correct: false,
              why: 'The gold-stripe ticket is irrelevant, and this skips the ticket you know is VIP.',
            },
          ],
          takeaway:
            'To test a rule, look for the case that would break it. This puzzle is a version of the Wason selection task, where many people pick the confirming case instead.',
        },
        {
          type: 'choice',
          id: 'confirmation-bias-coach',
          skill: 'evaluate_evidence',
          prompt: 'Which check would best test the belief?',
          stimulus: 'A coach believes the team plays better after a pre-match playlist.',
          options: [
            {
              id: 'confirmation-bias-coach-a',
              text: 'List the ten best matches of the season, find out from the players whether the playlist was played before each one, and count how often it was.',
              correct: false,
              why: 'This starts from successes. If the playlist is nearly always played, it will precede good matches whether or not it helps.',
            },
            {
              id: 'confirmation-bias-coach-b',
              text: 'Decide by coin toss before each match whether to play it, and record every result by the same measure.',
              correct: true,
              why: 'Chance, not mood or hope, decides which matches get the playlist, and results that go against the belief are counted too.',
            },
            {
              id: 'confirmation-bias-coach-c',
              text: 'Ask the players whether the playlist makes them feel ready.',
              correct: false,
              why: 'This measures a feeling, and players who expect it to help are likely to say it does.',
            },
            {
              id: 'confirmation-bias-coach-d',
              text: 'Play it before the important matches and compare those with the rest.',
              correct: false,
              why: 'Important matches differ in opponents, effort and crowd, so any difference has many possible causes.',
            },
          ],
          takeaway: 'A good test can come out against you.',
        },
        {
          type: 'write',
          id: 'confirmation-bias-fair',
          skill: 'rewrite',
          prompt: 'Rewrite this so that both pieces of evidence are held to the same standard.',
          stimulus:
            'I want the later school start to work. The survey showing students like it is clearly reliable. The attendance figures showing no change are from only one term, so they mean nothing.',
          checklist: [
            'Both sources get a stated strength and a stated limit',
            'One term of data is treated as limited, not as worthless',
            'You say what further evidence would change your view',
            'The survey is not asked to show more than liking',
          ],
          modelAnswer:
            'The survey tells us students like the later start, though not whether they attend or learn more, and it may over-represent those with strong views. The attendance figures show no change so far. One term is short, so this is weak evidence rather than none. I would expect a rise over a full year if the change helps attendance, and if there is none I should lower my confidence.',
          modelNote:
            'The rewrite lets the unwelcome figures count a little and names in advance what would count against the hope.',
          takeaway:
            'Ask whether you would judge the evidence the same way if it favoured the other side.',
        },
      ],
      takeaway: 'Before collecting support, say what would count against you.',
      prerequisites: ['cognitive-biases'],
      practiseIn: {
        format: 'devils_advocate',
        why: 'Defending a view against the best case on the other side forces you to meet evidence you might not seek out.',
      },
      relatedThinkerIds: ['darwin'],
      criteria: ['fairness', 'evidence', 'calibration'],
      reading: [
        {
          title: 'Confirmation bias',
          url: 'https://en.wikipedia.org/wiki/Confirmation_bias',
          note: 'The forms it takes and the research behind them.',
        },
        {
          title: 'Motivated reasoning',
          url: 'https://en.wikipedia.org/wiki/Motivated_reasoning',
          note: 'How goals shape the way evidence is processed.',
        },
        {
          title: 'Wason selection task',
          url: 'https://en.wikipedia.org/wiki/Wason_selection_task',
          note: 'The card puzzle, and why wording changes how people do on it.',
        },
      ],
    },
    {
      id: 'falsifiability-and-uncertainty',
      title: 'Falsifiability and uncertainty',
      description:
        'Ask what a claim rules out, and say how sure you are without pretending to certainty or giving up.',
      difficulty: 'intermediate',
      minutes: 9,
      objectives: [
        'Decide whether a claim rules out any possible observation',
        'Express confidence in proportion to the evidence',
      ],
      explanation: [
        "A claim is **falsifiable** if some possible observation would conflict with it. 'This bridge can carry 10 tonnes' is falsifiable. Falsifiable does not mean false. It means the claim takes a risk.",
        'The philosopher Karl Popper proposed falsifiability as what separates scientific theories from others. As a complete account this is disputed. A test usually relies on extra assumptions, about the instruments for instance, so a failed prediction may point to one of those. Claims about chances are also not refuted by a single result. Unfalsifiable statements are not automatically meaningless or worthless.',
        'Still, the question is useful. If no conceivable observation could count against a claim about the world, observations cannot be what supports it.',
        "Uncertainty comes in degrees. 'Probably', 'in most cases' and 'I do not know yet' say different things. Good reasoners move their confidence as evidence arrives, and say what would move it.",
      ],
      examples: [
        {
          kind: 'example',
          title: 'A forecast that takes a risk',
          text: 'The café owner says: if we move the bakery display to the door, weekday pastry sales will rise within a month.',
          analysis:
            'Sales could stay flat or fall, so the claim can be checked. A failure might also be explained by a rainy month, which is a reason to compare carefully, not to abandon testing.',
        },
        {
          kind: 'counterexample',
          title: 'A claim that cannot lose',
          text: 'This charm brings luck. When good things happen, it is working. When bad things happen, it is preventing worse.',
          analysis:
            'Every outcome is counted as support, so no outcome can count against it. The apparent success of the charm tells us nothing.',
        },
      ],
      exercises: [
        {
          type: 'choice',
          id: 'falsifiability-and-uncertainty-risk',
          skill: 'multiple_choice',
          prompt: 'Which claim is falsifiable?',
          options: [
            {
              id: 'falsifiability-and-uncertainty-risk-a',
              text: 'Every plant of this variety kept below freezing overnight will show leaf damage.',
              correct: true,
              why: 'One undamaged plant after a freezing night would conflict with it, so it could turn out to be wrong. It may well be wrong, and that is compatible with being falsifiable.',
            },
            {
              id: 'falsifiability-and-uncertainty-risk-b',
              text: 'This plant will either flower at some point during this coming year, or it will get through the year without flowering.',
              correct: false,
              why: 'This is true whatever happens, so nothing could conflict with it.',
            },
            {
              id: 'falsifiability-and-uncertainty-risk-c',
              text: 'Plants thrive when conditions are truly right for them.',
              correct: false,
              why: "If a plant fails, one can always say conditions were not truly right. Unless 'right' is defined independently, nothing is ruled out.",
            },
            {
              id: 'falsifiability-and-uncertainty-risk-d',
              text: 'A beautiful garden is better than a productive one.',
              correct: false,
              why: 'This is a judgement of value. It can be argued about, but no observation alone settles it.',
            },
          ],
          takeaway: 'Ask what would have to happen for the claim to be wrong.',
        },
        {
          type: 'choice',
          id: 'falsifiability-and-uncertainty-calib',
          skill: 'evaluate_evidence',
          prompt: 'Which conclusion matches the evidence best?',
          stimulus: 'A new glue held in all 6 trials a student ran at room temperature.',
          options: [
            {
              id: 'falsifiability-and-uncertainty-calib-a',
              text: 'The glue will not fail.',
              correct: false,
              why: 'Six successes cannot support a promise about every use, least of all in conditions that were not tried.',
            },
            {
              id: 'falsifiability-and-uncertainty-calib-b',
              text: 'Nothing can be concluded, since 6 trials are not proof.',
              correct: false,
              why: 'Demanding proof throws away real information. The trials count for something.',
            },
            {
              id: 'falsifiability-and-uncertainty-calib-c',
              text: 'Since it never failed in any of the trials, the glue is very likely to hold just as well in strong heat and hard frost, and on other materials.',
              correct: false,
              why: 'Temperature often affects adhesives, and none of the trials varied it.',
            },
            {
              id: 'falsifiability-and-uncertainty-calib-d',
              text: 'It has held reliably so far at room temperature, and more trials and other conditions would show how far that goes.',
              correct: true,
              why: 'It reports what was seen, limits the claim to where it was tested and says what would change the picture.',
            },
          ],
          takeaway: 'Between certainty and silence there is a wide range of honest statements.',
        },
        {
          type: 'write',
          id: 'falsifiability-and-uncertainty-sharpen',
          skill: 'rewrite',
          prompt: 'Turn this into a claim that could be shown wrong.',
          stimulus: 'Music helps you study.',
          checklist: [
            'Says what kind of music or which learners',
            'Says what is measured and compared with what',
            'Makes clear which result would count against it',
          ],
          modelAnswer:
            'Students who revise vocabulary with instrumental music will recall more words the next day than the same students do after revising a similar list in quiet. If they recall the same number or fewer, the claim fails for this task.',
          modelNote:
            'The new claim is narrower, which is the price of being testable. A result either way would not settle the matter for all music and all studying.',
          takeaway: 'A sharper claim says less and can be checked more.',
        },
      ],
      takeaway: 'Say what would prove you wrong, and how confident you are now.',
      prerequisites: ['assumptions-and-first-principles'],
      practiseIn: {
        format: 'socratic',
        why: 'Being asked what would change your mind is a direct test of whether your claim rules anything out.',
      },
      relatedThinkerIds: ['einstein', 'feynman'],
      criteria: ['calibration', 'evidence', 'clarity'],
      reading: [
        {
          title: 'Karl Popper',
          url: 'https://plato.stanford.edu/entries/popper/',
          note: "Popper's account of falsification and the main criticisms.",
        },
        {
          title: 'Science and Pseudo-Science',
          url: 'https://plato.stanford.edu/entries/pseudo-science/',
          note: 'Why drawing the line is harder than one test suggests.',
        },
        {
          title: 'Falsifiability',
          url: 'https://en.wikipedia.org/wiki/Falsifiability',
          note: 'A longer overview with examples.',
        },
      ],
    },
    {
      id: 'knowledge-and-justification',
      title: 'Knowledge and justification',
      description:
        'What it takes to know something, why a lucky true belief falls short, and where philosophers still disagree.',
      difficulty: 'advanced',
      minutes: 10,
      objectives: [
        'Separate truth, belief and justification',
        'Explain why Gettier cases trouble the traditional analysis',
      ],
      explanation: [
        'To have a **justification** for a belief is to have something that makes it reasonable to hold, such as observation, memory, sound inference or reliable testimony. A belief can be justified and still false.',
        'A traditional analysis says that knowledge is justified true belief. You know something when you believe it, it is true and you are justified in believing it. Each condition rules something out: you cannot know what is false, and a lucky guess is not knowledge.',
        'In 1963 Edmund Gettier described cases where all three conditions hold but the truth is reached by luck, so that it seems wrong to call it knowledge. Philosophers have proposed extra conditions and different analyses. There is no agreed solution.',
        "This does not mean nothing can be known. People use the word 'know' well without a finished definition. For argument, the practical question is usually: what is my reason, and would that reason still hold if things were otherwise?",
      ],
      examples: [
        {
          kind: 'example',
          title: 'The frozen scoreboard',
          text: 'Ade looks at the scoreboard, which reads 2-1, and believes the home side is ahead by one. The board froze ten minutes ago. Since then each side has scored once, so the score is 3-2.',
          analysis:
            "Ade's belief that the home side leads by one is true and reasonably based on the board. But it is right by luck. Many people judge that Ade does not know it, which is the shape of a Gettier case.",
        },
        {
          kind: 'counterexample',
          title: 'A justified belief that is false',
          text: 'Lin reads the printed timetable and believes the museum opens at 10. It was changed to 11 this morning.',
          analysis:
            'Lin was reasonable to believe it but did not know it, because it was false. No Gettier puzzle is needed here.',
        },
      ],
      exercises: [
        {
          type: 'match',
          id: 'knowledge-and-justification-cases',
          prompt: 'Match each case to the best description.',
          pairs: [
            {
              id: 'knowledge-and-justification-cases-p1',
              left: 'Rui is sure a coin will land heads because it just feels right, and it does.',
              right: 'True belief without good justification',
              why: 'The guess came out right, but nothing made it reasonable beforehand.',
            },
            {
              id: 'knowledge-and-justification-cases-p2',
              left: 'A nurse reads a dose from an up-to-date chart that, through one rare copying error, is wrong.',
              right: 'Justified belief that is false',
              why: 'The source was reasonable to trust, yet the belief does not match the facts.',
            },
            {
              id: 'knowledge-and-justification-cases-p3',
              left: "Mei hears what sounds like her own phone and believes her phone is ringing. The sound is someone else's, and hers is ringing silently in her bag.",
              right: 'Justified true belief that is true by luck',
              why: 'She has a good reason and is right, but the reason is not connected to what makes her right.',
            },
            {
              id: 'knowledge-and-justification-cases-p4',
              left: 'Tom counts the chairs twice in good light and concludes there are 30, which there are.',
              right: 'Justified true belief with no obvious luck',
              why: 'This is the ordinary sort of case we would call knowledge.',
            },
          ],
          takeaway:
            'Truth and justification can come apart in either direction, and can even meet by accident.',
        },
        {
          type: 'choice',
          id: 'knowledge-and-justification-testimony',
          skill: 'evaluate_evidence',
          prompt: 'Who has the best justification for believing the mushroom is safe to eat?',
          options: [
            {
              id: 'knowledge-and-justification-testimony-a',
              text: 'Ana, who feels very confident that it is safe.',
              correct: false,
              why: 'Confidence is a state of mind, not a reason. It can be high with nothing behind it.',
            },
            {
              id: 'knowledge-and-justification-testimony-b',
              text: 'Ben, who has eaten several similar-looking mushrooms from the same patch of woodland over the years and has always been fine.',
              correct: false,
              why: 'Some evidence, but similar-looking species can differ, and safe past meals say little about this particular specimen.',
            },
            {
              id: 'knowledge-and-justification-testimony-c',
              text: 'Cal, who had a trained identifier examine this specimen and say which features settled it.',
              correct: true,
              why: 'The judgement comes from someone with relevant skill, concerns this very mushroom and rests on checkable features. It could still be wrong, but it is the strongest reason offered.',
            },
            {
              id: 'knowledge-and-justification-testimony-d',
              text: 'Dee, who found a popular post saying mushrooms from that wood are safe.',
              correct: false,
              why: 'Popularity does not show reliability, and a claim about a whole wood says little about one specimen.',
            },
          ],
          takeaway:
            'Relying on testimony can be well justified when you have reason to think the source is able and in a position to know.',
        },
        {
          type: 'write',
          id: 'knowledge-and-justification-why',
          skill: 'reflect',
          prompt:
            'Choose something you would say you know but have not checked yourself. Give your justification and one way it could fail.',
          checklist: [
            'The belief is stated precisely',
            'The reason is more than how sure you feel',
            'The way it could fail is realistic',
            'You say whether that possibility should lower your confidence, and why',
          ],
          modelAnswer:
            "I know that my town's river floods some springs. My reasons are local records I have seen quoted and neighbours who describe it in matching detail. It could fail if the accounts all trace back to one mistaken story. That seems unlikely because I have also seen old water marks on the mill wall, so my confidence stays high.",
          modelNote:
            'Most of what anyone knows rests partly on others. A good answer names that reliance and says why it is reasonable.',
          takeaway: 'Justification is something you can show and others can examine.',
        },
      ],
      takeaway: 'A true belief is not yet knowledge. Ask how you come to be right.',
      prerequisites: ['falsifiability-and-uncertainty'],
      practiseIn: {
        format: 'socratic',
        why: 'Follow-up questions about how you know something show where your reasons run out.',
      },
      relatedThinkerIds: ['plato', 'socrates', 'kant'],
      criteria: ['reasoning', 'calibration'],
      reading: [
        {
          title: 'The Analysis of Knowledge',
          url: 'https://plato.stanford.edu/entries/knowledge-analysis/',
          note: 'The traditional analysis, Gettier and later proposals.',
        },
        {
          title: 'Epistemology',
          url: 'https://plato.stanford.edu/entries/epistemology/',
          note: 'A map of the wider subject.',
        },
        {
          title: 'Gettier problem',
          url: 'https://en.wikipedia.org/wiki/Gettier_problem',
          note: 'A gentler introduction with cases.',
        },
      ],
    },
  ],
};
