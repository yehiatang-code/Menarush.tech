import type { Metadata } from 'next'
import { dict, isLang, Lang, pageMeta } from '@/lib/i18n'

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const lang = (isLang(params.lang) ? params.lang : 'en') as Lang
  return pageMeta(lang, dict[lang].meta.pages.contact, '/contact')
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
