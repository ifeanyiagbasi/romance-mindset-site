// ─────────────────────────────────────────────────────────────
//  PRODUCT TEASER CONTENT
//  The checkout link and product name live in src/config.js (PRODUCT_URL, PRODUCT_NAME).
//  While PRODUCT_URL is empty, the site shows "Coming soon" + a Notify-me signup.
//  Once you add the link, it shows a "Get the guide" button instead.
// ─────────────────────────────────────────────────────────────

export default {
  tagline: 'A short, practical guide to dating with confidence and loving with intention.',
  bullets: [
    'Know what you want (and spot who can give it)',
    'Texting, first dates and the “what are we?” talk',
    'Simple habits that keep the spark alive',
  ],
  price: '', // e.g. '₦5,000' or '$9': shown on the button once PRODUCT_URL is set
  comingSoonNote: 'Join the waitlist and be the first to know when it launches.',
}
