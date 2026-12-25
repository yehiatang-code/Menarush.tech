import Image from 'next/image'
import Link from 'next/link'
import Icon from '@/components/Icon'
import CtaBand from '@/components/CtaBand'
import { dict, isLang, Lang } from '@/lib/i18n'

export default function Home({ params }: { params: { lang: string } }) {
  const lang = (isLang(params.lang) ? params.lang : 'en') as Lang
  const t = dict[lang]
  const h = t.home

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#04060c] via-[#04060c]/75 to-[#04060c]/10 rtl:bg-gradient-to-l" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#04060c] via-transparent to-[#04060c]/40" />
          <div className="bg-grid absolute inset-0 opacity-25" />
        </div>

        <div className="container-x relative pb-14 pt-20 md:pb-20 md:pt-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse-slow rounded-full bg-[#22D3EE]" />
                <span className="font-mono text-[11px] text-slate-300">{h.badge}</span>
              </div>

              <h1 className="h1 mt-6">
                {h.heroA}
                <br />
                {h.heroB && <>{h.heroB} </>}
                <span className="text-gradient">{h.heroC}</span>
              </h1>

              <p className="lead mt-6 max-w-xl">{h.lead}</p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href={`/${lang}/ai`} className="btn-primary">
                  {h.cta2} <span aria-hidden="true" className="arrow">→</span>
                </Link>
                <Link href={`/${lang}/solutions`} className="btn-ghost">
                  {h.cta1} <span aria-hidden="true" className="arrow">→</span>
                </Link>
              </div>
            </div>

            {/* AI delivery panel */}
            <div className="lg:col-span-5">
              <div className="glass relative overflow-hidden rounded-3xl p-6">
                <div className="pointer-events-none absolute -end-16 -top-16 h-48 w-48 rounded-full bg-[#22D3EE]/20 blur-3xl" />
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-[#22D3EE]">{h.heroPanel.eyebrow}</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse-slow rounded-full bg-emerald-400" />
                    48h
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl text-white">{h.heroPanel.title}</h3>

                <ul className="mt-5 space-y-3">
                  {h.heroPanel.steps.map((s) => (
                    <li key={s} className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#22D3EE]/15 text-[#22D3EE]">
                        <Icon name="check" className="h-3 w-3" />
                      </span>
                      {s}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex h-8 items-end gap-1" aria-hidden="true">
                  {[8, 14, 20, 12, 26, 18, 10, 22, 16, 28, 12, 20, 14, 9, 18, 24, 10, 16, 22, 12].map((v, i) => (
                    <span
                      key={i}
                      className="w-1 animate-pulse-slow rounded-full bg-gradient-to-t from-[#22D3EE]/50 to-[#A78BFA]"
                      style={{ height: `${v}px`, animationDelay: `${i * 0.12}s` }}
                    />
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">{h.heroPanel.meta}</span>
                  <Link href={`/${lang}/ai`} className="whitespace-nowrap text-sm text-[#9EC8FF] hover:text-white">
                    {h.cta2} <span aria-hidden="true" className="arrow">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container-x relative pb-14">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-md md:grid-cols-4">
            {h.facts.map((f) => (
              <div key={f.k} className="bg-[#04060c]/60 px-5 py-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  {f.k}
                </p>
                <p className="mt-2 font-display text-lg text-white">{f.v}</p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">{f.s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Services band */}
      <section className="relative border-t border-white/[0.06]">
        <div className="absolute inset-y-0 end-0 w-full opacity-30 md:w-3/5">
          <Image src="/images/ai.webp" alt="" fill sizes="60vw" className="object-cover object-left" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#04060c] via-[#04060c]/70 to-transparent rtl:bg-gradient-to-l" />
        </div>

        <div className="container-x relative section-y">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">{h.ai.eyebrow}</p>
              <h2 className="h2 mt-4">{h.ai.h2}</h2>
              <p className="lead mt-5">{h.ai.lead}</p>
            </div>
            <Link href={`/${lang}/ai`} className="btn-ghost shrink-0">
              {h.ai.link} <span aria-hidden="true" className="arrow">→</span>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {h.ai.cards.map((s, i) => (
              <Link
                key={s.title}
                href={`/${lang}/ai`}
                className="glass glass-hover group relative flex flex-col rounded-2xl p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#22D3EE]/20 to-[#A78BFA]/20 text-[#22D3EE]">
                    <Icon name={s.icon as any} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">0{i + 1}</span>
                </div>
                <h3 className="h3 mt-6">{s.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {s.desc}
                </p>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-[#22D3EE]">
                  {s.meta}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="border-t border-white/[0.06] bg-[#070b16]">
        <div className="container-x section-y">
          <div className="max-w-2xl">
            <p className="eyebrow">{h.services.eyebrow}</p>
            <h2 className="h2 mt-4">{h.services.h2}</h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {h.services.cards.map((s, i) => (
              <Link key={s.title} href={`/${lang}${s.href}`} className="glass glass-hover group relative rounded-2xl p-7">
                <div className="flex items-start justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#7DA4FF]">
                    <Icon name={s.icon as any} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="h3 mt-6">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="border-t border-white/[0.06]">
        <div className="container-x section-y">
          <div className="max-w-2xl">
            <p className="eyebrow">{h.steps.eyebrow}</p>
            <h2 className="h2 mt-4">{h.steps.h2}</h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-4">
            {h.steps.items.map((s) => (
              <div key={s.n} className="relative rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                <span className="font-mono text-sm text-[#22D3EE]">{s.n}</span>
                <h3 className="mt-4 font-display text-lg text-white">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="border-t border-white/[0.06] bg-[#070b16]">
        <div className="container-x section-y">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">{h.industries.eyebrow}</p>
              <h2 className="h2 mt-4">{h.industries.h2}</h2>
            </div>
            <Link href={`/${lang}/industries`} className="btn-ghost shrink-0">
              {h.industries.link} <span aria-hidden="true" className="arrow">→</span>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {h.industries.cards.map((ind) => (
              <div key={ind.n} className="glass glass-hover rounded-2xl p-7">
                <span className="font-mono text-[11px] text-[var(--text-muted)]">{ind.n}</span>
                <h3 className="h3 mt-3">{ind.title}</h3>
                <ul className="mt-5 space-y-3 text-sm text-[var(--text-secondary)]">
                  {ind.items.map((it) => (
                    <li key={it} className="flex items-start gap-2">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#22D3EE]" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why MENARUSH */}
      <section className="border-t border-white/[0.06]">
        <div className="container-x section-y">
          <div className="max-w-2xl">
            <p className="eyebrow">{h.trust.eyebrow}</p>
            <h2 className="h2 mt-4">{h.trust.h2}</h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {h.trust.items.map((it) => (
              <div key={it.title} className="flex gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#22D3EE]/15 to-[#A78BFA]/15 text-[#22D3EE]">
                  <Icon name={it.icon as any} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg text-white">{it.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{it.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={h.cta.title}
        text={h.cta.text}
        primaryHref={`/${lang}/contact`}
        primaryLabel={h.cta.primary}
        secondaryHref={`/${lang}/ai`}
        secondaryLabel={h.cta.secondary}
      />
    </div>
  )
}
