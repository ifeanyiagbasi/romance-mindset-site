// ─────────────────────────────────────────────────────────────
//  LOVE LANGUAGE QUIZ
//  Edit questions/results freely. Rules:
//   - every option needs `text` and `type` (one of the result keys below)
//   - result `key` becomes the share URL: /quiz/result/<key>
//   - don't rename keys after launch, or old shared links will break
// ─────────────────────────────────────────────────────────────

export default {
  id: 'love-language',
  path: '/quiz',
  title: 'What’s your love language?',
  intro:
    '14 quick questions about the little moments that make you feel loved. Be honest: there are no wrong answers, just your answers.',
  minutes: 3,
  emoji: '💞',
  seo: {
    title: 'Free Love Language Quiz',
    description: 'Find out how you most like to give and receive love. 14 quick questions, instant free result.',
  },
  // Shown above the email signup under the result
  upsell: {
    title: 'Get your full love language report + tips for your partner',
    subtitle:
      'A deeper breakdown of your result, what drains you, and simple ways your partner can love you better. Free, straight to your inbox.',
    buttonLabel: 'Send me my full report',
  },
  showBreakdown: true,

  results: [
    {
      key: 'words',
      name: 'Loving Words',
      emoji: '💬',
      headline: 'You feel most loved when love is said out loud.',
      description:
        'Kind, specific words stay with you for days. A “thinking of you” text, being told exactly what someone admires about you, or hearing “I’m proud of you” at the right moment fills your cup. Harsh words, or never hearing any appreciation at all, hit you harder than they would most people.',
      signs: ['You save sweet texts and reread them', 'Compliments about who you are mean more than about how you look', 'Silence after an argument feels heavy'],
      shareText: 'My love language is Loving Words 💬 What’s yours?',
    },
    {
      key: 'time',
      name: 'Undivided Time',
      emoji: '⏳',
      headline: 'You feel most loved when someone is fully present with you.',
      description:
        'For you, attention is the gift. A long walk, a phone-free dinner, a conversation that runs past midnight: that’s romance. It isn’t about doing anything fancy. It’s about being someone’s priority, and feeling like they actually want to be there.',
      signs: ['Phones at the dinner table bother you', 'Cancelled plans sting more than they “should”', 'Your favourite dates are the slow ones'],
      shareText: 'My love language is Undivided Time ⏳ What’s yours?',
    },
    {
      key: 'gifts',
      name: 'Thoughtful Gifts',
      emoji: '🎁',
      headline: 'You feel most loved when someone shows they were thinking of you.',
      description:
        'It’s never about the price tag. It’s the proof that you were on someone’s mind when you weren’t around. The snack they remembered you like, the book they spotted, the tiny souvenir: each one says “I see you, I know you.” Forgotten occasions can feel like being forgotten.',
      signs: ['You keep little keepsakes for years', 'You remember what people casually mention wanting', 'Empty-handed birthdays feel quietly painful'],
      shareText: 'My love language is Thoughtful Gifts 🎁 What’s yours?',
    },
    {
      key: 'acts',
      name: 'Helpful Actions',
      emoji: '🤝',
      headline: 'You feel most loved when someone makes your life lighter.',
      description:
        'Talk is nice, but follow-through is everything. When someone handles a task before you ask, fixes the thing that’s been bugging you, or takes over so you can rest, you feel deeply cared for. Broken promises and “I’ll do it later” can feel like you’re on your own.',
      signs: ['Being helped without asking melts you', 'You show love by doing things for people', 'Unreliability is a big turn-off'],
      shareText: 'My love language is Helpful Actions 🤝 What’s yours?',
    },
    {
      key: 'touch',
      name: 'Physical Closeness',
      emoji: '🫶',
      headline: 'You feel most loved through warmth and closeness.',
      description:
        'A hand on your back, a long hug, sitting close on the couch: touch is how you feel safe and connected. It doesn’t have to be grand; small, everyday affection says more to you than words. When someone feels distant physically, you notice right away.',
      signs: ['You reach for your partner without thinking', 'A good hug can fix a bad day', 'Cold or distant body language worries you'],
      shareText: 'My love language is Physical Closeness 🫶 What’s yours?',
    },
  ],

  questions: [
    {
      question: 'It’s been a rough week. What would make you feel most cared for?',
      options: [
        { text: 'They tell you how proud they are of how you’re handling it', type: 'words' },
        { text: 'They clear their evening just to be with you, phone away', type: 'time' },
        { text: 'They show up with your favourite snack “because it made me think of you”', type: 'gifts' },
        { text: 'They quietly take a chore off your plate without being asked', type: 'acts' },
        { text: 'A long hug where they don’t let go first', type: 'touch' },
      ],
    },
    {
      question: 'Your birthday is coming up. Which would mean the most?',
      options: [
        { text: 'A whole day planned around doing things together', type: 'time' },
        { text: 'A present that proves they’ve been paying attention all year', type: 'gifts' },
        { text: 'A heartfelt letter about what you mean to them', type: 'words' },
        { text: 'Being cuddled up close all evening', type: 'touch' },
        { text: 'They handle every detail so you don’t lift a finger', type: 'acts' },
      ],
    },
    {
      question: 'Which of these would hurt you the most?',
      options: [
        { text: 'Never hearing “I appreciate you”', type: 'words' },
        { text: 'Them scrolling their phone while you’re talking', type: 'time' },
        { text: 'Them forgetting a special occasion completely', type: 'gifts' },
        { text: 'Them promising to help, then not following through', type: 'acts' },
        { text: 'Them pulling away when you reach for their hand', type: 'touch' },
      ],
    },
    {
      question: 'A perfect lazy Sunday together looks like…',
      options: [
        { text: 'Tangled up under a blanket all morning', type: 'touch' },
        { text: 'They make breakfast while you sleep in', type: 'acts' },
        { text: 'A long walk and a conversation that goes everywhere', type: 'time' },
        { text: 'Lots of little “I love this about you” moments', type: 'words' },
        { text: 'They come back from the shop with a small surprise for you', type: 'gifts' },
      ],
    },
    {
      question: 'When you want to show someone you love them, you usually…',
      options: [
        { text: 'Do something practical to make their life easier', type: 'acts' },
        { text: 'Tell them, out loud or in a long text', type: 'words' },
        { text: 'Pick out something you know they’ll love', type: 'gifts' },
        { text: 'Reach for their hand, a hug, a shoulder squeeze', type: 'touch' },
        { text: 'Make space in your schedule just for them', type: 'time' },
      ],
    },
    {
      question: 'Your partner is away for a week. What keeps you feeling connected?',
      options: [
        { text: 'Sweet good-morning and goodnight messages', type: 'words' },
        { text: 'A daily video call where you have their full attention', type: 'time' },
        { text: 'A little souvenir they picked out just for you', type: 'gifts' },
        { text: 'Honestly? Counting down to the hug at the airport', type: 'touch' },
        { text: 'They sorted things out before leaving so your week is easier', type: 'acts' },
      ],
    },
    {
      question: 'After an argument, what helps you feel okay again?',
      options: [
        { text: 'A sincere, specific apology', type: 'words' },
        { text: 'A hug that says “we’re fine”', type: 'touch' },
        { text: 'Sitting down and really talking it through, no distractions', type: 'time' },
        { text: 'Seeing them actually change what caused the problem', type: 'acts' },
        { text: 'A small peace offering: flowers, a treat, a note', type: 'gifts' },
      ],
    },
    {
      question: 'When do you feel most noticed by someone?',
      options: [
        { text: 'When they name exactly what they admire about you', type: 'words' },
        { text: 'When they remember a tiny thing you wanted and get it', type: 'gifts' },
        { text: 'When they see you’re stressed and step in to help', type: 'acts' },
        { text: 'When they ask about something you mentioned last week', type: 'time' },
        { text: 'When they reach for you across a crowded room', type: 'touch' },
      ],
    },
    {
      question: 'You’ve had a big win at work. The best celebration is…',
      options: [
        { text: 'A night out, just the two of you', type: 'time' },
        { text: 'Them hyping you up to everyone they know', type: 'words' },
        { text: 'A little “congratulations” present', type: 'gifts' },
        { text: 'Being scooped up into a big celebratory hug', type: 'touch' },
        { text: 'They cook your favourite meal so you can just relax', type: 'acts' },
      ],
    },
    {
      question: 'What does romance look like on an ordinary weekday?',
      options: [
        { text: 'Coming home to find they’ve already handled dinner', type: 'acts' },
        { text: 'Random kisses as you pass each other in the kitchen', type: 'touch' },
        { text: 'A “thinking of you” text in the middle of the day', type: 'words' },
        { text: 'A little treat they spotted and knew you’d like', type: 'gifts' },
        { text: 'Phones down for an hour, just catching up', type: 'time' },
      ],
    },
    {
      question: 'Early on, what makes you think “they really like me”?',
      options: [
        { text: 'They’re open about how they feel and generous with compliments', type: 'words' },
        { text: 'They always make time, even when they’re busy', type: 'time' },
        { text: 'They bring small, thoughtful things to dates', type: 'gifts' },
        { text: 'They offer to help with something without you asking', type: 'acts' },
        { text: 'They’re affectionate: holding hands, sitting close', type: 'touch' },
      ],
    },
    {
      question: 'What would you secretly love more of in a relationship?',
      options: [
        { text: 'Spontaneous affection', type: 'touch' },
        { text: 'Encouragement and appreciation', type: 'words' },
        { text: 'Teamwork on the boring stuff', type: 'acts' },
        { text: 'Real, uninterrupted time together', type: 'time' },
        { text: 'Little surprises “just because”', type: 'gifts' },
      ],
    },
    {
      question: 'You’re feeling insecure about the relationship. What reassures you fastest?',
      options: [
        { text: 'Hearing them say clearly that they’re all in', type: 'words' },
        { text: 'Being pulled in close', type: 'touch' },
        { text: 'Them choosing you over other plans', type: 'time' },
        { text: 'Them consistently doing what they said they’d do', type: 'acts' },
        { text: 'A meaningful keepsake that shows they think about your future', type: 'gifts' },
      ],
    },
    {
      question: 'What would make an anniversary unforgettable?',
      options: [
        { text: 'A gift that tells the story of your relationship', type: 'gifts' },
        { text: 'A weekend away with zero distractions', type: 'time' },
        { text: 'Hearing all the reasons they’d choose you again', type: 'words' },
        { text: 'They plan and handle everything, start to finish', type: 'acts' },
        { text: 'A slow dance in the living room', type: 'touch' },
      ],
    },
  ],
}
