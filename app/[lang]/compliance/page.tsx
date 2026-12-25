import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import Icon from '@/components/Icon'
import { dict, isLang, Lang, pageMeta } from '@/lib/i18n'
import type { Metadata } from 'next'

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const lang = (isLang(params.lang) ? params.lang : 'en') as Lang
  return pageMeta(lang, dict[lang].meta.pages.compliance, '/compliance')
}

export default function CompliancePage({ params }: { params: { lang: string } }) {
  const lang = (isLang(params.lang) ? params.lang : 'en') as Lang
  const t = dict[lang]
  const p = t.compliance

  return (
    <div>
      <PageHero eyebrow={p.hero.eyebrow} title={p.hero.title} lead={p.hero.lead} image="/images/trust.webp" />

      <section className="container-x section-y">
        <p className="eyebrow">{p.commitmentsEyebrow}</p>
        <h2 className="h2 mt-4">{p.commitmentsTitle}</h2>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {p.commitments.map((c) => (
            <div key={c.t} className="flex gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#22D3EE]/15 to-[#A78BFA]/15 text-[#22D3EE]">
                <Icon name={c.icon as any} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg text-white">{c.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{c.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-white/[0.06] bg-[#070b16]">
        <div className="container-x section-y">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
            <div>
              <p className="eyebrow">{p.dpEyebrow}</p>
              <h2 className="h2 mt-4">{p.dpTitle}</h2>
              <p className="lead mt-5">{p.dpLead}</p>
              <ul className="mt-6 space-y-3 text-sm text-[var(--text-secondary)]">
                {p.protections.map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass rounded-3xl p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                {p.companyLabel}
              </p>
              <dl className="mt-6 space-y-5">
                {p.company.map((c) => (
                  <div key={c.k}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      {c.k}
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-[var(--text-primary)]">
                      {'href' in c && c.href ? (
                        <a
                          href={c.href}
                          target={c.href.startsWith('http') ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          className="text-[#9DB8FF] hover:text-white"
                        >
                          {c.v}
                        </a>
                      ) : (
                        c.v
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x section-y">
        <p className="eyebrow">{p.finalEyebrow}</p>
        <h2 className="h2 mt-4">{p.finalTitle}</h2>
        <p className="lead mt-5 max-w-3xl">{p.finalText}</p>
      </section>

      <CtaBand
        title={t.home.cta.title}
        text={t.home.cta.text}
        primaryHref={`/${lang}/contact`}
        primaryLabel={t.home.cta.primary}
        secondaryHref={`/${lang}/ai`}
        secondaryLabel={t.home.cta.secondary}
      />
    </div>
  )
}
