import Link from 'next/link'
import Logo from './Logo'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[var(--bg-secondary)] py-24">
      <div className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-20 mb-20">
          {/* Company */}
          <div>
            <div className="mb-8">
              <Logo />
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              An Egypt-registered technology company providing software engineering, digital platforms, and operational support for global businesses.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-medium mb-5 text-[var(--text-primary)] tracking-wide uppercase">
              Quick Links
            </h4>
            <ul className="space-y-3.5 text-sm text-[var(--text-secondary)]">
              <li>
                <Link href="/solutions" className="hover:text-[var(--text-primary)] transition-colors duration-200">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-[var(--text-primary)] transition-colors duration-200">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/capabilities" className="hover:text-[var(--text-primary)] transition-colors duration-200">
                  Capabilities
                </Link>
              </li>
              <li>
                <Link href="/compliance" className="hover:text-[var(--text-primary)] transition-colors duration-200">
                  Compliance & Trust
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--text-primary)] transition-colors duration-200">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div>
            <h4 className="text-sm font-medium mb-5 text-[var(--text-primary)] tracking-wide uppercase">
              Legal & Compliance
            </h4>
            <ul className="space-y-3.5 text-sm text-[var(--text-secondary)]">
              <li>
                <Link href="/compliance" className="hover:text-[var(--text-primary)] transition-colors duration-200">
                  Compliance Statement
                </Link>
              </li>
              <li>
                <Link href="/compliance" className="hover:text-[var(--text-primary)] transition-colors duration-200">
                  Data Protection
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[var(--text-primary)] transition-colors duration-200">
                  About Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Compliance Statement */}
        <div className="pt-10 border-t border-[var(--border-subtle)]">
          <p className="text-xs text-[var(--text-muted)] text-center mb-3 max-w-2xl mx-auto leading-relaxed tracking-wide">
            MENARUSH TECHNOLOGY is an Egypt-registered technology company specializing in software engineering, digital platforms, and local operational support for international businesses.
          </p>
          <p className="text-xs text-[var(--text-muted)] text-center leading-relaxed">
            © {currentYear} MENARUSH TECHNOLOGY. All rights reserved. Registered and operated in Egypt.
          </p>
        </div>
      </div>
    </footer>
  )
}
