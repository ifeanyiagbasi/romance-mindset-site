# The Romance Mindset: website

Website for The Romance Mindset YouTube channel. It's built to turn viewers into email subscribers, and later into buyers of the guide.

**Pages:** home · love language quiz (`/quiz`) · texting quiz (`/texting-quiz`) · date idea generator (`/date-ideas`) · advice articles (`/advice`) · link-in-bio (`/links`)

Built with Vite, React, Tailwind CSS and React Router. There's no backend: all content lives in plain files in `src/data/`.

---

## 1. Run it on your computer

You need [Node.js](https://nodejs.org) version 20 or newer.

```bash
npm install      # first time only
npm run dev      # starts the site at http://localhost:5173
```

To test on your phone, run `npm run dev -- --host`. Then open the `Network:` address it prints (e.g. `http://192.168.x.x:5173`) on a phone that's on the same Wi‑Fi.

Other commands:

```bash
npm run build    # makes the production version in /dist
npm run preview  # previews that production version locally
```

---

## 2. Settings: `src/config.js`

Start here. Everything you'll need to change lives in one file:

| Setting | What it does |
|---|---|
| `SITE_URL` | Your live address, e.g. `https://theromancemindset.com`. It's used for share links, SEO tags and the sitemap. **Update it when you get your domain.** |
| `YOUTUBE_URL` | Your channel link (header, footer, home page) |
| `LATEST_VIDEO_URL` | The "Watch my latest video" button on `/links` |
| `EMAIL_PROVIDER`, `EMAIL_FORM_ACTION` | Where email signups go (see section 4) |
| `PRODUCT_URL`, `PRODUCT_NAME` | Your guide's checkout link (see section 5) |

---

## 3. Edit the content

All content is in `src/data/`. Save a file and the dev server updates instantly.

| What | File |
|---|---|
| Love language quiz questions and results | `src/data/quizzes/loveLanguage.js` |
| Texting quiz | `src/data/quizzes/textingTooMuch.js` |
| Date ideas (54) | `src/data/dateIdeas.js` |
| Advice articles | `src/data/articles.js` |
| Link-in-bio buttons | `src/data/links.js` |
| Guide description and bullet points | `src/data/product.js` |

Each file has instructions at the top. A few tips:

- Text goes between quotes `'like this'`. If your text contains an apostrophe, use a curly one (`’`) or put the text in backticks `` `like this` ``.
- **Don't rename a quiz result's `key` or an article's `slug` after launch.** They are part of the URLs, so old shared links would break.
- Article bodies are written in **Markdown** (`## Heading`, `**bold**`, `- bullet`, `[link](/quiz)`). There's a cheat sheet at the top of `articles.js`.

### Add a new quiz

1. Copy `src/data/quizzes/textingTooMuch.js` to a new file, e.g. `redFlags.js`.
2. Change `id`, `path` (e.g. `/red-flags-quiz`), the questions and the results. Every option's `type` must match one of the result `key`s.
3. Open `src/data/quizzes/index.js`, import it and add it to the `quizzes` list.

That's it. The quiz page, the shareable result pages (`/red-flags-quiz/result/<key>`) and the sitemap entries are created automatically.

Optional quiz settings: `showBreakdown: true` shows percentage bars on the result, and `signsTitle` changes the heading above the bullet list.

### Change colours or fonts

The colours and fonts are set at the top of `src/index.css` (under `@theme`). Article styling is at the bottom of the same file. Fonts are loaded from Google Fonts in `index.html`.

---

## 4. Connect your email list

Until `EMAIL_FORM_ACTION` is set, signup forms run in **demo mode**: they show the success message but don't save anything. Pick one provider, then set both values in `src/config.js`:

**Formspree** (easiest, recommended to start)
1. Create a free form at [formspree.io](https://formspree.io) and copy its endpoint (`https://formspree.io/f/xxxxxxx`).
2. Set `EMAIL_PROVIDER = 'formspree'` and `EMAIL_FORM_ACTION = '<that URL>'`.
3. Each signup also records a `source` field (e.g. `home`, `love-language-result-words`, `product-waitlist-home`), so you can see which page it came from.

**MailerLite** (currently connected)
1. Forms → Embedded forms → create a form → open its HTML code.
2. Copy the `action="…"` URL (`https://assets.mailerlite.com/jsonp/…/subscribe`).
3. Set `EMAIL_PROVIDER = 'mailerlite'` and paste the URL.
4. In the form's settings in MailerLite, **turn off reCAPTCHA**. The site uses its own designed forms, which can't show MailerLite's captcha, so signups would be rejected. The site already has its own hidden spam trap.
5. Signups join whichever **group** the form is set to add people to. Change that in MailerLite, with no code changes needed.
6. The site's "First name" box is sent as MailerLite's built-in **Name** field. To be safe, also add a Name field to the form in MailerLite.
7. Every signup form on the site goes to this one form/group. MailerLite doesn't record which page someone signed up on.

**ConvertKit / Kit**
1. Create an inline form → Publish → HTML.
2. Copy the `action="…"` URL (`https://app.kit.com/forms/…/subscriptions`).
3. Set `EMAIL_PROVIDER = 'convertkit'` and paste the URL.

After connecting, **sign up once yourself on the live site** and check the address appears in your provider's dashboard. Formspree is built for this kind of site. MailerLite and Kit forms are designed mainly for their own embed code, so if a test signup doesn't arrive, switch to Formspree, or connect Formspree to your list through Zapier or Make.

The field mapping for each provider is in `src/lib/emailProviders.js`.

---

## 5. Launch the guide

Paste your Paystack or Selar checkout link into `PRODUCT_URL` in `src/config.js`. The "Coming soon / Notify me" box automatically becomes a **Get the guide** button, and a guide button appears on `/links`. You can optionally set `price` in `src/data/product.js` to show it on the button.

---

## 6. Deploy to Vercel (free)

**Option A: through GitHub (recommended, so it redeploys every time you push changes)**
1. Put this folder in a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New → Project** → import the repository.
3. Vercel detects Vite automatically (build command `npm run build`, output folder `dist`). Click **Deploy**.

**Option B: from your computer**
```bash
npx vercel          # follow the prompts; first time asks you to log in
npx vercel --prod   # publish to your live URL
```

**After the first deploy:**
- Add your custom domain in Vercel → Project → Settings → Domains.
- Set `SITE_URL` in `src/config.js` to that domain (or to your `*.vercel.app` address) and redeploy.
- Submit `https://yourdomain.com/sitemap.xml` in [Google Search Console](https://search.google.com/search-console).

`vercel.json` already makes deep links like `/quiz/result/words` work when opened directly.

---

## 7. SEO and share previews

- Every page sets its own title, description and Open Graph tags (`src/components/Seo.jsx`).
- `sitemap.xml` and `robots.txt` are generated automatically on every build from your quizzes and articles (see `vite.config.js`).
- **Link previews on WhatsApp, Facebook and X** always show the default title, description and image from `index.html`, because those apps don't run JavaScript. The default image is `public/og-image.jpg` (1200×630). Replace it with your own if you like, but keep it under 300 KB so WhatsApp shows it.
- Google does run JavaScript, so it sees each page's own title and description.

---

## Project structure

```
src/
  config.js              ← site settings
  data/                  ← all editable content
  components/
    layout/              Header, Footer, Layout
    quiz/                QuizEngine, QuizResult, scoring.js
    EmailSignup.jsx      reusable signup box
    ProductTeaser.jsx    "Coming soon" guide block
    ShareButtons.jsx     WhatsApp / copy link / native share
    Seo.jsx              per-page title + meta tags
    Markdown.jsx         renders article bodies
  lib/emailProviders.js  sends signups to your provider
  pages/                 one file per page
public/                  favicon, share image
```

No copyrighted images are used: all visuals are CSS gradients, SVG shapes and emoji.
