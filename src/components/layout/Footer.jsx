import { Link } from 'react-router'
import { SITE_NAME, YOUTUBE_URL } from '../../config'
import { YouTubeIcon } from '../ui/Decor'

export default function Footer() {
  return (
    <footer className="mt-20 bg-wine-900 text-wine-100">
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xs">
            <p className="font-serif text-xl font-semibold text-cream">{SITE_NAME}</p>
            <p className="mt-2 text-sm text-wine-200">Love smarter, not harder.</p>
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-cream/10 px-5 text-sm font-semibold text-cream hover:bg-cream/20"
            >
              <YouTubeIcon /> Watch on YouTube
            </a>
          </div>

          <nav className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm" aria-label="Footer">
            <Link to="/quiz" className="hover:text-cream">Love language quiz</Link>
            <Link to="/texting-quiz" className="hover:text-cream">Texting quiz</Link>
            <Link to="/date-ideas" className="hover:text-cream">Date ideas</Link>
            <Link to="/advice" className="hover:text-cream">Advice</Link>
            <Link to="/links" className="hover:text-cream">All links</Link>
          </nav>
        </div>

        <div className="mt-10 border-t border-cream/10 pt-6 text-xs text-wine-200">
          <p>🔒 Privacy: we only use your email to send you what you signed up for. We never share or sell it, and you can unsubscribe anytime.</p>
          <p className="mt-2">© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
