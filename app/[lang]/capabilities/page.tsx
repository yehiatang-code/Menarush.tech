import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import Icon from '@/components/Icon'
import { dict, isLang, Lang, pageMeta } from '@/lib/i18n'
import type { Metadata } from 'next'

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const lang = (isLang(params.lang) ? params.lang : 'en') as Lang
  return pageMeta(lang, dict[lang].meta.pages.capabilities, '/capabilities')
}

export default function CapabilitiesPage({ params }: { params: { lang: string } }) {
  const lang = (isLang(params.lang) ? params.lang : 'en') as Lang
  const t = dict[lang]
  const p = t.capabilities

  return (
    <div>
      <PageHero eyebrow={p.hero.eyebrow} title={p.hero.title} lead={p.hero.lead} image="/images/caps.webp" />

      <section className="container-x section-y">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {p.cards.map((c) => (
            <div key={c.n} className="glass glass-hover flex flex-col rounded-3xl p-8">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#22D3EE]/20 to-[#A78BFA]/20 text-[#22D3EE]">
                  <Icon name={c.icon as any} className="h-6 w-6" />
                </span>
                <span className="font-mono text-sm text-[var(--text-muted)]">{c.n}</span>
              </div>
              <h2 className="h3 mt-6 text-2xl">{c.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{c.lead}</p>
              <ul className="mt-6 space-y-3 text-sm text-[var(--text-secondary)]">
                {c.items.map((it) => (
                  <li key={it} className="flex items-start gap-3">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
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
