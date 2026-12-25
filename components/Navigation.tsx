'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from './Logo'
import { LANGS, Lang, dict, langLabel } from '@/lib/i18n'

export default function Navigation({ lang }: { lang: Lang }) {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const t = dict[lang]

  const items = [
    { path: '/', label: t.nav.home, primary: false },
    { path: '/ai', label: t.nav.ai, primary: true },
    { path: '/solutions', label: t.nav.services, primary: false },
    { path: '/industries', label: t.nav.industries, primary: false },
    { path: '/capabilities', label: t.nav.capabilities, primary: false },
    { path: '/compliance', label: t.nav.compliance, primary: false },
    { path: '/about', label: t.nav.about, primary: false },
  ]

  const rest = (pathname || '').replace(/^\/(en|zh|ar)(?=\/|$)/, '') || ''
  const href = (p: string) => (p === '/' ? `/${lang}` : `/${lang}${p}`)
  const isActive = (p: string) => (p === '/' ? rest === '' : rest === p || rest.startsWith(p + '/'))
  const switchHref = (code: Lang) => `/${code}${rest || ''}`

  return (
    <nav className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#04060c]/70 backdrop-blur-xl">
      <div className="container-x">
        <div className="flex h-[72px] items-center justify-between gap-4">
          <Logo href={`/${lang}`} />

          <div className="hidden items-center gap-1 xl:flex">
            {items.map((item) => {
              const active = isActive(item.path)
              return (
                <Link
                  key={item.path}
                  href={href(item.path)}
                  className={`relative whitespace-nowrap rounded-full px-3 py-2 text-sm transition-colors ${
                    active
                      ? 'text-white'
                      : item.primary
                        ? 'text-[#9EC8FF] hover:text-white'
                        : 'text-[var(--text-secondary)] hover:text-white'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {item.primary && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE] shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
                    )}
                    {item.label}
                  </span>
                  {active && (
                    <span className="absolute inset-x-3 -bottom-[3px] h-[2px] rounded-full bg-gradient-to-r from-[#22D3EE] to-[#A78BFA]" />
                  )}
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-1 xl:flex">
              {LANGS.map((code, i) => (
                <span key={code} className="flex items-center">
                  {i > 0 && <span className="px-1 text-[10px] text-white/20">·</span>}
                  <Link
                    href={switchHref(code)}
                    aria-current={code === lang ? 'true' : undefined}
                    className={`whitespace-nowrap rounded px-1.5 py-1 transition-colors ${
                      code === 'ar' ? 'font-arabic text-[13px] leading-none' : 'font-mono text-[11px]'
                    } ${code === lang ? 'text-white' : 'text-[var(--text-muted)] hover:text-white'}`}
                  >
                    {langLabel[code]}
                  </Link>
                </span>
              ))}
            </div>

            <Link
              href={`/${lang}/contact`}
              className="hidden whitespace-nowrap rounded-full bg-gradient-to-r from-[#9DB8FF] via-[#22D3EE] to-[#A78BFA] px-5 py-2.5 text-sm font-semibold text-[#04060c] transition-all hover:shadow-[0_0_36px_-10px_rgba(34,211,238,0.8)] sm:inline-flex"
            >
              {t.nav.talk}
            </Link>

            <button
              className="text-[var(--text-secondary)] transition-colors hover:text-white xl:hidden"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={t.nav.menu}
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="border-t border-white/[0.06] py-4 xl:hidden">
            {items.map((item) => (
              <Link
                key={item.path}
                href={href(item.path)}
                onClick={() => setIsOpen(false)}
                className={`block rounded-lg px-4 py-3 text-base ${
                  isActive(item.path)
                    ? 'bg-white/[0.05] text-white'
                    : item.primary
                      ? 'text-[#9EC8FF] hover:bg-white/[0.04] hover:text-white'
                      : 'text-[var(--text-secondary)] hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  {item.primary && <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />}
                  {item.label}
                </span>
              </Link>
            ))}

            <div className="mt-3 flex items-center gap-3 px-4">
              {LANGS.map((code) => (
                <Link
                  key={code}
                  href={switchHref(code)}
                  onClick={() => setIsOpen(false)}
                  className={`rounded-md border px-3 py-1.5 text-xs ${
                    code === 'ar' ? 'font-arabic' : 'font-mono'
                  } ${
                    code === lang
                      ? 'border-white/25 text-white'
                      : 'border-white/10 text-[var(--text-muted)]'
                  }`}
                >
                  {langLabel[code]}
                </Link>
              ))}
            </div>

            <Link
              href={`/${lang}/contact`}
              onClick={() => setIsOpen(false)}
              className="mt-4 mx-4 block rounded-full bg-gradient-to-r from-[#9DB8FF] via-[#22D3EE] to-[#A78BFA] px-5 py-3 text-center text-sm font-semibold text-[#04060c]"
            >
              {t.nav.talk}
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
