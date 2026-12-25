import PageHero from '@/components/PageHero'
import { dict, isLang, Lang, pageMeta } from '@/lib/i18n'
import type { Metadata } from 'next'

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  const lang = (isLang(params.lang) ? params.lang : 'en') as Lang
  return pageMeta(lang, dict[lang].meta.pages.privacy, '/privacy')
}

export default function PrivacyPage({ params }: { params: { lang: string } }) {
  const lang = (isLang(params.lang) ? params.lang : 'en') as Lang
  const p = dict[lang].privacy

  return (
    <div>
      <PageHero eyebrow={p.hero.eyebrow} title={p.hero.title} lead={p.hero.lead} image="/images/trust.webp" />

      <section className="container-x section-y">
        <div className="max-w-3xl space-y-10 text-sm leading-relaxed text-[var(--text-secondary)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
            {p.updated}
          </p>

          {p.sections.map((s) => (
            <div key={s.h}>
              <h2 className="h3 text-xl">{s.h}</h2>
              <p className="mt-3">{s.p}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
