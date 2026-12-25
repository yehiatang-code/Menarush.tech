import Link from 'next/link'
import Logo from './Logo'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-white/[0.06] bg-[#04060c]">
      <div className="container-x py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
              An Egypt-registered technology company providing software engineering, digital
              platforms, local operations and AI services for global businesses.
            </p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
              LLC · ITIDA-registered · D-U-N-S 849222608
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Services
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-[var(--text-secondary)]">
              <li>
                <Link href="/solutions" className="transition-colors hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/ai" className="transition-colors hover:text-white">
                  AI Services
                </Link>
              </li>
              <li>
                <Link href="/industries" className="transition-colors hover:text-white">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/capabilities" className="transition-colors hover:text-white">
                  Capabilities
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Company
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-[var(--text-secondary)]">
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/compliance" className="transition-colors hover:text-white">
                  Compliance &amp; Trust
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="transition-colors hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition-colors hover:text-white">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Contact
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-[var(--text-secondary)]">
              <li className="leading-relaxed">
                Unit 614, 6th Floor, 16B Wali Al Ahd Street,
                <br />
                Hadayek El Qobba, Cairo, Egypt
              </li>
              <li>
                <a href="mailto:support@menarushtechnology.com" className="transition-colors hover:text-white">
                  support@menarushtechnology.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/201018499764"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp · +20 101 849 9764
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="divider my-12" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-[var(--text-muted)] md:flex-row">
          <p>© {currentYear} MENARUSH TECHNOLOGY. All rights reserved.</p>
          <p>Registered and operated in Egypt.</p>
        </div>
      </div>
    </footer>
  )
}
