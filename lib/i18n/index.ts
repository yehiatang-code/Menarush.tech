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
