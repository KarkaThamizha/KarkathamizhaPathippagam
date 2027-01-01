import { site } from '@/config/site'
import type { SeoProps } from '@/types'

/**
 * Per-page document metadata. React 19 hoists <title>, <meta> and <link> into <head>.
 * Render exactly one per page.
 */
export const Seo = ({ title, description = site.description, path, noIndex = false }: SeoProps) => {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name}: ${site.tagline}`
  const url = new URL(path, site.url).toString()

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noIndex && <meta name="robots" content="noindex, follow" />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
    </>
  )
}
