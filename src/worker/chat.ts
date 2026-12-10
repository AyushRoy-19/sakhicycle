type ChatContext = {
  name: string
  cycleDay: number | null
  phase: string | null
}

type Answer = {
  content: string
  suggestions: string[]
  urgent: boolean
}

type Topic = {
  id: string
  match: RegExp
  answer: (context: ChatContext) => Answer
}

const BASE_SUGGESTIONS = ['My first period is here', 'How do I stop cramps?', 'My period is late', 'What should I keep in my bag?']

const topics: Topic[] = [
  {
    id: 'greeting',
    match: /^(hi|hey|hello|good (morning|evening|afternoon)|yo|hola)\b/i,
    answer: ({ name }) => ({
      content: `Hi ${name}, I’m Sakhi. Ask me about periods, cramps, products, cycle changes, or school. I’ll keep it simple.`,
      suggestions: BASE_SUGGESTIONS,
      urgent: false,
    }),
  },
  {
    id: 'thanks',
    match: /^(thanks|thank you|thx)\b/i,
    answer: () => ({
      content: 'Anytime. Want help with one more thing?',
      suggestions: BASE_SUGGESTIONS,
      urgent: false,
    }),
  },
  {
    id: 'first-period',
    match: /(first period|just got my period|started my period|got my period|beginning of my period|new to periods?)/i,
    answer: () => ({
      content:
        'First periods can be light and a little unpredictable. For today: use a product you feel comfortable with, pack a spare, and note the start date if you track. Tell a trusted adult if you can. If you feel faint or are soaking through a pad every hour, get help from an adult now.',
      suggestions: ['What should I keep in my bag?', 'How much bleeding is normal?', 'Can I swim on my period?'],
      urgent: false,
    }),
  },
  {
    id: 'cramps',
    match: /(cramp|pain|hurt|ache|sore|back pain)/i,
    answer: ({ cycleDay }) => ({
      content: `Cramps are common. Try a warm pack or shower, water, and gentle movement. Ask a trusted adult or pharmacist before taking pain medicine. If pain keeps you from school or usual activities, talk with a clinician.`,
      suggestions: ['Is my pain normal?', 'Does heat really help?', 'What is endometriosis?'],
      urgent: false,
    }),
  },
  {
    id: 'heavy-bleeding',
    match: /(heavy (?:bleeding|period)|bleeding (?:a lot|heavily|through)|how much bleeding|normal flow|soak(?:ing)? (?:through|a pad|a tampon)|flooding|large clots?|haemorrhag|hemorrhag|dizzy|faint)/i,
    answer: () => ({
      content:
        'If you’re soaking a pad or tampon every hour, feel faint, or feel very unwell, tell a trusted adult now and get medical help today. If you mean “what counts as heavy,” changing products every 1–2 hours or bleeding through clothes is a good reason to talk with a clinician.',
      suggestions: ['How much bleeding is normal?', 'I feel dizzy, what now?', 'When should I see a doctor?'],
      urgent: true,
    }),
  },
  {
    id: 'late-period',
    match: /(late|missed|delayed|no period|skipped|irregular|why.*period.*(not|haven.t))/i,
    answer: ({ cycleDay }) => ({
      content: `A late period can happen, especially in the first few years. Stress, illness, travel, sleep, and training changes can shift timing. If pregnancy is possible, a clinician or sexual-health clinic can help with testing and next steps. If you go 3 months without a period, check in with a clinician.${cycleDay ? ` Your tracker estimates cycle day ${cycleDay}.` : ''}`,
      suggestions: ["What's a normal cycle length?", 'Could stress delay my period?', 'When should I see a doctor?'],
      urgent: false,
    }),
  },
  {
    id: 'cycle-basics',
    match: /(cycle|period|menstrual|phase|ovulat|fertile|hormone|progesterone|oestrogen|estrogen|luteal|follicular)/i,
    answer: () => ({
      content:
        'Day 1 is the first day of bleeding. The cycle then moves through the period, the time before ovulation, ovulation, and the time before the next period. Timing varies, especially in the first few years. A calendar prediction is only an estimate.',
      suggestions: ['What is a fertile window?', 'Why is my cycle irregular?', 'Why do I feel low before my period?'],
      urgent: false,
    }),
  },
  {
    id: 'mood',
    match: /(mood|sad|cry|anxious|anxiety|irritable|angry|pms|pmdd|emotional|depress|overwhelm)/i,
    answer: () => ({
      content:
        'Mood changes can happen around a period, but they’re not “just hormones.” Try noting when they happen and tell someone you trust. If they’re disrupting daily life, talk with a clinician. If you might hurt yourself, tell a trusted adult now or contact local emergency help.',
      suggestions: ['Why do I feel low before my period?', 'How can I sleep better?', 'When should I see a doctor?'],
      urgent: false,
    }),
  },
  {
    id: 'products',
    match: /(pad|tampon|cup|period underwear|products?|which.*use|how.*insert|leak|dispose|bin)/i,
    answer: () => ({
      content:
        'There’s no single best product. Pads and period underwear are worn outside; tampons and cups are worn inside. Follow the product’s instructions, and never leave a tampon in longer than 8 hours. Want help choosing one for school, swimming, or sleep?',
      suggestions: ['What is toxic shock syndrome?', 'Can I swim on my period?', 'What should I keep in my bag?'],
      urgent: false,
    }),
  },
  {
    id: 'tss',
    match: /(toxic shock|tss)/i,
    answer: () => ({
      content:
        'Toxic shock syndrome is rare but serious. If you use a tampon and suddenly feel very unwell, with fever, vomiting, rash, or dizziness, remove it and get urgent medical help. Follow the package directions and never leave a tampon in over 8 hours.',
      suggestions: ['Which period product should I use?', 'Can I sleep with a tampon in?', 'When should I see a doctor?'],
      urgent: true,
    }),
  },
  {
    id: 'school-sport',
    match: /(school|sport|swim|gym|pe|exercise|dance|leak at school|uniform)/i,
    answer: () => ({
      content:
        'You can usually swim and play sports on your period. Choose a product that feels secure for that activity, and keep a spare with you. If pain or bleeding keeps you from school or sports, talk with a trusted adult or clinician.',
      suggestions: ['Can I swim on my period?', 'What should I keep in my bag?', 'Why is my period late?'],
      urgent: false,
    }),
  },
  {
    id: 'period-kit',
    match: /(what.*(keep|pack).*(bag|kit)|period kit|school bag|bag.*period|supplies.*school)/i,
    answer: () => ({
      content: 'A tiny period kit can have 2 pads or tampons, spare underwear, and a small pouch. Add what helps you feel comfortable, like tissues or a pain-care item you’re allowed to use. A school nurse or trusted adult may have supplies too.',
      suggestions: ['What if I leak at school?', 'Which product should I try?', 'How do I track my period?'],
      urgent: false,
    }),
  },
  {
    id: 'discharge',
    match: /(discharge|white stuff|wet|smell|odour|odor|itch|yeast|infection)/i,
    answer: () => ({
      content:
        'Vaginal discharge is often a normal part of the cycle and can change through the month. Ask a clinician if it has a strong new smell, itching, burning, unusual color, or pain. Avoid scented washes inside the vagina.',
      suggestions: ['Is discharge normal?', 'It itches, what should I do?', 'When should I see a doctor?'],
      urgent: false,
    }),
  },
  {
    id: 'doctor',
    match: /(doctor|gp\b|clinic|hospital|see someone|check.?up|abnormal|not normal)/i,
    answer: () => ({
      content:
        'It’s okay to ask for help. Talk with a clinician if pain stops normal activities, bleeding is very heavy or lasts over 7 days, or you go 3 months without a period. Bring a trusted person or write your questions down if that helps.',
      suggestions: ['How much bleeding is normal?', 'Is my pain normal?', 'My period is late'],
      urgent: false,
    }),
  },
  {
    id: 'tracking',
    match: /(track|log|calendar|predict|app|reminder|when.*next)/i,
    answer: ({ cycleDay }) => ({
      content: `Start with one thing: log the first day of your period. Add flow, cramps, or mood only if you want. ${cycleDay ? `Your tracker currently estimates cycle day ${cycleDay}.` : 'Add your last period start date to see an estimate.'} Predictions can be off; your own notes are more useful over time.`,
      suggestions: ['What is a fertile window?', 'How do I log my period?', "What's a normal cycle length?"],
      urgent: false,
    }),
  },
  {
    id: 'pregnancy',
    match: /(pregnan|contracept|birth control|pill|condom|sex)/i,
    answer: () => ({
      content:
        'If pregnancy or contraception is on your mind, a clinician or sexual-health clinic can give private, accurate options. If pregnancy is possible after sex, ask about a test and timing. You deserve help without judgement; a trusted adult can come with you if you want.',
      suggestions: ['My period is late', 'When should I see a doctor?', 'What is a normal cycle?'],
      urgent: false,
    }),
  },
  {
    id: 'emergency',
    match: /(suicid|kill myself|self.?harm|hurt myself|end my life|abuse|assault)/i,
    answer: () => ({
      content:
        'I’m glad you told me. You deserve help right now. Please tell a trusted adult nearby, like a parent, teacher, or counselor. If you’re in immediate danger or might hurt yourself, call your local emergency number or go to emergency care now. What’s one safe adult you can reach?',
      suggestions: ['I need to talk to someone', 'I feel overwhelmed', 'When should I see a doctor?'],
      urgent: true,
    }),
  },
  {
    id: 'sleep',
    match: /(sleep|tired|exhaust|energy|fatigue|iron)/i,
    answer: () => ({
      content:
        'A tiring week can have lots of causes, including sleep, stress, or heavy bleeding. Try steady meals and rest. If tiredness lasts, you feel faint, or get breathless easily, tell a trusted adult and ask a clinician about it.',
      suggestions: ['How can I sleep better?', 'I feel dizzy, what now?', 'When should I see a doctor?'],
      urgent: false,
    }),
  },
]

const fallbackSuggestions = ['How do I stop cramps?', 'What should I keep in my bag?', 'When should I see a doctor?']
const topicPriority: Record<string, number> = {
  emergency: 100,
  'heavy-bleeding': 95,
  tss: 90,
  pregnancy: 85,
  'first-period': 82,
  'period-kit': 80,
  'late-period': 78,
  cramps: 76,
  products: 74,
  discharge: 72,
  'school-sport': 70,
  sleep: 68,
  mood: 66,
  doctor: 64,
  tracking: 62,
  'cycle-basics': 60,
  greeting: 20,
  thanks: 10,
}
const followUpPattern = /^(and|also|what about|what if|how about|why|how|can i|is it|does it|will it|what now|what should i do|then|same|more|explain|that|it|okay|ok)\b/i
const broadTopics = new Set(['greeting', 'thanks', 'doctor', 'tracking', 'cycle-basics'])

function rankTopics(text: string) {
  return topics
    .map((topic) => ({ topic, match: text.match(topic.match) }))
    .filter((entry): entry is { topic: Topic; match: RegExpMatchArray } => entry.match !== null)
    .sort(
      (a, b) =>
        (topicPriority[b.topic.id] ?? 0) - (topicPriority[a.topic.id] ?? 0) || b.match[0].length - a.match[0].length,
    )
}

export function replyTo(message: string, context: ChatContext, previousUserMessage?: string): Answer {
  const text = message.trim()
  if (!text) {
    return {
      content: 'Ask me anything about periods, puberty or your cycle. No question is too small or too awkward.',
      suggestions: BASE_SUGGESTIONS,
      urgent: false,
    }
  }

  const ranked = rankTopics(text)

  if (ranked.length > 0) {
    const answers = ranked.map(({ topic }) => ({ topic, answer: topic.answer(context) }))
    const safetyAnswer = answers.find(({ answer }) => answer.urgent)
    if (safetyAnswer) return safetyAnswer.answer

    const wantsTwoAnswers = /\b(and|also|plus|as well as)\b/i.test(text)
    const secondary = answers.find(({ topic }) => topic.id !== answers[0].topic.id && !broadTopics.has(topic.id))
    if (wantsTwoAnswers && secondary) {
      return {
        content: `${answers[0].answer.content}\n\nAlso: ${secondary.answer.content}`,
        suggestions: [...new Set([...answers[0].answer.suggestions, ...secondary.answer.suggestions])].slice(0, 3),
        urgent: false,
      }
    }

    return answers[0].answer
  }

  if (previousUserMessage && followUpPattern.test(text)) {
    const previousTopic = rankTopics(previousUserMessage).find(({ topic }) => topic.id !== 'greeting' && topic.id !== 'thanks')
    if (previousTopic) {
      const label = previousTopic.topic.id.replaceAll('-', ' ')
      return {
        content: `Still asking about ${label}? Tell me the one detail you want help with.`,
        suggestions: previousTopic.topic.answer(context).suggestions.slice(0, 3),
        urgent: false,
      }
    }
  }

  return {
    content: 'I’m not sure I caught that. Is it about cramps, timing, products, school, or how you’re feeling? You can ask in a few words.',
    suggestions: fallbackSuggestions,
    urgent: /(bleed|pain|faint|dizzy|fever)/i.test(text),
  }
}
