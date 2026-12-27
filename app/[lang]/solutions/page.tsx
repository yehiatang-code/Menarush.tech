import Link from 'next/link'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import Icon from '@/components/Icon'
import { dict, isLang, Lang, pageMeta } from '@/lib/i18n'
import { SITE } from '@/lib/geo'
import type { Metadata } from 'next'

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const lang = (isLang(params.lang) ? params.lang : 'en') as Lang
  return pageMeta(lang, dict[lang].meta.pages.solutions, '/solutions')
}

export default function ServicesPage({ params }: { params: { lang: string } }) {
  const lang = (isLang(params.lang) ? params.lang : 'en') as Lang
  const t = dict[lang]
  const p = t.solutions
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${SITE}/${lang}/solutions#service`,
        name: p.hero.title,
        description: p.hero.lead,
        provider: { '@id': `${SITE}/#organization` },
        areaServed: 'Middle East and North Africa',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: p.hero.title,
          itemListElement: p.groups.map((g: any) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: g.title, description: g.items.join(' · ') },
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'MENARUSH TECHNOLOGY', item: `${SITE}/${lang}` },
          { '@type': 'ListItem', position: 2, name: p.hero.eyebrow, item: `${SITE}/${lang}/solutions` },
        ],
      },
    ],
  }

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero eyebrow={p.hero.eyebrow} title={p.hero.title} lead={p.hero.lead} image="/images/ops.webp" />

      <section className="container-x section-y">
        <div className="grid grid-cols-1 gap-6">
          {p.groups.map((g) => (
            <div key={g.n} className="glass glass-hover rounded-3xl p-8 md:p-10">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                <div className="md:col-span-4">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#22D3EE]/20 to-[#A78BFA]/20 text-[#22D3EE]">
                      <Icon name={g.icon as any} className="h-6 w-6" />
                    </span>
                    <span className="font-mono text-sm text-[var(--text-muted)]">{g.n}</span>
                  </div>
                  <h2 className="h3 mt-6 text-2xl">{g.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{g.lead}</p>
                </div>

                <div className="md:col-span-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    {lang === 'zh' ? '能力清单' : lang === 'ar' ? 'القدرات' : 'Capabilities'}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {g.items.map((it) => (
                      <li key={it} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                        <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="glass mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl p-8 md:flex-row md:items-center md:p-10">
          <div>
            <p className="eyebrow">{p.banner.eyebrow}</p>
            <h2 className="h3 mt-3 text-2xl">{p.banner.title}</h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--text-secondary)]">{p.banner.desc}</p>
          </div>
          <Link href={`/${lang}/ai`} className="btn-primary shrink-0">
            {p.banner.cta} <span aria-hidden="true" className="arrow">→</span>
          </Link>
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
