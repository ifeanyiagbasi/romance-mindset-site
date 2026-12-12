import { Link } from 'react-router'
import Seo from '../components/Seo'
import EmailSignup from '../components/EmailSignup'
import { Blobs, HeartIcon, YouTubeIcon } from '../components/ui/Decor'
import { links } from '../data/links'
import { PRODUCT_NAME, PRODUCT_URL, SITE_NAME, SITE_TAGLINE, YOUTUBE_URL } from '../config'

const base =
  'flex min-h-16 w-full items-center gap-3 rounded-2xl px-5 text-left text-base font-semibold transition duration-200 active:scale-[0.97]'

function LinkButton({ link, primary, index }) {
  const cls = `${base} animate-fade-up ${
    primary
      ? 'bg-wine-700 text-cream shadow-lg shadow-wine-900/20 hover:bg-wine-800'
      : 'bg-white text-wine-900 ring-1 ring-wine-100 hover:ring-wine-300 hover:bg-wine-50'
  }`
  const style = { animationDelay: `${index * 60}ms` }
  const inner = (
    <>
      <span className="text-2xl" aria-hidden="true">{link.emoji}</span>
      <span className="flex-1">{link.label}</span>
      <span aria-hidden="true" className="opacity-60">→</span>
    </>
  )

  if (link.href)
    return <a href={link.href} target="_blank" rel="noopener noreferrer" className={cls} style={style}>{inner}</a>
  if (link.to.startsWith('#'))
    return <a href={link.to} className={cls} style={style}>{inner}</a>
  return <Link to={link.to} className={cls} style={style}>{inner}</Link>
}

/** Link-in-bio page: deliberately has no header/footer so it loads fast and stays focused. */
export default function Links() {
  const productLink = PRODUCT_URL
    ? { label: `Get ${PRODUCT_NAME}`, emoji: '📕', href: PRODUCT_URL }
    : null
  const all = productLink ? [links[0], productLink, ...links.slice(1)] : links

  return (
    <div className="relative isolate min-h-dvh overflow-hidden">
      <Seo title="Links" description={`${SITE_NAME}: quizzes, date ideas, advice and the latest videos, all in one place.`} />
      <Blobs />

      <main className="mx-auto max-w-md px-4 pt-12 pb-10">
        <header className="text-center">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-wine-500 to-wine-800 text-cream shadow-xl shadow-wine-900/25">
            <HeartIcon className="h-9 w-9" />
          </div>
          <h1 className="mt-4 text-3xl font-semibold">{SITE_NAME}</h1>
          <p className="mt-1 text-muted">{SITE_TAGLINE} Relationship &amp; dating advice.</p>
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-[#d9302c] hover:bg-white"
          >
            <YouTubeIcon /> Subscribe on YouTube
          </a>
        </header>

        <nav className="mt-6 flex flex-col gap-3" aria-label="Links">
          {all.map((link, i) => (
            <LinkButton key={link.label} link={link} primary={i === 0} index={i} />
          ))}
        </nav>

        <div id="signup" className="scroll-mt-6">
          <EmailSignup className="mt-10" variant="dark" source="links" />
        </div>

        <footer className="mt-10 text-center text-xs text-muted">
          <Link to="/" className="font-semibold text-wine-700 hover:text-wine-900">Visit the full site →</Link>
          <p className="mt-3">© {new Date().getFullYear()} {SITE_NAME}. We never share your email.</p>
        </footer>
      </main>
    </div>
  )
}
