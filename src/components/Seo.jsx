import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { SITE_NAME, SITE_URL } from '../config'

const DEFAULT_DESCRIPTION =
  'Relationship and dating advice that actually helps. Take the free love language quiz, find your next date idea, and read honest advice.'

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/**
 * Put <Seo title="..." description="..." /> at the top of any page.
 * Updates the title, description, canonical URL, Open Graph and Twitter tags.
 */
export default function Seo({ title, description = DEFAULT_DESCRIPTION, image = '/og-image.jpg', type = 'website' }) {
  const { pathname } = useLocation()

  useEffect(() => {
    const fullTitle = title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} · Love smarter, not harder`
    const url = SITE_URL + pathname
    const imageUrl = image.startsWith('http') ? image : SITE_URL + image

    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', imageUrl)
    setMeta('property', 'og:type', type)
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', imageUrl)

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url
  }, [title, description, image, type, pathname])

  return null
}
