import type { Metadata } from "next"

export const siteName = "Success Cleaning"
const defaultImage = { url: "/images/hero-team-blue.png", width: 1200, height: 630, alt: "Success Cleaning – erhvervsrengøring i Midtjylland" }

type PageMetaInput = {
  title: string
  description: string
  /** Path of this page, e.g. "/kontakt". Used for canonical and og:url. */
  path: string
  /** Set when the content duplicates another page; that path becomes the canonical URL. */
  canonical?: string
  image?: string
  noindex?: boolean
}

/**
 * Builds complete metadata for a page. Next.js replaces (does not merge) openGraph
 * from the root layout, so every page gets the full set here.
 */
export function pageMeta({ title, description, path, canonical, image, noindex }: PageMetaInput): Metadata {
  const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`
  const images = image ? [{ url: image, alt: title }] : [defaultImage]
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: canonical ?? path },
    openGraph: { siteName, locale: "da_DK", type: "website", url: canonical ?? path, title: fullTitle, description, images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: images.map((i) => i.url) },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  }
}

export const privateMeta: Metadata = { robots: { index: false, follow: false } }
