import Link from 'next/link'
import Logo from './Logo'
import { Lang, dict } from '@/lib/i18n'

export default function Footer({ lang }: { lang: Lang }) {
  const t = dict[lang]
  const f = t.footer
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-white/[0.06] bg-[#04060c]">
      <div className="container-x py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo href={`/${lang}`} />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
              {f.desc}
            </p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
              {f.legal}
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              {f.colServices}
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-[var(--text-secondary)]">
              <li>
                <Link href={`/${lang}/solutions`} className="transition-colors hover:text-white">
                  {f.linkServices}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/ai`} className="transition-colors hover:text-white">
                  {f.linkAi}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/industries`} className="transition-colors hover:text-white">
                  {f.linkIndustries}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/capabilities`} className="transition-colors hover:text-white">
                  {f.linkCapabilities}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              {f.colCompany}
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-[var(--text-secondary)]">
              <li>
                <Link href={`/${lang}/about`} className="transition-colors hover:text-white">
                  {f.linkAbout}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/compliance`} className="transition-colors hover:text-white">
                  {f.linkCompliance}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/contact`} className="transition-colors hover:text-white">
                  {f.linkContact}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/privacy`} className="transition-colors hover:text-white">
                  {f.linkPrivacy}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/terms`} className="transition-colors hover:text-white">
                  {f.linkTerms}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              {f.colContact}
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-[var(--text-secondary)]">
              <li className="leading-relaxed">
                {f.address1}
                <br />
                {f.address2}
              </li>
              <li>
                <a href={`mailto:${f.email}`} className="transition-colors hover:text-white">
                  {f.email}
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/201018499764"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {f.whatsapp}
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/menarush-technology/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {f.linkedin}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="divider my-12" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-[var(--text-muted)] md:flex-row">
          <p>© {currentYear} MENARUSH TECHNOLOGY. {f.rights}</p>
          <p>{f.operated}</p>
        </div>
      </div>
    </footer>
  )
}
