// ─────────────────────────────────────────────────────────────
//  SITE SETTINGS: edit these values, everything else reads from here
// ─────────────────────────────────────────────────────────────

export const SITE_NAME = 'The Romance Mindset'
export const SITE_TAGLINE = 'Love smarter, not harder.'

// Your live domain, with no trailing slash. Used for canonical URLs and share tags.
// If you deploy to Vercel without a custom domain yet, use e.g. 'https://romance-mindset.vercel.app'
export const SITE_URL = 'https://romance-mindset-site.vercel.app'

// Your YouTube channel and the video you're promoting right now (used on /links)
export const YOUTUBE_URL = 'https://www.youtube.com/@TheRomanceMindset'
export const LATEST_VIDEO_URL = 'https://youtu.be/dd2x_YW6D4Q'

// ─────────────────────────────────────────────────────────────
//  EMAIL SIGNUP
// ─────────────────────────────────────────────────────────────
// Leave EMAIL_FORM_ACTION empty ('') while testing: the form then pretends to succeed
// (demo mode) so you can see how it behaves. Once you paste a real URL, it submits for real.
//
// Pick ONE provider and set both values below:
//
// 1) FORMSPREE (easiest)
//    - Create a form at https://formspree.io → copy the endpoint, e.g. https://formspree.io/f/abcdwxyz
//    - EMAIL_PROVIDER = 'formspree'
//
// 2) MAILERLITE
//    - Forms → Embedded forms → create a form → open "HTML code".
//    - Find the <form action="..."> URL. It looks like:
//      https://assets.mailerlite.com/jsonp/123456/forms/987654321/subscribe
//    - EMAIL_PROVIDER = 'mailerlite'
//
// 3) CONVERTKIT (now called Kit)
//    - Grow → Landing Pages & Forms → create an inline form → Publish → HTML.
//    - Find the <form action="..."> URL. It looks like:
//      https://app.kit.com/forms/1234567/subscriptions
//    - EMAIL_PROVIDER = 'convertkit'
//
// Each provider expects different field names; src/lib/emailProviders.js handles that for you.

// The one promise every signup form makes. Change it here and every form updates.
export const EMAIL_PROMISE = 'Free weekly relationship tips and date ideas, straight to your inbox.'
export const EMAIL_PROVIDER = 'mailerlite' // 'formspree' | 'mailerlite' | 'convertkit'
export const EMAIL_FORM_ACTION = 'https://assets.mailerlite.com/jsonp/2864594/forms/206679552707004307/subscribe'

// ─────────────────────────────────────────────────────────────
//  PRODUCT
// ─────────────────────────────────────────────────────────────
// When your guide is ready, paste your Paystack or Selar checkout link here.
// While it's empty, the site shows "Coming soon" with a Notify-me signup instead.
export const PRODUCT_NAME = 'The Romance Mindset Guide'
export const PRODUCT_URL = ''
