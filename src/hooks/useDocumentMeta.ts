import { useEffect } from 'react'
import { site } from '@/data/site'

const setMeta = (selector: string, attr: string, value: string) => {
  const el = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector)
  if (el) el.setAttribute(attr, value)
}

export function useDocumentMeta(title: string, description: string, path: string) {
  useEffect(() => {
    const full = title === site.name ? `${site.person} | Forward Deployed Engineer` : `${title} | ${site.name}`
    document.title = full
    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[property="og:title"]', 'content', full)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[property="og:url"]', 'content', site.url + path)
    setMeta('link[rel="canonical"]', 'href', site.url + path)
  }, [title, description, path])
}
