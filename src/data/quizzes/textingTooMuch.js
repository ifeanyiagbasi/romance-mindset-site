// ─────────────────────────────────────────────────────────────
//  "ARE YOU TEXTING TOO MUCH?" MINI QUIZ
//  Same format as loveLanguage.js. Each option's `type` is one of the 3 result keys.
// ─────────────────────────────────────────────────────────────

export default {
  id: 'texting',
  path: '/texting-quiz',
  title: 'Are you texting too much?',
  intro: '8 honest questions about your texting habits. We promise to be kind… mostly.',
  minutes: 1,
  emoji: '📱',
  seo: {
    title: 'Are You Texting Too Much? (Quiz)',
    description: 'Overtexter, sweet-spot texter or total mystery? Take the 1-minute texting quiz and find out.',
  },
  upsell: {
    title: 'Get the free “What to text instead” cheat sheet',
    subtitle: 'Easy, natural messages for every stage of dating, from first “hey” to keeping the spark alive. Sent to your inbox.',
    buttonLabel: 'Send me the cheat sheet',
  },
  showBreakdown: false,
  signsTitle: 'Try this',

  results: [
    {
      key: 'too-much',
      name: 'The Enthusiastic Overtexter',
      emoji: '🏃‍♀️',
      headline: 'Your thumbs are working overtime, and honestly, it comes from a good place.',
      description:
        'You’re warm, expressive and genuinely excited about people, and that’s a lovely quality. But when every thought becomes a text, the other person can feel pressure to keep up, and there’s less left to talk about when you’re actually together. Slowing down a little isn’t playing games. It’s leaving room for them to come to you.',
      signs: [
        'Match their energy: roughly mirror how often and how much they text',
        'Save the best stories for in person or a call',
        'One follow-up is fine. Three in a row is a monologue',
      ],
      shareText: 'Apparently I’m “The Enthusiastic Overtexter” 🏃‍♀️😅 Are you texting too much?',
    },
    {
      key: 'just-right',
      name: 'The Sweet-Spot Texter',
      emoji: '✨',
      headline: 'Not too much, not too little. Your texting game is balanced.',
      description:
        'You text because you want to, not because you’re anxious or keeping score. You reply when you can, you don’t overthink a “haha”, and you leave space for real conversation. People feel relaxed talking to you, which is exactly what makes them want to keep talking.',
      signs: [
        'Keep it up: consistency beats intensity',
        'Use voice notes or calls for the deeper stuff',
        'Keep checking in on how they like to communicate, since everyone’s different',
      ],
      shareText: 'I’m a Sweet-Spot Texter ✨ Are you texting too much?',
    },
    {
      key: 'too-little',
      name: 'The Mystery Novel',
      emoji: '🕵️',
      headline: 'Getting a text from you is a rare and precious event.',
      description:
        'You’re not cold. You probably just live in the real world and forget your phone exists. That can be refreshing! But to someone who’s into you, long silences and one-word replies can read as “not interested”, even when you are. A little more effort can go a long way.',
      signs: [
        'Send one “this made me think of you” message a day',
        'Reply with a question, not just “lol” or “k”',
        'If you’re busy, say so. “Crazy day, call you tonight?” works wonders',
      ],
      shareText: 'I got “The Mystery Novel” 🕵️ on the texting quiz. Are you texting too much?',
    },
  ],

  questions: [
    {
      question: 'You sent a text 20 minutes ago. Still no reply. You…',
      options: [
        { text: 'Send a “??” and a meme to keep the momentum going', type: 'too-much' },
        { text: 'Get on with your day. They’ll reply when they’re free', type: 'just-right' },
        { text: 'Wait, you texted first? That’s growth', type: 'too-little' },
      ],
    },
    {
      question: 'How long are your usual messages?',
      options: [
        { text: 'About as long as theirs, give or take', type: 'just-right' },
        { text: '“k”', type: 'too-little' },
        { text: 'Paragraphs. Sometimes several. With footnotes', type: 'too-much' },
      ],
    },
    {
      question: 'They’ve read your message but haven’t replied. You…',
      options: [
        { text: 'Screenshot it to the group chat for urgent analysis', type: 'too-much' },
        { text: 'Didn’t notice. Your notifications have been off since 2019', type: 'too-little' },
        { text: 'Feel slightly curious, then forget about it', type: 'just-right' },
      ],
    },
    {
      question: 'Something funny happens at work. You…',
      options: [
        { text: 'Send one quick message and save the full story for later', type: 'just-right' },
        { text: 'Text them a live play-by-play, 14 messages long', type: 'too-much' },
        { text: 'Plan to tell them someday. Maybe', type: 'too-little' },
      ],
    },
    {
      question: 'Your good-morning text routine is…',
      options: [
        { text: 'Good-morning texts are a myth', type: 'too-little' },
        { text: '“Morning! How did you sleep? Breakfast? Did you see my 3am message?”', type: 'too-much' },
        { text: 'A cute good morning sometimes, when you feel like it', type: 'just-right' },
      ],
    },
    {
      question: 'When did you last double-text?',
      options: [
        { text: 'Does right now count?', type: 'too-much' },
        { text: 'Once in a while, when it actually mattered', type: 'just-right' },
        { text: 'Double-text? You barely single-text', type: 'too-little' },
      ],
    },
    {
      question: 'They reply “haha”. How do you take it?',
      options: [
        { text: 'Cool, they found it funny. Moving on', type: 'just-right' },
        { text: 'You haven’t opened it yet, to be honest', type: 'too-little' },
        { text: 'Did they hate it? You rewrite your next text four times', type: 'too-much' },
      ],
    },
    {
      question: 'Your phone’s weekly screen-time report says…',
      options: [
        { text: 'Let’s just say messaging is a full-time job', type: 'too-much' },
        { text: 'Your phone is mostly a very expensive alarm clock', type: 'too-little' },
        { text: 'A pretty reasonable amount, actually', type: 'just-right' },
      ],
    },
  ],
}
