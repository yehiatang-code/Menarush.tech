import type { MetadataRoute } from 'next'
import { LANGS } from '@/lib/i18n'

const SITE = 'https://www.menarushtechnology.com'
const paths = ['', '/ai', '/solutions', '/industries', '/capabilities', '/compliance', '/about', '/contact', '/privacy', '/terms']

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return LANGS.flatMap((lang) =>
    paths.map((p) => ({
      url: `${SITE}/${lang}${p}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: p === '' ? 1 : 0.7,
      alternates: {
        languages: {
          en: `${SITE}/en${p}`,
          ar: `${SITE}/ar${p}`,
          zh: `${SITE}/zh${p}`,
        },
      },
    }))
  )
}
