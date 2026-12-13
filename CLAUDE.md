# The Romance Mindset: website

Website for the faceless YouTube channel **The Romance Mindset** (relationship and dating advice).
Its job: turn YouTube viewers into **email subscribers**, and later into **buyers of a digital guide**.
Design mobile first: most visitors arrive from YouTube on their phones.

- Live: https://romance-mindset-site.vercel.app
- Repo: https://github.com/ifeanyiagbasi/romance-mindset-site (branch `main`)
- Channel: https://www.youtube.com/@TheRomanceMindset

## Stack

- Vite 8 + React 19 + React Router 8 (import from `react-router`, not `react-router-dom`)
- Tailwind CSS v4 via `@tailwindcss/vite`. Design tokens live in `@theme` in `src/index.css`; there is no `tailwind.config.js`.
- `react-markdown` renders articles. `@vercel/analytics` counts page views.
- No backend: all content is in JS data files. Static deploy on Vercel.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/, plus sitemap.xml and robots.txt
npm run preview
```

## Pages (routes are in `src/App.jsx`)

| Route | What it is |
|---|---|
| `/` | Home: hero, cards, YouTube link, email signup |
| `/quiz`, `/quiz/result/:type` | Love language quiz: 14 original questions, 5 types, % breakdown |
| `/texting-quiz`, `/texting-quiz/result/:type` | "Am I texting too much?": 8 questions, 3 outcomes |
| `/date-ideas` | Filter by budget/setting/vibe, random pick with card animation (54 ideas) |
| `/advice`, `/advice/:slug` | Markdown articles, each ending with a video card and a signup |
| `/links` | Link-in-bio page (standalone, outside the main Layout) |

Quiz routes are generated from the quiz registry. A result URL carries scores as `?s=a-b-c-d-e`, so a shared link shows the same breakdown.

## Where things live

**Config:** `src/config.js` is the one place for URLs and switches:
- `SITE_URL`, `YOUTUBE_URL`, `LATEST_VIDEO_URL`
- `EMAIL_PROVIDER`, `EMAIL_FORM_ACTION`, `EMAIL_PROMISE`
- `PRODUCT_NAME`, `PRODUCT_URL`

**Content** (`src/data/`):
- `quizzes/index.js`: the quiz registry. Add a quiz file and register it here; routes are created automatically.
- `quizzes/loveLanguage.js`, `quizzes/textingTooMuch.js`: questions and results. An option has either `type` (+1 to that result) or a `scores` object.
- `dateIdeas.js`: `FILTERS` plus the ideas. `vibe` is an array, and every filter combination should have at least one idea.
- `articles.js`: Markdown articles with slug, date, videoUrl and videoTitle.
- `links.js`: buttons on `/links`.
- `product.js`: copy for the guide teaser.

**Code:**
- `src/components/EmailSignup.jsx`: the reusable signup form (variants card/dark/plain). It includes a honeypot field.
- `src/lib/emailProviders.js`: how the form posts to each provider; demo mode when `EMAIL_FORM_ACTION` is empty.
- `src/components/ProductTeaser.jsx`: "Coming soon" with a Notify me signup, or a buy button once `PRODUCT_URL` is set.
- `src/components/quiz/`:
  - `QuizEngine.jsx` and `QuizResult.jsx`: the reusable quiz engine;
  - `scoring.js`: the scoring logic. The tie-break picks the most recently chosen tied result; percentages use the largest-remainder method.
- `src/components/Seo.jsx`: sets title, meta and OG tags per page. It is a custom component because react-helmet-async doesn't support React 19.
- `src/components/layout/`: Header, Footer and Layout (scroll-to-top, Suspense for lazy pages).
- `vite.config.js`: a build plugin that replaces `%SITE_URL%` in `index.html` and generates `sitemap.xml` and `robots.txt` from the quiz and article data.
- `public/og-image.jpg`: 1200×630 share image. Keep it under about 300KB so WhatsApp shows it.

## MailerLite (email)

- All signup forms post to the MailerLite embedded-form endpoint in `EMAIL_FORM_ACTION` (account 2864594, form 206679552707004307) with `fetch`. The endpoint allows CORS and returns JSON.
- Fields sent: `fields[email]`, `fields[name]` (only when filled), `ml-submit=1`, `anticsrf=true`. The site keeps its own design; MailerLite's HTML embed is not used.
- In MailerLite, **reCAPTCHA must stay OFF** on that form: the site can't complete a captcha, and signups would fail with "briefly unavailable". The form has a Name field and adds subscribers to one group.
- Real signups were tested and work.
- The "Notify me" box for the guide uses the same form, so waitlist signups go to the same group. A separate form could be added later.
- Signup copy must only promise what is actually sent: "Free weekly relationship tips and date ideas, straight to your inbox." Don't promise reports, cheat sheets or a set number of ideas.

## Vercel (hosting and analytics)

- The GitHub repo is connected to Vercel: **every push to `main` auto-deploys**, live in under a minute.
- `vercel.json` rewrites all paths to `index.html` so deep links work in the SPA.
- Web Analytics is enabled in the Vercel project, and `<Analytics />` is mounted in `src/main.jsx`. It counts client-side route changes too, and it doesn't count visits from localhost.

## Gotchas

- In `useEffect`, use braces: write `useEffect(() => { window.scrollTo(0, 0) })`. Without them, `scrollTo` returns a Promise in new Chrome, React treats it as a cleanup function, and the page crashes.
- Quiz routes render `QuizPage` and `QuizResult` with `key={quiz.id}` so state doesn't carry over between quizzes.
- Use only original content and no copyrighted images. In particular, don't copy the official 5 Love Languages wording.
- To test the mobile layout, use a 390px viewport. Headless Chrome's `--window-size` can't go below 500px, so use DevTools device emulation.

## Done so far

1. Built the whole site in phases: layout, home, quiz engine, both quizzes, date ideas, advice, links page, SEO, README.
2. Set the YouTube URLs and `SITE_URL`, created the GitHub repo, and deployed on Vercel.
3. Connected every signup form to MailerLite, with reCAPTCHA off and a Name field added, and tested a real signup.
4. Rewrote the signup copy so it only promises weekly tips and date ideas.
5. Pointed article video links at the channel page; the card then reads "More relationship advice on our YouTube channel".
6. Added Vercel Web Analytics.

## Still to do

- Replace each article's `videoUrl: YOUTUBE_URL` in `src/data/articles.js` with its real video link; the card will then show `videoTitle`.
- When the guide launches, set `PRODUCT_URL` (and the `price` in `product.js`).
- Maybe: reword the `/links` button "Get weekly love notes by email", and use a separate MailerLite form or group for the waitlist.

## Working preferences

- Show a short plan before bigger changes. Build in steps and check each one in the dev server.
- Commit and push only when asked. Commit messages end with the Co-Authored-By line.
- After a push, confirm the change is live on the Vercel URL.
