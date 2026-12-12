import { PRODUCT_NAME, PRODUCT_URL, SITE_NAME } from '../config'
import product from '../data/product'
import EmailSignup from './EmailSignup'
import Button from './ui/Button'
import { HeartIcon } from './ui/Decor'

/** A book cover drawn with CSS: no images needed */
function BookCover() {
  return (
    <div className="relative mx-auto w-36 shrink-0 rotate-[-4deg] sm:w-44" aria-hidden="true">
      <div className="relative aspect-[3/4] overflow-hidden rounded-r-xl rounded-l-sm bg-gradient-to-br from-wine-600 via-wine-800 to-wine-900 shadow-2xl shadow-wine-900/40">
        <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/30 to-transparent" />
        <div className="absolute inset-3 rounded-md border border-gold/50" />
        <div className="relative flex h-full flex-col items-center justify-center px-5 text-center">
          <HeartIcon className="h-6 w-6 text-gold" />
          <p className="mt-3 font-serif text-lg leading-tight font-semibold text-cream sm:text-xl">{SITE_NAME}</p>
          <p className="mt-1 text-[10px] font-semibold tracking-[0.25em] text-gold uppercase">The Guide</p>
        </div>
      </div>
    </div>
  )
}

/**
 * "Coming soon" product block. Once PRODUCT_URL is set in src/config.js
 * it automatically switches to a buy button.
 */
export default function ProductTeaser({ source = 'product-waitlist', className = '' }) {
  const live = Boolean(PRODUCT_URL)

  return (
    <section className={`overflow-hidden rounded-3xl bg-gradient-to-br from-sand via-cream to-wine-50 p-6 ring-1 ring-wine-100 sm:p-10 ${className}`}>
      <div className="flex flex-col gap-8 sm:flex-row sm:items-center">
        <BookCover />
        <div className="flex-1">
          <span className="inline-block rounded-full bg-wine-700 px-3 py-1 text-xs font-semibold tracking-wider text-cream uppercase">
            {live ? 'Now available' : 'Coming soon'}
          </span>
          <h2 className="mt-3 text-3xl font-semibold">{PRODUCT_NAME}</h2>
          <p className="mt-2 text-muted">{product.tagline}</p>
          <ul className="mt-4 flex flex-col gap-2">
            {product.bullets.map((b) => (
              <li key={b} className="flex gap-2">
                <span className="text-wine-500" aria-hidden="true">✓</span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8">
        {live ? (
          <Button href={PRODUCT_URL} size="lg" className="w-full">
            Get the guide{product.price ? ` · ${product.price}` : ''} →
          </Button>
        ) : (
          <>
            <p className="mb-3 font-medium text-wine-800">{product.comingSoonNote}</p>
            <EmailSignup
              variant="plain"
              title={null}
              subtitle={null}
              buttonLabel="Notify me 🔔"
              successTitle="You’re on the list! 🔔"
              successText="We’ll email you the moment the guide is out."
              source={source}
            />
          </>
        )}
      </div>
    </section>
  )
}
