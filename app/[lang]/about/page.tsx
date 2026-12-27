import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import { dict, isLang, Lang, pageMeta } from '@/lib/i18n'
import { SITE } from '@/lib/geo'
import type { Metadata } from 'next'

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const lang = (isLang(params.lang) ? params.lang : 'en') as Lang
  return pageMeta(lang, dict[lang].meta.pages.about, '/about')
}

export default function AboutPage({ params }: { params: { lang: string } }) {
  const lang = (isLang(params.lang) ? params.lang : 'en') as Lang
  const t = dict[lang]
  const p = t.about
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${SITE}/${lang}/about#webpage`,
       	name: p.hero.title,
        description: p.hero.lead,
        inLanguage: lang,
        mainEntity: { '@id': `${SITE}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'MENARUSH TECHNOLOGY', item: `${SITE}/${lang}` },
          { '@type': 'ListItem', position: 2, name: p.hero.eyebrow, item: `${SITE}/${lang}/about` },
        ],
      },
    ],
  }

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero eyebrow={p.hero.eyebrow} title={p.hero.title} lead={p.hero.lead} image="/images/hero.webp" />

      <section className="container-x section-y">
        <p className="eyebrow">{p.beliefsEyebrow}</p>
        <h2 className="h2 mt-4">{p.beliefsTitle}</h2>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {p.beliefs.map((b) => (
            <div key={b.t} className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7">
              <h3 className="font-display text-lg text-white">{b.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-white/[0.06] bg-[#070b16]">
        <div className="container-x section-y">
          <p className="eyebrow">{p.approachEyebrow}</p>
          <h2 className="h2 mt-4">{p.approachTitle}</h2>
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {p.approach.map((a, i) => (
              <div key={a.t} className="glass glass-hover rounded-2xl p-7">
                <span className="font-mono text-sm text-[#22D3EE]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 font-display text-lg text-white">{a.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{a.d}</p>
              </div>
            ))}
          </div>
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
