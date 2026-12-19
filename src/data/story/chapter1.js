// CHAPTER 1: THE INTERVIEW
// Format guide (see README "Adding chapters"):
//   speaker : 'narrator' | 'ceo' | 'nadia' | 'isha'
//   text    : string, or [{ if: condition, text }, ..., { text }]  (first matching variant wins)
//   exp     : expression of the speaker (neutral smile soft amused serious skeptical surprised worried annoyed)
//   expr    : { nadia: 'smile' } expression overrides for the others
//   cam     : 'close:isha' | 'ots:ceo>isha' | 'two:ceo,isha' | 'wide:cabin' | 'establish' | 'officeWide'
//   stage   : { isha: { mark, pose, via, spawn, hideOnArrive } | null }   (null = not in the scene)
//   choices : [{ id, text, if, effects: { rel, flags, inc }, next, recap, remember, narr }]
//   onEnter : same shape as effects, applied when the node is shown
//   rel     : { ceo_nadia: { trust: 4 } }   pairs: ceo_nadia, ceo_isha, nadia_isha
export default {
  id: 'ch1',
  title: 'The Interview',
  start: 'open',
  initialStage: {
    ceo: { mark: 'ceoDesk', pose: 'sit' },
    nadia: { mark: 'nadiaCabin', pose: 'stand' },
    isha: null,
  },
  nodes: {
    // ---------------------------------------------------------------- opening
    open: {
      speaker: 'narrator', cam: 'establish', place: 'CEO cabin, 14th floor', time: '8:40 AM',
      text: 'Monday, 8:40 a.m. The fourteenth floor of Meridian Tower, before the phones start.',
      next: 'o2',
    },
    o2: {
      speaker: 'nadia', exp: 'neutral', cam: 'close:nadia',
      text: "Good morning, {ceoLast}. Your nine o'clock is Isha Verma, the last candidate for the second secretary position. I've put her file on your desk.",
      next: 'o3',
    },
    o3: {
      speaker: 'narrator', cam: 'two:ceo,nadia',
      text: "Nadia has run your calendar, your inbox and, more often than you'd admit, your temper for three years. She hasn't said a word about the new hire since HR approved the role.",
      next: 'o4',
    },
    o4: {
      speaker: 'nadia', exp: 'neutral', cam: 'ots:ceo>nadia',
      text: 'Is there anything you want me to do differently in there?',
      choices: [
        { id: 'ask_opinion', text: "Sit in. I want your read on her afterwards. You know this office better than anyone.",
          effects: { rel: { ceo_nadia: { trust: 4, respect: 3 } }, flags: { nadia_asked_opinion: true } },
          recap: 'You asked Nadia for her honest read before the interview.', remember: 'nadia', next: 'o5a' },
        { id: 'take_charge', text: "No. Take notes. I'll run the interview.",
          effects: { rel: { ceo_nadia: { respect: -2, trust: -1 } }, flags: { took_charge: true } },
          recap: 'You told Nadia to take notes while you ran the interview alone.', next: 'o5b' },
        { id: 'ask_feelings', text: 'Honestly? Are you alright with this hire, Nadia?',
          effects: { rel: { ceo_nadia: { trust: 3, emotional: 4, chemistry: 1 } }, flags: { asked_nadia_feelings: true } },
          recap: "You asked Nadia how she really felt about a second secretary.", remember: 'nadia', next: 'o5c' },
      ],
    },
    o5a: { speaker: 'nadia', exp: 'smile', cam: 'close:nadia',
      text: "Then I'll be useful. Ask about the eighteen-month gap in her file, and watch how she answers, not only what she says.", next: 'o6' },
    o5b: { speaker: 'nadia', exp: 'serious', cam: 'close:nadia',
      text: "Of course. Though three years of my notes usually turn out to be useful.", next: 'o6' },
    o5c: { speaker: 'nadia', exp: 'worried', cam: 'close:nadia',
      text: "'Alright' is a large word. The workload is real and I know it. I'd just rather be asked than informed.", next: 'o5c2' },
    o5c2: { speaker: 'nadia', exp: 'smile', cam: 'close:nadia',
      text: "But thank you for asking. Truly. Let's see who she is.", next: 'o6' },

    // ---------------------------------------------------------------- arrival
    o6: {
      speaker: 'narrator', cam: 'wide:cabin', time: '9:00 AM',
      text: 'A knock. Precisely nine o\'clock.',
      stage: { isha: { mark: 'ishaStandFront', pose: 'stand', spawn: [-7.5, 0, 0.5], via: [[-7.5, 0, -1.0], [-7.5, 0, -2.0]] } },
      next: 'o7',
    },
    o7: {
      speaker: 'isha', exp: 'smile', cam: 'close:isha',
      text: 'Good morning. Isha Verma. Thank you for making time, Mr. {ceoLast}.',
      next: 'o8',
    },
    o8: {
      speaker: 'narrator', cam: 'ots:ceo>isha',
      text: 'First impressions run in both directions.',
      choices: [
        { id: 'greet_warm', text: "Please, sit. And call me {ceoFirst}, though I'll warn you, most people here don't.",
          effects: { rel: { ceo_isha: { trust: 2, chemistry: 2 } }, flags: { greeted_warm: true } },
          recap: 'You invited Isha to use your first name.', next: 'o9a' },
        { id: 'greet_formal', text: 'Ms. Verma. Sit. You have thirty minutes.',
          effects: { rel: { ceo_isha: { respect: 3, chemistry: -1, trust: -1 } }, flags: { greeted_formal: true } },
          recap: 'You kept the interview strictly formal.', next: 'o9b' },
        { id: 'greet_test', text: '[Read her résumé in silence and let her wait.]',
          narr: 'You let the silence stretch. Five seconds. Ten.',
          effects: { rel: { ceo_isha: { respect: 2, trust: -2 } }, flags: { tested_silence: true } },
          recap: 'You tested Isha with a long silence.', next: 'o9c' },
      ],
    },
    o9a: { speaker: 'isha', exp: 'amused', cam: 'close:isha',
      text: "Mr. {ceoLast} it is, for now. I'd like to earn the first name.", next: 'o10' },
    o9b: { speaker: 'isha', exp: 'serious', cam: 'close:isha',
      text: "Thirty minutes is generous. I'll use them well.", next: 'o10' },
    o9c: { speaker: 'isha', exp: 'skeptical', cam: 'close:isha',
      text: "You're on the part where I left a job after seven months. Ask me. I'd rather answer than be read.", next: 'o9c2' },
    o9c2: { speaker: 'nadia', exp: 'skeptical', cam: 'close:nadia',
      text: 'Direct. Please, sit, Ms. Verma. I will give her that much.',
      onEnter: { rel: { nadia_isha: { respect: 2 } } }, next: 'o10' },
    o10: {
      speaker: 'narrator', cam: 'wide:cabin',
      text: 'Isha takes the chair across the desk. Nadia stays standing near the window, a notebook open against her arm.',
      stage: { isha: { mark: 'guestChair', pose: 'sit' } },
      next: 'hub',
    },

    // ---------------------------------------------------------------- question hub
    hub: {
      speaker: 'isha', exp: 'neutral', cam: 'ots:ceo>isha',
      text: [{ if: { count: 'asked', op: '>=', val: 1 }, text: 'Anything else?' }, { text: 'Where would you like to begin?' }],
      choices: [
        { id: 'q_exp', if: { all: [{ notFlag: 'q_exp' }, { count: 'asked', op: '<', val: 3 }] },
          text: 'Walk me through the last eighteen months. There is a gap in your file.',
          effects: { inc: { asked: 1 }, flags: { q_exp: true } }, next: 'q_exp_a' },
        { id: 'q_push', if: { all: [{ notFlag: 'q_push' }, { count: 'asked', op: '<', val: 3 }] },
          text: 'Tell me about a time you told an executive no.',
          effects: { inc: { asked: 1 }, flags: { q_push: true } }, next: 'q_push_a' },
        { id: 'q_life', if: { all: [{ notFlag: 'q_life' }, { count: 'asked', op: '<', val: 3 }] },
          text: "What do you do when you're not working?",
          effects: { inc: { asked: 1 }, flags: { q_life: true } }, next: 'q_life_a' },
        { id: 'q_pay', if: { all: [{ notFlag: 'q_pay' }, { count: 'asked', op: '<', val: 3 }] },
          text: 'What are you expecting in compensation?',
          effects: { inc: { asked: 1 }, flags: { q_pay: true } }, next: 'q_pay_a' },
        { id: 'q_nadia', if: { all: [{ notFlag: 'q_nadia' }, { count: 'asked', op: '<', val: 3 }] },
          text: 'How would you work alongside Nadia? She has been here three years.',
          effects: { inc: { asked: 1 }, flags: { q_nadia: true } }, next: 'q_nadia_a' },
        { id: 'proceed', if: { count: 'asked', op: '>=', val: 2 },
          text: "That's enough from me. Nadia, do you have a question?", next: 'n_ask' },
      ],
    },

    q_exp_a: { speaker: 'isha', exp: 'serious', cam: 'close:isha',
      text: "I spent eighteen months running my family's textile business after my father's surgery. No title, no salary, just forty employees and a bank that wanted answers every Friday.", next: 'q_exp_b' },
    q_exp_b: { speaker: 'isha', exp: 'neutral', cam: 'close:isha',
      text: "It wasn't a gap. It was the hardest job I've had. I left it in better shape than I found it, and then I wanted to work somewhere that moves faster.",
      onEnter: { rel: { ceo_isha: { respect: 4, trust: 3 } }, flags: { learned_family_business: true } }, next: 'q_exp_c' },
    q_exp_c: { speaker: 'nadia', exp: 'smile', cam: 'close:nadia',
      text: [
        { if: { flag: 'nadia_asked_opinion' }, text: 'That is more than her résumé admits. It should be the first line.' },
        { text: 'Hm. That belongs on the résumé.' },
      ],
      onEnter: { rel: { nadia_isha: { respect: 3 } } }, next: 'hub' },

    q_push_a: { speaker: 'isha', exp: 'neutral', cam: 'close:isha',
      text: 'Last year my COO asked me to backdate a vendor approval so a shipment could clear before an audit. I said no, put the real dates in writing, and offered three legal ways to fix the timeline.', next: 'q_push_b' },
    q_push_b: { speaker: 'isha', exp: 'serious', cam: 'close:isha',
      text: "One of them worked. He didn't speak to me for a month, then put me in every board-prep meeting. Saying no is a skill. It just has to arrive with a solution attached.",
      onEnter: { rel: { ceo_isha: { respect: 5, trust: 2 } }, flags: { isha_has_spine: true } }, next: 'q_push_c' },
    q_push_c: { speaker: 'nadia', exp: 'skeptical', cam: 'close:nadia',
      text: 'Brave. Or expensive. It depends who you say it to.',
      onEnter: { rel: { nadia_isha: { respect: 2, jealousy: 1 } } }, next: 'hub' },

    q_life_a: { speaker: 'isha', exp: 'smile', cam: 'close:isha',
      text: "I walk. Evenings, mostly, without a destination. I like cities best when I don't quite know where I'm going.", next: 'q_life_b' },
    q_life_b: { speaker: 'isha', exp: 'soft', cam: 'close:isha',
      text: 'And I read contracts for fun, which is its own kind of confession.',
      onEnter: { rel: { ceo_isha: { attraction: 3, chemistry: 3, emotional: 2 } }, flags: { asked_personal: true } }, next: 'q_life_c' },
    q_life_c: { speaker: 'nadia', exp: 'skeptical', cam: 'close:nadia',
      text: [
        { if: { flag: 'asked_nadia_feelings' }, text: 'Charming. Sorry. That came out sharper than I meant it to.' },
        { text: 'Charming. Is that relevant to the role, or are we adding a personality section to the scorecard?' },
      ], next: 'hub' },

    q_pay_a: { speaker: 'isha', exp: 'neutral', cam: 'close:isha',
      text: "Your posting gives a range. I'd take the top of it for six months, then a review tied to results, mine and not my hours. If I haven't earned it, don't renew it.",
      onEnter: { rel: { ceo_isha: { respect: 3 } }, flags: { isha_negotiates: true } }, next: 'q_pay_b' },
    q_pay_b: { speaker: 'nadia', exp: 'neutral', cam: 'close:nadia',
      text: 'Confident. Finance would call that either clarity or a bluff.',
      onEnter: { rel: { nadia_isha: { respect: 1 } } }, next: 'hub' },

    q_nadia_a: { speaker: 'isha', exp: 'neutral', cam: 'two:isha,nadia',
      text: "I'd ask her to teach me everything the documents don't say. And I'd earn the right to disagree with her, not assume it.",
      onEnter: { rel: { nadia_isha: { respect: 4, trust: 2 }, ceo_isha: { trust: 1 } } }, next: 'q_nadia_b' },
    q_nadia_b: { speaker: 'nadia', cam: 'close:nadia',
      exp: [{ if: { flag: 'asked_nadia_feelings' }, text: 'smile' }, { text: 'neutral' }],
      text: [
        { if: { flag: 'asked_nadia_feelings' }, text: 'I... appreciate that. More than I expected to.' },
        { text: 'Reasonable. We will see how it survives a quarter-end.' },
      ],
      next: 'hub' },

    // ---------------------------------------------------------------- Nadia's question
    n_ask: {
      speaker: 'nadia', exp: 'serious', cam: 'close:nadia',
      text: "One from me. The client dinner is confirmed for Thursday. Mr. {ceoLast} asks you to cancel it for a personal favour. What do you do?", next: 'n_ask2',
    },
    n_ask2: {
      speaker: 'isha', exp: 'serious', cam: 'close:isha',
      text: "I wouldn't cancel it, and I wouldn't refuse him either. I'd tell him exactly what it costs, the client, the relationship, the reschedule, and let him decide with the numbers in front of him. Then I'd handle whatever he chooses.",
      next: 'n_ask3',
    },
    n_ask3: {
      speaker: 'narrator', cam: 'two:ceo,nadia',
      text: "Nadia's eyes are on you, not on her.",
      choices: [
        { id: 'back_nadia', text: "That's the right answer. Nadia's rule is the rule here: the calendar is never the first thing to bend.",
          effects: { rel: { ceo_nadia: { trust: 3, respect: 2 }, nadia_isha: { respect: 2 } } },
          recap: "You backed Nadia's standards while Isha answered her test.", remember: 'nadia', next: 'n_a1' },
        { id: 'tease_nadia', text: 'Nadia, you built that question to see if she would fold. Admit it.',
          effects: { rel: { ceo_nadia: { chemistry: 2, emotional: 1 }, ceo_isha: { respect: 1 } }, flags: { teased_nadia: true } },
          recap: 'You teased Nadia about her test question.', next: 'n_a2' },
        { id: 'stay_silent', text: '[Say nothing. Let the two of them hold the silence.]',
          narr: 'You say nothing. The room does the work.',
          effects: { rel: { ceo_isha: { respect: 1 }, nadia_isha: { jealousy: 2 } }, flags: { watched_silently: true } },
          recap: 'You let Nadia and Isha measure each other without stepping in.', next: 'n_a3' },
      ],
    },
    n_a1: { speaker: 'nadia', exp: 'smile', cam: 'close:nadia',
      text: 'It is. And she answered it better than the last two candidates combined.', next: 'isha_q' },
    n_a2: { speaker: 'nadia', exp: 'amused', cam: 'close:nadia',
      text: "Guilty. I wanted to see if she'd fold. She didn't.", next: 'isha_q' },
    n_a3: { speaker: 'nadia', exp: 'neutral', cam: 'close:nadia',
      text: "She didn't blink. I'll note that.", next: 'isha_q' },

    // ---------------------------------------------------------------- Isha's question
    isha_q: {
      speaker: 'isha', exp: 'neutral', cam: 'ots:ceo>isha',
      text: "May I ask something of my own? Is this role a replacement or an addition? I'd like to know before I accept either.",
      choices: [
        { id: 'honest', text: "An addition. The workload has outgrown one person. Nadia's position isn't changing.",
          effects: { rel: { ceo_isha: { trust: 4, respect: 2 }, ceo_nadia: { trust: 4, emotional: 2 } }, flags: { promised_nadia_role: true } },
          recap: "You promised, in front of both of them, that Nadia's position wasn't changing.", remember: 'both', next: 'isha_a1' },
        { id: 'evasive', text: "Let's keep this about the role itself.",
          effects: { rel: { ceo_isha: { trust: -3 }, ceo_nadia: { trust: -3 } }, flags: { evaded_replacement: true } },
          recap: 'You dodged the question of whether Isha was a replacement.', next: 'isha_a2' },
        { id: 'compete', text: 'Maybe in a year, one of you will run the whole office. That depends on the work.',
          effects: { rel: { ceo_isha: { respect: 2, attraction: 1 }, ceo_nadia: { trust: -4, jealousy: 2 }, nadia_isha: { jealousy: 4, trust: -2 } }, flags: { set_competition: true } },
          recap: 'You told them the office might one day belong to only one of them.', remember: 'both', next: 'isha_a3' },
      ],
    },
    isha_a1: { speaker: 'nadia', exp: 'soft', cam: 'close:nadia',
      text: 'Thank you for saying that out loud.', next: 'wrapup' },
    isha_a2: { speaker: 'isha', exp: 'skeptical', cam: 'close:isha',
      text: "I'll take that as 'both'. I'd rather be told.", next: 'wrapup' },
    isha_a3: { speaker: 'isha', exp: 'amused', cam: 'close:isha',
      text: "Then I'll make sure it's close.", next: 'isha_a3b' },
    isha_a3b: { speaker: 'nadia', exp: 'serious', cam: 'close:nadia',
      text: 'Likewise.', next: 'wrapup' },

    // ---------------------------------------------------------------- the decision
    wrapup: {
      speaker: 'narrator', cam: 'wide:cabin', time: '9:30 AM',
      text: 'Thirty minutes, almost to the second. Isha stands, thanks you both, and steps out to wait.',
      stage: { isha: { mark: 'corridorWait', pose: 'stand', via: [[-7.5, 0, -2.0]], hideOnArrive: true } },
      next: 'decide0',
    },
    decide0: {
      speaker: 'nadia', exp: 'neutral', cam: 'close:nadia',
      text: [
        { if: { flag: 'set_competition' }, text: "You've set the two of us against each other and called it motivation. I'll still tell you the truth: she's very good." },
        { if: { flag: 'promised_nadia_role' }, text: "You said it where I could hear it. I won't forget that. And my honest read: she's very good." },
        { if: { flag: 'evaded_replacement' }, text: "You dodged her question, and mine. Fine. Professionally, she's very good." },
        { text: "Professionally? She's very good. Better than I expected. I'd be lying if I said that doesn't bother me." },
      ],
      next: 'decide1',
    },
    decide1: {
      speaker: 'narrator', cam: 'two:ceo,nadia',
      text: 'The decision is yours. Whatever you choose, both of them will remember how you made it.',
      choices: [
        { id: 'hire_full', text: 'Hire her. Full position, starting Monday.',
          effects: { rel: { ceo_isha: { trust: 3 } }, flags: { hired_isha: true, hire_full: true } },
          recap: 'You hired Isha outright.', next: 'hf1' },
        { id: 'hire_probation', text: 'Hire her on a ninety-day probation. Nadia, you will review her work.',
          effects: { rel: { ceo_nadia: { trust: 4, respect: 3 }, ceo_isha: { trust: -2, respect: 1 }, nadia_isha: { jealousy: 1 } }, flags: { hired_isha: true, hire_probation: true, nadia_reviews_isha: true } },
          recap: 'You hired Isha on probation, with Nadia as her reviewer.', next: 'pb1' },
        { id: 'pass', text: 'Thank her for her time. We will pass.',
          effects: { rel: { ceo_nadia: { trust: 3, respect: 1 }, ceo_isha: { respect: -1 } }, flags: { not_hired_isha: true } },
          recap: 'You decided not to hire Isha.', next: 'ps1' },
      ],
    },

    hf1: { speaker: 'narrator', cam: 'wide:cabin', time: '9:45 AM',
      text: 'You call her back in. Isha takes the news the way people do when they have already rehearsed losing.',
      stage: { isha: { mark: 'ishaStandFront', pose: 'stand', spawn: [-7.5, 0, 0.5], via: [[-7.5, 0, -1.0], [-7.5, 0, -2.0]] } }, next: 'hf2' },
    hf2: { speaker: 'isha', exp: 'smile', cam: 'close:isha',
      text: "Then I'll see you Monday. Eight o'clock. Early, if that's acceptable.", next: 'hf3' },
    hf3: { speaker: 'nadia', exp: 'amused', cam: 'close:nadia',
      text: "Eight is when I arrive. 'Early' is going to be competitive.", next: 'chapter_end' },

    pb1: { speaker: 'narrator', cam: 'wide:cabin', time: '9:45 AM',
      text: 'You call her back in and lay out the terms.',
      stage: { isha: { mark: 'ishaStandFront', pose: 'stand', spawn: [-7.5, 0, 0.5], via: [[-7.5, 0, -1.0], [-7.5, 0, -2.0]] } }, next: 'pb2' },
    pb2: { speaker: 'isha', exp: 'neutral', cam: 'close:isha',
      text: 'Ninety days. Fair. And who decides whether I stay?', next: 'pb3' },
    pb3: { speaker: 'nadia', exp: 'serious', cam: 'close:nadia',
      text: 'I do, with the numbers on the table.', next: 'pb4' },
    pb4: { speaker: 'isha', exp: 'amused', cam: 'close:isha',
      text: 'Then I will make your job difficult. By being very good.', next: 'chapter_end' },

    ps1: { speaker: 'narrator', cam: 'wide:cabin', time: '9:45 AM',
      text: 'You call her back in and tell her plainly.',
      stage: { isha: { mark: 'ishaStandFront', pose: 'stand', spawn: [-7.5, 0, 0.5], via: [[-7.5, 0, -1.0], [-7.5, 0, -2.0]] } }, next: 'ps2' },
    ps2: { speaker: 'isha', exp: 'neutral', cam: 'close:isha',
      text: "I appreciate you telling me to my face. If the role changes, you know where I am.", next: 'ps3' },
    ps3: { speaker: 'nadia', exp: [{ if: { flag: 'asked_nadia_feelings' }, text: 'soft' }, { text: 'neutral' }], cam: 'close:nadia',
      text: [
        { if: { flag: 'asked_nadia_feelings' }, text: "You didn't have to do that for me." },
        { text: 'That was the right call for now.' },
      ],
      next: 'chapter_end' },

    chapter_end: {
      speaker: 'narrator', cam: 'establish', end: true,
      text: [
        { if: { flag: 'hired_isha' }, text: 'End of Chapter 1. On Monday there will be two secretaries on the fourteenth floor.' },
        { text: 'End of Chapter 1. On Monday there will still be one secretary on the fourteenth floor. For now.' },
      ],
    },
  },
};
