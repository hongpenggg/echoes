import type { FallacyEntry } from '../../domain/curriculum.js';

/**
 * A label names a way an argument can fail. It does not show that this argument
 * fails that way, so each entry pairs the textbook case with a near miss and
 * with judgement calls where the label should be withheld.
 */
export const FALLACIES: readonly FallacyEntry[] = [
  {
    id: 'ad-hominem',
    name: 'Ad hominem',
    alsoKnownAs: ['Argument against the person'],
    family: 'relevance',
    definition:
      'Rejecting a claim or argument by attacking the person who offers it, when the attack has no bearing on whether the claim is true or the argument is good.',
    whyItFails:
      'An argument stands or falls on its premises and on how they connect to the conclusion. A rude, biased or unpopular speaker can still offer a sound one.',
    example: {
      text: "Rafi says the new timetable leaves too little time for lunch. Ignore that. Rafi can't even manage to hand homework in on time.",
      analysis:
        "Rafi's homework has nothing to do with how long lunch is. The length of lunch can be checked directly, and the reply never looks.",
    },
    lookalike: {
      text: 'The only evidence that the window was already broken is what Dev told us, and Dev has given three different accounts of that afternoon. We should not rely on the claim without something else to back it.',
      analysis:
        "Here the claim rests on Dev's word, so Dev's reliability is exactly what matters. The speaker concludes only that the testimony is weak, not that the window was intact.",
    },
    howToRespond:
      'Ask what the remark about the person changes about the claim. If the argument can be checked without trusting them, bring the conversation back to it.',
    practice: [
      {
        id: 'ad-hominem-1',
        text: "Of course the canteen manager argues that vending machines should go. The manager's budget depends on us buying lunch, so the argument is worthless.",
        span: 'so the argument is worthless',
        verdict: 'applies',
        explanation:
          'A financial interest is a fair reason to check the argument carefully. It is not enough to dismiss it, because the reasons offered may still be good ones.',
      },
      {
        id: 'ad-hominem-2',
        text: "The witness says the cyclist ran the red light, but the same witness has twice admitted inventing accidents to claim insurance. The witness's word alone should not settle this.",
        span: "The witness's word alone should not settle this",
        verdict: 'not_applicable',
        explanation:
          'The case depends on whether the witness is truthful, and a record of lying about accidents bears directly on that. This is relevant character evidence. It would become ad hominem if it were used to reject camera footage the witness happened to mention.',
      },
      {
        id: 'ad-hominem-3',
        text: 'The coach who wrote this training plan has never played the sport at a high level, so I have my doubts about it.',
        span: 'so I have my doubts about it',
        verdict: 'uncertain',
        explanation:
          'Playing experience and coaching knowledge are different things, which makes the remark weak. Still, it may bear a little on how much to take on trust. It turns into ad hominem if the doubt replaces any look at the plan itself.',
      },
    ],
  },
  {
    id: 'straw-man',
    name: 'Straw man',
    alsoKnownAs: [],
    family: 'relevance',
    definition:
      'Answering a weaker or distorted version of a position in place of the one actually held, then treating the original as refuted.',
    whyItFails: 'Defeating a claim nobody made leaves the real claim where it was.',
    example: {
      text: 'Lena: We should close the high street to cars on Saturdays. Omar: So you want nobody ever to drive into town again? That would ruin every shop.',
      analysis:
        "Lena's proposal covers one street on one day. Omar replaces it with a total ban, which is much easier to attack.",
    },
    lookalike: {
      text: 'You say phones should be banned in every lesson. Do I have that right, including lessons where we use them to record experiments? If so, here is the problem I see.',
      analysis:
        "Drawing out an awkward consequence of someone's actual claim is fair, especially after checking that you have it right.",
    },
    howToRespond:
      'Restate your claim in one precise sentence, say how it differs from the version being attacked, and ask for a reply to yours.',
    practice: [
      {
        id: 'straw-man-1',
        text: 'My brother says we could cook at home a bit more often. Apparently he thinks ordering food even once is a crime.',
        span: 'he thinks ordering food even once is a crime',
        verdict: 'applies',
        explanation:
          '"A bit more often" has been turned into a total prohibition that the brother did not suggest.',
      },
      {
        id: 'straw-man-2',
        text: 'You said no new building should ever be taller than the church tower. That would also rule out the hospital extension you supported last week, so do you want an exception?',
        span: 'That would also rule out the hospital extension you supported last week',
        verdict: 'not_applicable',
        explanation:
          'The rule is quoted as stated, including "ever". Showing that it has a consequence its author may not accept is a legitimate test of it.',
      },
      {
        id: 'straw-man-3',
        text: 'So your view is basically that exams should go.',
        span: 'basically that exams should go',
        verdict: 'uncertain',
        explanation:
          'Without knowing what was said before, this could be a fair summary or a distortion. If the other person argued for fewer exams, it misstates them. Ask before you label it.',
      },
    ],
  },
  {
    id: 'false-dichotomy',
    name: 'False dichotomy',
    alsoKnownAs: ['False dilemma', 'Either-or fallacy'],
    family: 'structure',
    definition:
      'Arguing as though only a limited set of options exists, usually two, when there are others that have not been ruled out.',
    whyItFails:
      'Eliminating one option supports the other only if those are the only possibilities. The argument can be valid in form and still rest on a false "either-or" premise.',
    example: {
      text: 'Either we cancel the school play or we accept that everyone will fail their exams.',
      analysis:
        'Shorter rehearsals, a later date or a smaller production are all open. The two outcomes offered do not cover the possibilities.',
    },
    lookalike: {
      text: 'The switch in this circuit is either open or closed. The lamp is off although the bulb and battery test fine, so we should check whether the switch is open.',
      analysis:
        'For an ordinary working switch these really are the two states. A dichotomy is no fault when the options cover the ground.',
    },
    howToRespond:
      'Name a third option, or ask why the ones offered are supposed to be the only ones.',
    practice: [
      {
        id: 'false-dichotomy-1',
        text: 'The bridge can be repaired or it can be replaced. The engineers have shown that repair cannot make it safe, and leaving an unsafe bridge open is not permitted, so it must be replaced or closed.',
        span: 'so it must be replaced or closed',
        verdict: 'not_applicable',
        explanation:
          'The argument adds closure as a further possibility and gives reasons for removing the others. The remaining options follow from what was shown.',
      },
      {
        id: 'false-dichotomy-2',
        text: 'You are either with this club or against it, and you voted against the new kit.',
        span: 'either with this club or against it',
        verdict: 'applies',
        explanation:
          'A member can support the club and dislike one proposal. The either-or leaves out the most ordinary position.',
      },
      {
        id: 'false-dichotomy-3',
        text: 'By Friday we have to choose: the museum trip or the theatre trip.',
        span: 'we have to choose: the museum trip or the theatre trip',
        verdict: 'uncertain',
        explanation:
          'If the budget and the calendar allow exactly those two, this is just a description of the choice. If other trips were never considered, or doing neither is possible, it narrows things unfairly.',
      },
    ],
  },
  {
    id: 'appeal-to-authority',
    name: 'Appeal to authority',
    alsoKnownAs: ['Argumentum ad verecundiam'],
    family: 'evidence',
    definition:
      "Treating someone's say-so as settling a question when their standing gives no good reason to trust them on it, or when it is used to shut out evidence that ought to be weighed.",
    whyItFails:
      'Expert testimony is real evidence when the expert knows the field, the question falls within it, and informed people broadly agree. Fame, rank or skill in another area do not carry over.',
    example: {
      text: 'This diet must work. A gold-medal swimmer says so.',
      analysis:
        'Swimming fast is not knowledge of nutrition. The medal explains why people listen, not why the claim should be true.',
    },
    lookalike: {
      text: 'The structural engineer who inspected the roof says the beam is cracked and should not bear weight. We are not engineers, so we should keep people out until it is repaired.',
      analysis:
        'The engineer is qualified, has examined this beam and speaks within their field. Relying on that is reasonable, though new evidence could still overturn it.',
    },
    howToRespond:
      'Ask what the authority knows about this particular question, whether others in the field agree, and what evidence the view rests on.',
    practice: [
      {
        id: 'appeal-to-authority-1',
        text: 'Our headteacher has a doctorate in medieval history, so when the headteacher says the new wifi poses no health risk, that ends the matter.',
        span: 'has a doctorate in medieval history',
        verdict: 'applies',
        explanation:
          'The qualification is real but in an unrelated field. The conclusion may well be true; this is not a good reason for it.',
      },
      {
        id: 'appeal-to-authority-2',
        text: 'The pharmacist told me these two medicines should not be taken together, so I am not going to take them together until I have checked with my doctor.',
        span: 'The pharmacist told me these two medicines should not be taken together',
        verdict: 'not_applicable',
        explanation:
          "Interactions between medicines are squarely within a pharmacist's training, and the action taken is cautious and open to further advice.",
      },
      {
        id: 'appeal-to-authority-3',
        text: 'A professor of economics says the town should build a tram line, so it should.',
        span: 'so it should',
        verdict: 'uncertain',
        explanation:
          'Economics bears on the question, but we do not know whether this professor has studied transport or this town, and specialists often disagree about such choices. It is some evidence, not a settlement.',
      },
    ],
  },
  {
    id: 'slippery-slope',
    name: 'Slippery slope',
    alsoKnownAs: ['Domino fallacy'],
    family: 'evidence',
    definition:
      'Claiming that a first step will lead through a chain of events to an extreme result, without giving adequate reason to think each link will hold.',
    whyItFails:
      'A chain is no more likely than its weakest link, and several uncertain links together make the end result less likely than any one of them.',
    example: {
      text: 'If we let pupils wear trainers, next it will be pyjamas, then nobody will bother getting up, and the school will close.',
      analysis:
        'No reason is given why any step would follow, and a school can stop at whichever line it chooses.',
    },
    lookalike: {
      text: 'If we remove the otters from this river, the crayfish they eat are likely to multiply. Crayfish burrow into banks, so erosion would probably increase. We should monitor both before deciding.',
      analysis:
        'Each link has a stated mechanism, the wording is "likely" and "probably", and the speaker proposes checking. A justified causal chain is not a fallacy.',
    },
    howToRespond:
      'Take the links one at a time. Ask what makes each follow from the one before and what could stop it.',
    practice: [
      {
        id: 'slippery-slope-1',
        text: 'If you skip one violin practice, you will skip the next, then you will quit, and you will regret it for the rest of your life.',
        span: 'you will skip the next, then you will quit',
        verdict: 'applies',
        explanation:
          'Each step is stated as certain, with nothing to show why one missed practice should produce the next.',
      },
      {
        id: 'slippery-slope-2',
        text: 'Each time the kitchen leaves stock to cool overnight, bacteria can multiply. Boiling may not destroy every toxin they leave, so the habit could eventually make someone ill.',
        span: 'so the habit could eventually make someone ill',
        verdict: 'not_applicable',
        explanation:
          'The chain has known mechanisms and claims only that illness could result. There are several steps, but none is a leap.',
      },
      {
        id: 'slippery-slope-3',
        text: 'If the council charges for parking here, shoppers will go elsewhere and the shops will close.',
        span: 'shoppers will go elsewhere and the shops will close',
        verdict: 'uncertain',
        explanation:
          'This could happen, and it depends on the price, the alternatives and how busy the shops are. As stated it is too confident, but it would be a reasonable argument if those things were shown.',
      },
    ],
  },
  {
    id: 'circular-reasoning',
    name: 'Circular reasoning',
    alsoKnownAs: ['Begging the question', 'Petitio principii'],
    family: 'structure',
    definition:
      'Supporting a conclusion with a premise that already assumes it, often in different words, so that only someone who accepts the conclusion has reason to accept the premise.',
    whyItFails:
      'A circular argument can be perfectly valid, since a statement does follow from itself. It simply gives a doubter no new reason to believe it.',
    example: {
      text: 'This book is the most reliable guide to mushrooms, because it says so in the introduction and a guide that reliable would not mislead us.',
      analysis: "The book's reliability is the question, and the only support assumes the answer.",
    },
    lookalike: {
      text: 'Every square is a rectangle, because a square has four right angles and four right angles are all a rectangle needs.',
      analysis:
        'The conclusion is contained in the definitions, as in any deduction, but the premises can be understood and checked without already accepting it. That is explanation, not circling.',
    },
    howToRespond:
      'Ask what reason someone who doubted the conclusion would have to accept the premise.',
    practice: [
      {
        id: 'circular-reasoning-1',
        text: 'Honesty is always the right policy, because it is never right to be dishonest.',
        span: 'because it is never right to be dishonest',
        verdict: 'applies',
        explanation: 'The reason restates the conclusion with the words turned round.',
      },
      {
        id: 'circular-reasoning-2',
        text: 'The referee is fair, because I compared forty of her decisions with the video and found her errors split evenly between the two teams.',
        span: 'I compared forty of her decisions with the video',
        verdict: 'not_applicable',
        explanation:
          'The support is independent of the conclusion. You could doubt the referee and still check the video. Whether forty decisions is enough is a different question.',
      },
      {
        id: 'circular-reasoning-3',
        text: 'I trust my memory. I remember it serving me well many times.',
        span: 'I remember it serving me well',
        verdict: 'uncertain',
        explanation:
          'Using memory to vouch for memory looks circular. Philosophers disagree about whether every basic faculty must be supported this way and how much that matters. If there are outside checks, such as notes that matched, cite those instead.',
      },
    ],
  },
  {
    id: 'red-herring',
    name: 'Red herring',
    alsoKnownAs: ['Irrelevant diversion'],
    family: 'relevance',
    definition:
      'Bringing in a side issue that draws attention away from the question and is then treated as if it answered it.',
    whyItFails:
      'The new point may be true and important while having no bearing on what was being decided.',
    example: {
      text: 'You asked why the science lab has no working burners. Well, have you seen how good our sports results have been this year?',
      analysis: 'The sports results may be excellent. They tell us nothing about the burners.',
    },
    lookalike: {
      text: 'Before we decide which paint to buy for the hall, we should settle whether the damp is fixed. If it is not, no paint will last.',
      analysis:
        'The topic changes, but the speaker explains why the new question has to be answered first.',
    },
    howToRespond:
      'Acknowledge the new point if it deserves it, then ask how it bears on the original question.',
    practice: [
      {
        id: 'red-herring-1',
        text: 'Yes, the app collects location data without asking. But think how many people work hard to build these apps.',
        span: 'how many people work hard to build these apps',
        verdict: 'applies',
        explanation:
          "The developers' effort does not bear on whether collecting the data without asking is acceptable.",
      },
      {
        id: 'red-herring-2',
        text: 'You want to know whether the new pitch will flood. That depends on the drains under the car park, so let me tell you about those.',
        span: 'That depends on the drains under the car park',
        verdict: 'not_applicable',
        explanation:
          'It sounds like a detour, but a stated connection makes the drains relevant. It would become a diversion only if the speaker never came back to the pitch.',
      },
      {
        id: 'red-herring-3',
        text: 'Before we discuss the late buses, remember that fares have not risen in four years.',
        span: 'fares have not risen in four years',
        verdict: 'uncertain',
        explanation:
          'If the next step is that frozen fares have left no money for drivers, this is relevant. If it is offered as a reason not to mind the lateness, it diverts. Wait to see how it is used.',
      },
    ],
  },
  {
    id: 'appeal-to-emotion',
    name: 'Appeal to emotion',
    alsoKnownAs: ['Argumentum ad passiones'],
    family: 'relevance',
    definition:
      'Using a feeling in place of a reason, so that fear, pity, pride or anger is asked to support a claim it has no bearing on.',
    whyItFails:
      'How strongly a claim makes us feel does not show that it is true. Emotion is not itself the fault: a feeling that responds to the relevant facts can rightly bear on what we should do.',
    example: {
      text: 'Think how heartbroken I will be if my essay gets a low mark. That is why it deserves a high one.',
      analysis:
        "The writer's disappointment says nothing about the quality of the essay, which is what a mark measures.",
    },
    lookalike: {
      text: 'The crossing outside the primary school has no lights, and parents are frightened because two children were nearly hit there last month. That is a reason to act soon.',
      analysis:
        'The fear is a response to a danger, the danger is described, and it bears directly on the urgency of acting.',
    },
    howToRespond:
      'Grant the feeling, then ask what facts it is responding to and whether they support the conclusion.',
    practice: [
      {
        id: 'appeal-to-emotion-1',
        text: 'The shelter will have to put down healthy animals next month unless more are adopted. If you can give one a good home, please do.',
        span: 'will have to put down healthy animals next month unless more are adopted',
        verdict: 'not_applicable',
        explanation:
          'This is moving, and the moving fact is the very reason adoption matters. The request is also limited to those who can give a good home.',
      },
      {
        id: 'appeal-to-emotion-2',
        text: 'Anyone who loves this town and remembers its proud history knows in their heart that the new bypass route is the right one.',
        span: 'knows in their heart that the new bypass route is the right one',
        verdict: 'applies',
        explanation:
          'Pride is offered where reasons about traffic, cost and land should be. Loving the town does not favour one route.',
      },
      {
        id: 'appeal-to-emotion-3',
        text: 'Picture your grandmother waiting alone for an ambulance that never comes. Vote to keep the local station open.',
        span: 'Picture your grandmother waiting alone for an ambulance that never comes',
        verdict: 'uncertain',
        explanation:
          'If closing the station would greatly lengthen response times, the image dramatises a real risk. If it would not, the fear is doing all the work. The sentence alone does not say which.',
      },
    ],
  },
  {
    id: 'hasty-generalisation',
    name: 'Hasty generalisation',
    alsoKnownAs: ['Overgeneralisation', 'Jumping to conclusions'],
    family: 'evidence',
    definition:
      'Drawing a general conclusion from a sample that is too small or too unrepresentative to support it.',
    whyItFails:
      'A few cases, or cases picked up in one unusual way, may differ from the rest. Size alone does not cure a lopsided sample.',
    example: {
      text: 'I tried two recipes from that book and both failed. The whole book is useless.',
      analysis:
        'Two attempts by one cook in one kitchen cannot tell us much about a whole collection.',
    },
    lookalike: {
      text: 'I tested one drop of the well-mixed solution and it was acidic, so the whole beaker is acidic.',
      analysis:
        'One case is enough here because a well-mixed solution is uniform. What matters is how far the cases are likely to differ.',
    },
    howToRespond:
      'Ask how many cases there were, how they were chosen and how much the things in question usually vary.',
    practice: [
      {
        id: 'hasty-generalisation-1',
        text: 'Both left-handed people I know are good at drawing, so left-handed people are natural artists.',
        span: 'so left-handed people are natural artists',
        verdict: 'applies',
        explanation:
          'Two acquaintances cannot support a claim about left-handed people in general.',
      },
      {
        id: 'hasty-generalisation-2',
        text: 'This one sample of the metal melted at the same temperature in three careful trials, so pieces of this pure metal will melt at about that temperature.',
        span: 'pieces of this pure metal will melt',
        verdict: 'not_applicable',
        explanation:
          'Melting point is a stable property of a pure substance. A small sample is strong evidence when we have good reason to expect little variation.',
      },
      {
        id: 'hasty-generalisation-3',
        text: 'We asked thirty people in our year, and most would prefer a later start. Students here want a later start.',
        span: 'Students here want a later start',
        verdict: 'uncertain',
        explanation:
          'Thirty may give a rough guide, but other year groups might differ, and we do not know how the thirty were chosen. The conclusion reaches further than the sample clearly allows.',
      },
    ],
  },
  {
    id: 'false-cause',
    name: 'False cause',
    alsoKnownAs: ['Post hoc ergo propter hoc', 'Questionable cause'],
    family: 'evidence',
    definition:
      'Concluding that one thing caused another on grounds too weak to show it, most often just because it came first or because the two occur together.',
    whyItFails:
      'The order might be coincidence, both might come from a third factor, or the influence might run the other way.',
    example: {
      text: 'I wore my green socks and we won. The socks did it.',
      analysis:
        'The socks came first, and that is all. No route by which they could affect the match is offered, and no comparison is made.',
    },
    lookalike: {
      text: 'We split the seedlings at random into two trays, gave only one tray the feed and kept everything else the same. The fed tray grew taller, so the feed probably helped.',
      analysis:
        'A random comparison with other conditions held equal is good grounds for a causal claim, stated here with suitable caution.',
    },
    howToRespond:
      'Ask what else could explain it: chance, a common cause or the reverse direction. Ask what comparison would tell them apart.',
    practice: [
      {
        id: 'false-cause-1',
        text: 'Towns with more bakeries also have more dentists, so bread must be ruining their teeth.',
        span: 'so bread must be ruining their teeth',
        verdict: 'applies',
        explanation:
          'Larger towns tend to have more of both. Population is an obvious common cause that the argument ignores.',
      },
      {
        id: 'false-cause-2',
        text: 'The power failed the moment I plugged in the old heater, and it has done so each of the four times I tried. The heater is tripping the circuit.',
        span: 'each of the four times I tried',
        verdict: 'not_applicable',
        explanation:
          'Repeating the action and getting the effect every time, with a familiar mechanism available, goes well beyond mere sequence.',
      },
      {
        id: 'false-cause-3',
        text: 'Since the library started opening late, borrowing has gone up, so the late hours are bringing people in.',
        span: 'so the late hours are bringing people in',
        verdict: 'uncertain',
        explanation:
          'It is plausible, but something else may have changed at the same time. Looking at when the extra books are borrowed would help to decide.',
      },
    ],
  },
  {
    id: 'no-true-scotsman',
    name: 'No true Scotsman',
    alsoKnownAs: ['Appeal to purity'],
    family: 'language',
    definition:
      'Saving a general claim from a counterexample by redefining the group, without an independent reason, so that the counterexample no longer counts.',
    whyItFails:
      'The claim survives only by becoming true by definition. It no longer says anything that could turn out to be wrong.',
    example: {
      text: 'Ana: No real musician needs sheet music. Ben: The principal cellist uses it every night. Ana: Then the cellist is not a real musician.',
      analysis:
        '"Real musician" is reshaped after the fact to mean one who does not need sheet music, so no example could ever count against the claim.',
    },
    lookalike: {
      text: 'You say this vegetarian eats chicken. Then this person is not a vegetarian: the word means someone who does not eat meat, and chicken is meat.',
      analysis:
        'The exclusion follows from an ordinary meaning that was fixed before the counterexample appeared.',
    },
    howToRespond:
      'Ask what the term meant before the counterexample came up, and what would count against the claim now.',
    practice: [
      {
        id: 'no-true-scotsman-1',
        text: 'Good cooks never use a timer. If you saw a chef use one, that chef cannot have been a good cook.',
        span: 'that chef cannot have been a good cook',
        verdict: 'applies',
        explanation:
          'Nothing about being a good cook rules out timers. The chef is expelled only to protect the generalisation.',
      },
      {
        id: 'no-true-scotsman-2',
        text: 'A prime number has exactly two positive divisors. Nine has three, so nine is not a real prime, whatever you were told.',
        span: 'so nine is not a real prime',
        verdict: 'not_applicable',
        explanation:
          'The definition is standard and was not invented to dodge nine. Applying it is simply correct.',
      },
      {
        id: 'no-true-scotsman-3',
        text: 'A true scientist would not hide unfavourable results, so the researcher who did that was not acting as a scientist.',
        span: 'was not acting as a scientist',
        verdict: 'uncertain',
        explanation:
          'Honest reporting has a good claim to be part of the practice of science, so this may be a principled standard. It is a dodge if it is used to claim that no scientist has ever hidden results.',
      },
    ],
  },
  {
    id: 'tu-quoque',
    name: 'Tu quoque',
    alsoKnownAs: ['You too', 'Appeal to hypocrisy'],
    family: 'relevance',
    definition:
      'Rejecting a criticism or a piece of advice because the person giving it does not live up to it.',
    whyItFails:
      'Hypocrisy may be a fault in the speaker, but what they say can still be true. It is a form of ad hominem.',
    example: {
      text: 'You tell me to stop looking at my phone in bed, but you do it every night, so there is nothing wrong with it.',
      analysis:
        "The other person's habit does not change what screens late at night do or do not do.",
    },
    lookalike: {
      text: 'You say this shortcut is perfectly safe, yet you never let your own children take it. What do you know that you have not told us?',
      analysis:
        'The behaviour is evidence about whether the speaker really believes the claim. Asking about it is fair, though it does not show the path is unsafe.',
    },
    howToRespond:
      'Agree about the inconsistency if it is real, then ask to judge the advice on its own merits.',
    practice: [
      {
        id: 'tu-quoque-1',
        text: 'The captain says we should arrive on time. The captain was late last week, so I will turn up when I like.',
        span: 'so I will turn up when I like',
        verdict: 'applies',
        explanation:
          'One late arrival by the captain does not weaken the reasons for being on time.',
      },
      {
        id: 'tu-quoque-2',
        text: 'You were late last week too, so it is hardly fair that only I am being dropped from the team.',
        span: 'it is hardly fair that only I am being dropped',
        verdict: 'not_applicable',
        explanation:
          'The point is about equal treatment, and another person doing the same thing is directly relevant to that. It does not claim that lateness is fine.',
      },
      {
        id: 'tu-quoque-3',
        text: 'My uncle says saving money is important, but he has never saved a thing, so why should I listen to him?',
        span: 'so why should I listen to him',
        verdict: 'uncertain',
        explanation:
          'If the question means saving therefore does not matter, it is tu quoque. If it means the uncle may not be the best person to explain how to do it, there is something to that.',
      },
    ],
  },
  {
    id: 'equivocation',
    name: 'Equivocation',
    alsoKnownAs: [],
    family: 'language',
    definition:
      'Using a word or phrase in two different senses within one argument, so that the conclusion only seems to follow.',
    whyItFails:
      'The premises are about one thing and the conclusion about another. Once the sense is fixed, either a premise becomes false or the link breaks.',
    example: {
      text: 'A feather is light. Whatever is light cannot be dark. So a feather cannot be dark.',
      analysis:
        '"Light" means not heavy in the first premise and pale in the second. Black feathers are perfectly possible.',
    },
    lookalike: {
      text: 'The bank of the river is eroding, so I am glad our savings are in a different sort of bank.',
      analysis:
        'A word appears in two senses, but openly and for fun. No inference depends on confusing them.',
    },
    howToRespond:
      'Say the two meanings out loud and rewrite the argument using one of them all the way through.',
    practice: [
      {
        id: 'equivocation-1',
        text: 'You say you have faith in your doctor. So you accept things on faith, and you cannot complain when others believe without any evidence.',
        span: 'you have faith in your doctor. So you accept things on faith',
        verdict: 'applies',
        explanation:
          '"Faith in your doctor" usually means trust built on training and track record. "On faith" in the second sense means without evidence.',
      },
      {
        id: 'equivocation-2',
        text: 'Scientists call it the theory of plate tectonics. In science a theory is a well-tested explanation, so the name is no reason to doubt it.',
        span: 'In science a theory is a well-tested explanation',
        verdict: 'not_applicable',
        explanation:
          'The speaker separates two senses of "theory" and keeps to one. Pointing out an ambiguity is the opposite of exploiting it.',
      },
      {
        id: 'equivocation-3',
        text: 'Competition is natural, so competition in class is a good thing.',
        span: 'Competition is natural',
        verdict: 'uncertain',
        explanation:
          '"Natural" might slide from "found in nature" to "healthy" or "proper". Or the speaker may hold openly that what occurs in nature is good, which is a weak premise but not a shift of meaning. Ask what "natural" is meant to mean.',
      },
    ],
  },
  {
    id: 'composition-and-division',
    name: 'Composition and division',
    alsoKnownAs: ['Fallacy of composition', 'Fallacy of division'],
    family: 'structure',
    definition:
      'Composition infers that a whole has a property because its parts have it. Division infers that the parts have a property because the whole has it. Both fail when the property does not carry across.',
    whyItFails:
      'Some properties transfer and others do not. A wall of red bricks is red, but a wall of small bricks need not be small.',
    example: {
      text: 'Every player in the squad is excellent, so it must be an excellent team.',
      analysis:
        'A team also depends on how players work together, which no individual has on their own.',
    },
    lookalike: {
      text: 'Every part of this chair is made of wood, so the chair is made of wood.',
      analysis:
        'What something is made of does carry from all the parts to the whole. The pattern alone does not make it a fallacy.',
    },
    howToRespond: 'Ask whether the property is one that arrangement or interaction can change.',
    practice: [
      {
        id: 'composition-and-division-1',
        text: 'The orchestra is world-class, so the second oboist must be a world-class soloist.',
        span: 'so the second oboist must be a world-class soloist',
        verdict: 'applies',
        explanation:
          'This is division. The quality of the ensemble does not pass to each member taken separately.',
      },
      {
        id: 'composition-and-division-2',
        text: 'Each of the four parcels weighs more than a kilogram, so all four together weigh more than a kilogram.',
        span: 'so all four together weigh more than a kilogram',
        verdict: 'not_applicable',
        explanation:
          'Weight adds up, and weights cannot be negative. The property is guaranteed to carry to the whole.',
      },
      {
        id: 'composition-and-division-3',
        text: 'Every step in this recipe is easy, so the dish is easy to make.',
        span: 'so the dish is easy to make',
        verdict: 'uncertain',
        explanation:
          'Easy steps can still add up to a hard dish if several must happen at once. Whether that is so here depends on the recipe.',
      },
    ],
  },
  {
    id: 'false-analogy',
    name: 'False analogy',
    alsoKnownAs: ['Weak analogy', 'Faulty analogy'],
    family: 'evidence',
    definition:
      'Concluding that two things share a further property because they are alike in some ways, when the likenesses are not ones that bear on that property.',
    whyItFails:
      'Any two things are similar in some respect. The argument works only if the similarities matter to the conclusion and no important difference undoes them.',
    example: {
      text: 'A school is like a factory. Factories improve when every product is made the same way, so every pupil should be taught the same way.',
      analysis:
        'Pupils differ and learn actively; parts on a line are meant to be identical and do nothing. The difference is exactly where the conclusion needs the likeness.',
    },
    lookalike: {
      text: 'This bridge design cracked in a wind tunnel model built to scale, so the full bridge may well have the same weakness.',
      analysis:
        'A scale model is chosen to share the features that govern how wind acts on the structure. The analogy is relevant and the conclusion is hedged, though scaling must be done correctly.',
    },
    howToRespond:
      'Name the difference that matters and show how it affects the conclusion. Pointing out any difference at all is not enough.',
    practice: [
      {
        id: 'false-analogy-1',
        text: 'My car runs better after a long rest in the garage, so our striker will play better after a month without training.',
        span: 'so our striker will play better after a month without training',
        verdict: 'applies',
        explanation:
          'Athletes lose fitness when they stop training. Nothing about a car bears on that.',
      },
      {
        id: 'false-analogy-2',
        text: 'Learning a language is a bit like learning an instrument: a little practice most days tends to do more than one long session a month.',
        span: 'a little practice most days tends to do more',
        verdict: 'not_applicable',
        explanation:
          'Both are skills built through repeated recall and use, which is the feature the conclusion relies on, and the claim is modest.',
      },
      {
        id: 'false-analogy-3',
        text: 'Bicycle lanes calmed traffic in the town next door, so they will do the same here.',
        span: 'so they will do the same here',
        verdict: 'uncertain',
        explanation:
          'Neighbouring towns may be similar in ways that matter, but street width, traffic and layout could differ. The comparison is worth something once those are checked.',
      },
    ],
  },
  {
    id: 'cherry-picking',
    name: 'Cherry-picking',
    alsoKnownAs: ['Suppressed evidence', 'Selective evidence'],
    family: 'evidence',
    definition:
      'Presenting only the evidence that favours a conclusion while leaving out relevant evidence that counts against it.',
    whyItFails:
      'Each item shown may be accurate and the overall picture still be false. The support has to be judged against all the relevant evidence.',
    example: {
      text: 'Our club is clearly improving: look at the three matches we won in March. There is no need to mention the other nine.',
      analysis:
        'Without the nine other results, three wins cannot show improvement. The selection was made by outcome.',
    },
    lookalike: {
      text: 'Here are three examples of the kind of bug this update fixes. The full list of changes, including what it does not fix, is attached.',
      analysis:
        'Choosing examples to illustrate is fine when they are offered as examples and the rest is available.',
    },
    howToRespond:
      'Ask what was left out and how the cases shown were chosen, then look at the whole set.',
    practice: [
      {
        id: 'cherry-picking-1',
        text: 'The new revision app works: here are five students whose marks went up. I did not include the ones whose marks fell.',
        span: 'I did not include the ones whose marks fell',
        verdict: 'applies',
        explanation:
          'Marks rise and fall for many reasons. Keeping only the rises would make any app look effective.',
      },
      {
        id: 'cherry-picking-2',
        text: 'I have left out the two readings taken while the thermometer was known to be broken. The other readings are all below.',
        span: 'while the thermometer was known to be broken',
        verdict: 'not_applicable',
        explanation:
          'The exclusion has a reason that is independent of what the readings showed, and it is stated openly.',
      },
      {
        id: 'cherry-picking-3',
        text: 'Since 2015 the pond has had more frogs each spring.',
        span: 'Since 2015',
        verdict: 'uncertain',
        explanation:
          '2015 might be when records began, or it might be an unusually bad year chosen to make a rise appear. You would need the earlier counts to know.',
      },
    ],
  },
  {
    id: 'moving-the-goalposts',
    name: 'Moving the goalposts',
    alsoKnownAs: ['Raising the bar'],
    family: 'structure',
    definition:
      'Changing the standard of proof or success after it has been met, so that the claim in dispute never has to be conceded.',
    whyItFails:
      'If the target shifts whenever it is reached, no evidence could count, so the exchange is no longer testing anything.',
    example: {
      text: 'Show me the robot can climb one stair and I will back the project. Fine, it climbed one. Well, a real test would be a whole flight, while carrying a tray.',
      analysis:
        'The agreed test was passed and a harder one replaced it, with no reason why the first had been inadequate.',
    },
    lookalike: {
      text: 'I said one successful trial would convince me, but I have just learned the stair was specially built to be shallow. That trial does not test what I meant; let us use an ordinary one.',
      analysis:
        'The standard is revised openly because of new information showing that the test was flawed.',
    },
    howToRespond:
      'Point to the standard first agreed, ask why it is no longer enough, and agree the new one in advance if the reason is good.',
    practice: [
      {
        id: 'moving-the-goalposts-1',
        text: 'You asked for one source and I gave you one. Now you say it has to be three, and when I find three you will probably want ten.',
        span: 'Now you say it has to be three',
        verdict: 'uncertain',
        explanation:
          'The complaint may be right, but the other person might have seen that the first source was weak, which would justify asking for more. The speaker gives only their side.',
      },
      {
        id: 'moving-the-goalposts-2',
        text: 'I know I said a pass would earn you the new bike. But I meant a good pass, so it has to be top marks now.',
        span: 'so it has to be top marks now',
        verdict: 'applies',
        explanation: 'The condition is raised only after it was met, and nothing new justifies it.',
      },
      {
        id: 'moving-the-goalposts-3',
        text: 'The first trial showed the medicine is safe in healthy adults. Before children are given it, we need to study its safety in children.',
        span: 'we need to study its safety in children',
        verdict: 'not_applicable',
        explanation:
          'A new and wider claim needs new evidence. The first result is accepted for what it showed.',
      },
    ],
  },
  {
    id: 'loaded-question',
    name: 'Loaded question',
    alsoKnownAs: ['Complex question'],
    family: 'language',
    definition:
      'Asking a question that builds in a disputed or unproven assumption, so that a direct answer seems to accept it.',
    whyItFails:
      'The assumption gets in without being argued for. Both "yes" and "no" appear to concede it.',
    example: {
      text: "Have you stopped copying your friend's homework?",
      analysis:
        'Either short answer suggests that copying happened, which is the thing that would need to be shown.',
    },
    lookalike: {
      text: 'You told us you missed the bus this morning. What time did the next one come?',
      analysis:
        'The question assumes something, as most questions do, but the person asked has already agreed to it.',
    },
    howToRespond:
      'Decline the assumption before answering: say which part you do not accept, then answer what is left.',
    practice: [
      {
        id: 'loaded-question-1',
        text: 'Why does the council care more about flower beds than about people?',
        span: 'care more about flower beds than about people',
        verdict: 'applies',
        explanation: 'The question presumes a scandalous priority that has not been established.',
      },
      {
        id: 'loaded-question-2',
        text: 'Since the lab results show the water is contaminated, how soon can we warn the residents?',
        span: 'Since the lab results show the water is contaminated',
        verdict: 'not_applicable',
        explanation:
          'The assumption is stated openly with its source, so it can be checked or challenged. Nothing is slipped in.',
      },
      {
        id: 'loaded-question-3',
        text: 'What went wrong with the concert?',
        span: 'What went wrong',
        verdict: 'uncertain',
        explanation:
          'If everyone agrees it went badly, this is an ordinary question. If some thought it a success, it presumes the point in dispute.',
      },
    ],
  },
  {
    id: 'anecdotal-evidence',
    name: 'Anecdotal evidence',
    alsoKnownAs: ['Misleading vividness'],
    family: 'evidence',
    definition:
      'Relying on a personal story or a single vivid case to support a general claim, especially against broader and better evidence.',
    whyItFails:
      'One story cannot show how often something happens or what would have happened otherwise. Vivid cases feel more common than they are.',
    example: {
      text: 'My grandfather never wore a helmet and cycled until he was ninety, so helmets are pointless.',
      analysis:
        'One lucky life is compatible with helmets preventing many injuries. It says nothing about those who fell.',
    },
    lookalike: {
      text: 'You say this model of kettle never leaks. Mine is that model and it is leaking onto the table now.',
      analysis:
        'A single genuine case is enough to disprove a "never". The story is a counterexample, not a basis for a general rate.',
    },
    howToRespond:
      'Take the experience seriously, then ask how typical it is and what larger comparisons show.',
    practice: [
      {
        id: 'anecdotal-evidence-1',
        text: 'The survey of all our members found few complaints, but my friend had an awful time, so the gym is badly run.',
        span: 'my friend had an awful time, so the gym is badly run',
        verdict: 'applies',
        explanation:
          "The friend's experience matters, but one case is allowed to outweigh evidence from everyone.",
      },
      {
        id: 'anecdotal-evidence-2',
        text: 'I got a rash after using this soap, so I am going to stop using it and see whether it clears.',
        span: 'so I am going to stop using it and see whether it clears',
        verdict: 'not_applicable',
        explanation:
          'No general claim is made. Testing a personal reaction on oneself is sensible.',
      },
      {
        id: 'anecdotal-evidence-3',
        text: 'Several nurses on one ward noticed patients sleeping badly after the new lights went in. We should look into it.',
        span: 'We should look into it',
        verdict: 'not_applicable',
        explanation:
          'Informal observations are a good reason to investigate. They would be anecdotal evidence misused if offered as proof that the lights disturb sleep.',
      },
      {
        id: 'anecdotal-evidence-4',
        text: 'Three people I know switched to this study method and say it changed everything, so it is worth recommending.',
        span: 'so it is worth recommending',
        verdict: 'uncertain',
        explanation:
          'As a suggestion to try something cheap and harmless, this is reasonable. As a claim that the method works better than others, it is far too thin.',
      },
    ],
  },
  {
    id: 'appeal-to-popularity',
    name: 'Appeal to popularity',
    alsoKnownAs: ['Argumentum ad populum', 'Bandwagon'],
    family: 'relevance',
    definition:
      'Arguing that a claim is true, or a choice is right, because many people believe or make it.',
    whyItFails:
      'Large numbers can share a mistake. Popularity counts for something only when what people think is itself the question, or when there is reason to think they are well placed to know.',
    example: {
      text: 'Everyone knows you lose most of your body heat through your head, so it must be true.',
      analysis:
        'A saying being widely repeated is not a measurement. Heat loss depends largely on how much skin is uncovered.',
    },
    lookalike: {
      text: 'Most of the class voted for the coast, so the class trip will go to the coast.',
      analysis:
        'When the group has agreed to decide by vote, the number in favour is what settles it.',
    },
    howToRespond:
      'Ask how the people counted would know, and whether the question is one that counting can settle.',
    practice: [
      {
        id: 'appeal-to-popularity-1',
        text: 'Millions have shared the post saying the moon will look twice its size tonight, so it will.',
        span: 'Millions have shared the post',
        verdict: 'applies',
        explanation:
          'Sharing a post is not checking it, and the size of the moon does not depend on how many expect it to grow.',
      },
      {
        id: 'appeal-to-popularity-2',
        text: 'In this game most players now say "sick" to mean excellent, so that is one of the things it means.',
        span: 'most players now say "sick" to mean excellent',
        verdict: 'not_applicable',
        explanation:
          'What a word means in a community depends on how its members use it. Common use is the relevant evidence.',
      },
      {
        id: 'appeal-to-popularity-3',
        text: 'Nearly every baker in town proves this dough overnight, so that is probably the better way.',
        span: 'so that is probably the better way',
        verdict: 'uncertain',
        explanation:
          'Experienced bakers have tested their methods against results, which gives their agreement some weight. They might also follow habit or convenience.',
      },
    ],
  },
];
