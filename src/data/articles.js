// ─────────────────────────────────────────────────────────────
//  ADVICE ARTICLES
//  To add an article, copy one of the objects below and change it.
//    slug:      the URL: /advice/<slug>  (lowercase, dashes, no spaces, never change after publishing)
//    date:      'YYYY-MM-DD' (newest shows first)
//    videoUrl:  the related YouTube video (leave '' if there isn't one).
//               YOUTUBE_URL = your channel page; the card then says "on our YouTube channel".
//    videoTitle: the video's title, shown on the card (only used for a specific video)
//    body:      written in Markdown between the backticks `...`
//
//  Markdown cheat sheet:
//    ## Heading          **bold**          *italic*
//    - bullet point      1. numbered       > quote
//    [link text](/quiz)  ← links starting with / stay on your site
// ─────────────────────────────────────────────────────────────

import { YOUTUBE_URL } from '../config.js'

export const articles = [
  {
    slug: 'stop-overthinking-texts',
    title: 'How to stop overthinking their texts',
    summary: 'Left on read, a “k.”, a reply that took six hours. Here’s how to stop decoding every message and get your peace back.',
    date: '2026-12-10',
    emoji: '📱',
    videoUrl: YOUTUBE_URL, // channel page for now: replace with this article's video link
    videoTitle: 'Why you overthink texts (and how to stop)',
    body: `
You send a message. You wait. Then you check whether they’ve read it, reread what you sent and start drafting theories. Sound familiar?

Overthinking texts is one of the most common things people tell us about, and it isn’t a sign you’re “too much”. It usually means you care, and you’re trying to get information from a format that has very little of it.

## Why texts drive us crazy

In person, you get tone of voice, facial expressions and body language. Over text, you get a few words and a timestamp. Your brain hates that gap, so it fills it in, usually with the worst-case story.

> A late reply is almost always about *their* day, not about *you*.

## 5 ways to get your peace back

1. **Read it once, then put the phone face down.** The fifth reread won’t reveal a secret meaning.
2. **Ask yourself what you actually know.** “They replied with one word” is a fact. “They’re losing interest” is a story.
3. **Match, don’t chase.** If they reply in a few hours, you don’t need to answer in seconds. Mirroring their pace keeps things balanced.
4. **Move important things off text.** Feelings, plans and anything that could be misread deserve a call or a face-to-face chat.
5. **Watch the pattern, not the message.** One dry reply means nothing. A month of them is information worth acting on.

## When it *is* worth saying something

If the inconsistency is constant and it’s making you anxious, say so kindly and directly:

- “Hey, I really like talking to you. I’m someone who likes a bit more back-and-forth. How do you feel about texting?”

The right person will meet you halfway. The wrong person will make you feel silly for asking, and that tells you something too.

Curious whether *you* might be the one texting too much? [Take our 1-minute texting quiz](/texting-quiz).
`,
  },
  {
    slug: 'small-habits-keep-spark-alive',
    title: '5 small habits that keep the spark alive',
    summary: 'Grand gestures are nice, but it’s the tiny, boring, everyday things that keep couples close. Start with these five.',
    date: '2026-12-03',
    emoji: '🔥',
    videoUrl: YOUTUBE_URL, // channel page for now: replace with this article's video link
    videoTitle: 'The tiny habits happy couples swear by',
    body: `
Most relationships don’t lose their spark in one dramatic moment. It fades slowly, through busy weeks, distracted evenings and a lot of “what do you want for dinner?”

The good news: it comes back the same way, one small habit at a time.

## 1. The six-second hug

Not a quick pat. A real hug that lasts long enough for both of you to actually relax into it. Do it when one of you leaves and when you come back home.

## 2. Ask a better question than “How was your day?”

Try:

- “What was the best part of today?”
- “What’s been on your mind lately?”
- “Anything you’re looking forward to this week?”

Better questions get real answers, and real answers keep you curious about each other.

## 3. Notice out loud

When your partner does something you appreciate, say it, even if it’s small. *“Thanks for making coffee, that made my morning.”* Appreciation that goes unsaid doesn’t count for much.

## 4. Keep one date on the calendar

It doesn’t have to be fancy. A walk, a new café, or a [random idea from our generator](/date-ideas). What matters is that it’s protected time that belongs to you two.

## 5. Put the phones away at dinner

This single change surprises people more than any other. Fifteen minutes of full attention every day adds up to a lot of connection.

> Love isn’t only a feeling you have. It’s also something you do, every day, in small ways.

Not sure which of these would mean the most to your partner? Their love language can tell you. [Take the quiz together](/quiz) and compare results.
`,
  },
  {
    slug: 'what-are-we-conversation',
    title: 'How to ask “what are we?” without scaring anyone off',
    summary: 'You’ve been seeing someone for a while and you need to know where it’s going. Here’s how to have the talk calmly and confidently.',
    date: '2026-11-26',
    emoji: '💬',
    videoUrl: YOUTUBE_URL, // channel page for now: replace with this article's video link
    videoTitle: 'How to have the “what are we” talk',
    body: `
There comes a point in every situationship where you need clarity. Asking for it isn’t needy. It’s respecting your own time.

The trick is *how* you ask.

## Before you have the talk

**Get clear on what you want.** Are you looking for exclusivity? A label? Just to know you’re on the same page? You can’t ask for something you haven’t named to yourself first.

**Pick the right moment.** Not over text, not in the middle of an argument and not right after a big romantic moment. Choose a calm, private and relaxed time.

## How to bring it up

Keep it simple, honest and about *you*:

- “I’ve really enjoyed getting to know you, and I’m starting to catch feelings. I’d love to know where your head is at.”
- “I’m at the point where I’m only interested in seeing you. How do you feel about that?”

Notice what’s missing: pressure, ultimatums and accusations. You’re sharing where you stand and inviting them to do the same.

## Listen to the answer, really

If they say they’re on the same page, great. Enjoy it.

If they’re unsure, ask what they need. Some people genuinely need a little more time.

If the answer is vague, or the same “I don’t like labels” for months on end, believe it.

> Someone who wants to be with you won’t leave you confused about it for long.

## Whatever happens, you win

Either you get the relationship you want, or you get your time back to find it. Both are better than wondering.

Want more guidance like this? Sign up below and we’ll send it straight to your inbox.
`,
  },
]

export const sortedArticles = [...articles].sort((a, b) => b.date.localeCompare(a.date))
export const getArticle = (slug) => articles.find((a) => a.slug === slug)
export const readingTime = (body) => Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 220))
