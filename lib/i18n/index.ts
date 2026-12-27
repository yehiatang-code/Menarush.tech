import en from './en'
import zh from './zh'
import ar from './ar'

export type Lang = 'en' | 'zh' | 'ar'
export type Dict = typeof en

export const LANGS: Lang[] = ['en', 'zh', 'ar']

export const langLabel: Record<Lang, string> = {
  en: 'EN',
  zh: '中文',
  ar: 'عربي',
}

export const dict: Record<Lang, Dict> = { en, zh, ar }

export function isLang(v: string): v is Lang {
  return (LANGS as string[]).includes(v)
}

export function getDict(lang: string): Dict {
  return dict[(isLang(lang) ? lang : 'en') as Lang]
}

const SITE = 'https://www.menarushtechnology.com'

/** Per-page metadata with correct canonical + hreflang for that page. */
export function pageMeta(lang: Lang, meta: { title: string; description: string }, path: string) {
  const url = `${SITE}/${lang}${path}`
  const full = `${meta.title} · MENARUSH TECHNOLOGY`
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE}/en${path}`,
        ar: `${SITE}/ar${path}`,
        zh: `${SITE}/zh${path}`,
        'x-default': `${SITE}/en${path}`,
      },
    },
    openGraph: {
      title: full,
      description: meta.description,
      url,
      siteName: 'MENARUSH TECHNOLOGY',
      images: [{ url: '/images/hero.webp', width: 1344, height: 756 }],
      type: 'website',
      locale: lang === 'zh' ? 'zh_CN' : lang === 'ar' ? 'ar_EG' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: full,
      description: meta.description,
      images: ['/images/hero.webp'],
    },
  }
}
