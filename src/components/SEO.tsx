import { useEffect } from 'react'
import { SITE } from '../data/site'

interface SEOProps {
  title?: string
  description?: string
  path?: string
  keywords?: string
}

function setMeta(name: string, content: string, property = false) {
  const attr = property ? 'property' : 'name'
  let el = document.querySelector(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export default function SEO({
  title,
  description = 'VOYEASE — AI-powered travel platform for guided tours, custom itineraries, hotel & cab bookings, and virtual VR tours.',
  path = '',
  keywords = 'AI travel, guided tours, custom itineraries, hotel booking, virtual tours, VOYEASE',
}: SEOProps) {
  const fullTitle = title ? `${title} | ${SITE.name}` : `${SITE.name} | AI-Powered Travel Experiences`
  const url = `${SITE.url}${path}`

  useEffect(() => {
    document.title = fullTitle
    setMeta('description', description)
    setMeta('keywords', keywords)
    setMeta('og:title', fullTitle, true)
    setMeta('og:description', description, true)
    setMeta('og:url', url, true)
    setMeta('og:type', 'website', true)
    setMeta('twitter:card', 'summary_large_image')
    setMeta('twitter:title', fullTitle)
    setMeta('twitter:description', description)

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url
  }, [fullTitle, description, keywords, url])

  return null
}
