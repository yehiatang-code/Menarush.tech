import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import Icon from '@/components/Icon'
import { dict, isLang, Lang, pageMeta } from '@/lib/i18n'
import { SITE } from '@/lib/geo'
import type { Metadata } from 'next'

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const lang = (isLang(params.lang) ? params.lang : 'en') as Lang
  return pageMeta(lang, dict[lang].meta.pages.industries, '/industries')
}

export default function IndustriesPage({ params }: { params: { lang: string } }) {
  const lang = (isLang(params.lang) ? params.lang : 'en') as Lang
  const t = dict[lang]
  const p = t.industries
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${SITE}/${lang}/industries#service`,
        name: p.hero.title,
        description: p.hero.lead,
        provider: { '@id': `${SITE}/#organization` },
        areaServed: 'Middle East and North Africa',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: p.hero.title,
          itemListElement: p.cards.map((c: any) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: c.title, description: c.lead + ' — ' + c.items.join(' · ') },
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'MENARUSH TECHNOLOGY', item: `${SITE}/${lang}` },
          { '@type': 'ListItem', position: 2, name: p.hero.eyebrow, item: `${SITE}/${lang}/industries` },
        ],
      },
    ],
  }

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero eyebrow={p.hero.eyebrow} title={p.hero.title} lead={p.hero.lead} image="/images/industries.webp" />

      <section className="container-x section-y">
        <div className="grid grid-cols-1 gap-6">
          {p.cards.map((ind) => (
            <div key={ind.n} className="glass glass-hover rounded-3xl p-8 md:p-10">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                <div className="md:col-span-5">
                  <span className="font-mono text-sm text-[var(--text-muted)]">{ind.n}</span>
                  <h2 className="h3 mt-3 text-2xl">{ind.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{ind.lead}</p>
                </div>
                <div className="md:col-span-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    {lang === 'zh' ? '支持范围' : lang === 'ar' ? 'مجالات الدعم' : 'Support areas'}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {ind.items.map((it) => (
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
