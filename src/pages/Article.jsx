import { Link, useParams } from 'react-router'
import Seo from '../components/Seo'
import Markdown from '../components/Markdown'
import EmailSignup from '../components/EmailSignup'
import { YouTubeIcon } from '../components/ui/Decor'
import { YOUTUBE_URL } from '../config'
import { getArticle, readingTime, sortedArticles } from '../data/articles'
import { formatDate } from './AdviceList'
import NotFound from './NotFound'

export default function Article() {
  const { slug } = useParams()
  const article = getArticle(slug)
  if (!article) return <NotFound />

  const more = sortedArticles.filter((a) => a.slug !== slug).slice(0, 2)
  // Linking to the channel page rather than a specific video? Then don't name a video on the card.
  const isChannel = article.videoUrl === YOUTUBE_URL

  return (
    <article className="mx-auto max-w-2xl px-4 pt-8 pb-6 sm:pt-14">
      <Seo title={article.title} description={article.summary} type="article" />

      <Link to="/advice" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-wine-700 hover:text-wine-900">
        ← All advice
      </Link>

      <header className="animate-fade-up mt-4">
        <div className="text-5xl" aria-hidden="true">{article.emoji}</div>
        <h1 className="mt-4 text-4xl leading-tight font-semibold sm:text-5xl">{article.title}</h1>
        <p className="mt-4 text-xl text-muted">{article.summary}</p>
        <p className="mt-4 text-sm font-medium text-wine-600">
          {formatDate(article.date)} · {readingTime(article.body)} min read
        </p>
      </header>

      <hr className="my-8 border-wine-100" />

      <Markdown>{article.body}</Markdown>

      {article.videoUrl && (
        <a
          href={article.videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-12 flex items-center gap-4 rounded-3xl bg-white p-5 ring-1 ring-wine-100 transition hover:ring-wine-300 active:scale-[0.99]"
        >
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-[#d9302c] text-white">
            <YouTubeIcon className="h-8 w-8" />
          </span>
          <span className="flex-1">
            <span className="block text-xs font-semibold tracking-wider text-wine-600 uppercase">
              {isChannel ? 'On YouTube' : 'Watch the video'}
            </span>
            <span className="block font-serif text-lg leading-snug font-semibold text-wine-900">
              {isChannel ? 'More relationship advice on our YouTube channel' : article.videoTitle || 'Watch the related video on YouTube'}
            </span>
          </span>
          <span className="font-semibold text-wine-700" aria-hidden="true">→</span>
        </a>
      )}

      <EmailSignup
        className="mt-8"
        variant="dark"
        title="Liked this? Get more every week"
        source={`article-${article.slug}`}
      />

      {more.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-semibold">Keep reading</h2>
          <div className="mt-4 flex flex-col gap-3">
            {more.map((a) => (
              <Link
                key={a.slug}
                to={`/advice/${a.slug}`}
                className="flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-wine-100 transition hover:ring-wine-300 active:scale-[0.99]"
              >
                <span className="text-3xl" aria-hidden="true">{a.emoji}</span>
                <span className="flex-1 font-semibold text-wine-900">{a.title}</span>
                <span className="text-wine-600" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  )
}
