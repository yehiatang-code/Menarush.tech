import Link from 'next/link'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import Icon from '@/components/Icon'
import { dict, isLang, Lang, pageMeta } from '@/lib/i18n'
import { SITE } from '@/lib/geo'
import type { Metadata } from 'next'

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const lang = (isLang(params.lang) ? params.lang : 'en') as Lang
  return pageMeta(lang, dict[lang].meta.pages.ai, '/ai')
}

export default function AiServicesPage({ params }: { params: { lang: string } }) {
  const lang = (isLang(params.lang) ? params.lang : 'en') as Lang
  const t = dict[lang]
  const p = t.ai
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${SITE}/${lang}/ai#service`,
        name: p.hero.title,
        description: p.hero.lead,
        provider: { '@id': `${SITE}/#organization` },
        areaServed: 'Middle East and North Africa',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: p.hero.title,
          itemListElement: p.offers.map((o: any) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: o.title, description: o.desc },
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'MENARUSH TECHNOLOGY', item: `${SITE}/${lang}` },
          { '@type': 'ListItem', position: 2, name: p.hero.eyebrow, item: `${SITE}/${lang}/ai` },
        ],
      },
    ],
  }

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero eyebrow={p.hero.eyebrow} title={p.hero.title} lead={p.hero.lead} image="/images/ai.webp" />

      <section className="container-x section-y">
        <div className="grid grid-cols-1 gap-6">
          {p.offers.map((o) => (
            <div key={o.n} className="glass glass-hover rounded-3xl p-8 md:p-10">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                <div className="md:col-span-4">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#22D3EE]/20 to-[#A78BFA]/20 text-[#22D3EE]">
                      <Icon name={o.icon as any} className="h-6 w-6" />
                    </span>
                    <span className="font-mono text-sm text-[var(--text-muted)]">{o.n}</span>
                  </div>
                  <h2 className="h3 mt-6 text-2xl">{o.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{o.desc}</p>
                  <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-[#22D3EE]">
                    {o.meta}
                  </p>
                </div>

                <div className="md:col-span-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    {lang === 'zh' ? '交付内容' : lang === 'ar' ? 'ما تحصل عليه' : 'What you get'}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {o.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                        <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Link href={`/${lang}/contact`} className="btn-primary">
                      {p.cta.primary} <span aria-hidden="true" className="arrow">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-white/[0.06] bg-[#070b16]">
        <div className="container-x section-y">
          <p className="eyebrow">{p.stepsEyebrow}</p>
          <h2 className="h2 mt-4">{p.stepsTitle}</h2>
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-4">
            {p.steps.map((s) => (
              <div key={s.n} className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                <span className="font-mono text-sm text-[#22D3EE]">{s.n}</span>
                <h3 className="mt-4 font-display text-lg text-white">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.06]">
        <div className="container-x section-y">
          <p className="eyebrow">{p.guaranteesEyebrow}</p>
          <h2 className="h2 mt-4">{p.guaranteesTitle}</h2>
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {p.guarantees.map((g) => (
              <div key={g.t} className="flex gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#22D3EE]/15 to-[#A78BFA]/15 text-[#22D3EE]">
                  <Icon name={g.icon as any} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg text-white">{g.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{g.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={p.cta.title}
        text={p.cta.text}
        primaryHref={`/${lang}/contact`}
        primaryLabel={p.cta.primary}
        secondaryHref={`/${lang}/solutions`}
        secondaryLabel={p.cta.secondary}
      />
    </div>
  )
}
