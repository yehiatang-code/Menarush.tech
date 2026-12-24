'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from './Logo'

const navItems = [
  { href: '/solutions', label: 'Services' },
  { href: '/ai', label: 'AI Services' },
  { href: '/industries', label: 'Industries' },
  { href: '/capabilities', label: 'Capabilities' },
  { href: '/compliance', label: 'Compliance' },
  { href: '/about', label: 'About' },
]

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#04060c]/70 backdrop-blur-xl">
      <div className="container-x">
        <div className="flex h-[72px] items-center justify-between">
          <Logo />

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + '/')
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                    active
                      ? 'text-white'
                      : 'text-[var(--text-secondary)] hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-4 -bottom-[3px] h-[2px] rounded-full bg-gradient-to-r from-[#22D3EE] to-[#A78BFA]" />
                  )}
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden rounded-full bg-gradient-to-r from-[#9DB8FF] via-[#22D3EE] to-[#A78BFA] px-5 py-2.5 text-sm font-semibold text-[#04060c] transition-all hover:shadow-[0_0_36px_-10px_rgba(34,211,238,0.8)] sm:inline-flex"
            >
              Let&apos;s talk
            </Link>

            <button
              className="text-[var(--text-secondary)] transition-colors hover:text-white lg:hidden"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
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
          <div className="border-t border-white/[0.06] py-4 lg:hidden">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`block rounded-lg px-4 py-3 text-base ${
                  pathname === item.href
                    ? 'bg-white/[0.05] text-white'
                    : 'text-[var(--text-secondary)] hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-3 block rounded-full bg-gradient-to-r from-[#9DB8FF] via-[#22D3EE] to-[#A78BFA] px-5 py-3 text-center text-sm font-semibold text-[#04060c]"
            >
              Let&apos;s talk
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
