// ─────────────────────────────────────────────────────────────
//  LINK-IN-BIO BUTTONS  (/links)
//  Reorder, add or remove freely.
//    to:   a page on this site, e.g. '/quiz'
//    href: an outside link, e.g. a YouTube video (opens in a new tab)
//    '#signup' jumps to the email box at the bottom of the /links page
//  The first link gets the highlighted style.
// ─────────────────────────────────────────────────────────────
import { LATEST_VIDEO_URL } from '../config'

export const links = [
  { label: 'Take the free love language quiz', emoji: '💞', to: '/quiz' },
  { label: 'Watch my latest video', emoji: '🎬', href: LATEST_VIDEO_URL },
  { label: 'Find your next date idea', emoji: '🎲', to: '/date-ideas' },
  { label: 'Are you texting too much?', emoji: '📱', to: '/texting-quiz' },
  { label: 'Read the advice', emoji: '📖', to: '/advice' },
  { label: 'Get weekly love notes by email', emoji: '💌', to: '#signup' },
]
