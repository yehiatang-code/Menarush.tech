import Image from 'next/image'
import Link from 'next/link'
import Icon from '@/components/Icon'
import CtaBand from '@/components/CtaBand'

const facts = [
  { k: 'HQ', v: 'Cairo, Egypt', s: 'Registered LLC' },
  { k: 'ITIDA', v: 'Registered', s: 'Technology company' },
  { k: 'D-U-N-S', v: '849222608', s: 'Verified business identity' },
  { k: 'Languages', v: 'EN · AR · 中文', s: 'Working languages' },
]

const aiServices = [
  {
    icon: 'video' as const,
    title: 'Arabic Video Localization',
    desc: 'Subtitles, AI voiceover, cultural adaptation and a finished cut — your video, ready for Arabic audiences.',
    meta: 'From $95 / video · 48h delivery',
  },
  {
    icon: 'bot' as const,
    title: 'Arabic AI Customer Support',
    desc: 'An assistant trained on your product, answering customers on WhatsApp, your website or Instagram DM.',
    meta: 'Custom quote',
  },
  {
    icon: 'flow' as const,
    title: 'AI Automation & Content Pipelines',
    desc: 'Content production lines, reporting and back-office workflows, built around AI.',
    meta: 'Custom quote',
  },
]

const services = [
  {
    icon: 'code' as const,
    title: 'Software & SaaS Development',
    desc: 'Modern software systems tailored for scalability, security, and maintainability — from architecture to deployment.',
    href: '/solutions',
  },
  {
    icon: 'layers' as const,
    title: 'Digital Platform Engineering',
    desc: 'Development and operation of digital platforms serving large user bases across regions.',
    href: '/solutions',
  },
  {
    icon: 'chart' as const,
    title: 'Data, Analytics & Intelligence',
    desc: 'Structured data systems, reporting and business intelligence that turn data into decisions.',
    href: '/solutions',
  },
  {
    icon: 'headset' as const,
    title: 'Local Operations & BPO',
    desc: 'Compliant, technology-driven local operations and BPO for international digital platforms.',
    href: '/solutions',
  },
  {
    icon: 'sparkles' as const,
    title: 'AI Content & Localization',
    desc: 'AI-assisted content production and Arabic localization, delivered at production speed.',
    href: '/ai',
  },
  {
    icon: 'compass' as const,
    title: 'Technology Consulting',
    desc: 'Strategic consulting and implementation for technology infrastructure and operations.',
    href: '/solutions',
  },
]

const steps = [
  { n: '01', t: 'Diagnose', d: 'We map the system, the risk and the real bottleneck — not a wish list.' },
  { n: '02', t: 'Design', d: 'Architecture, scope, timeline and a fixed commercial proposal.' },
  { n: '03', t: 'Build', d: 'A small senior team, weekly demos, production-grade code.' },
  { n: '04', t: 'Operate', d: 'Monitoring, SLAs and continuous improvement after launch.' },
]

const industries = [
  {
    n: '01',
    title: 'Gaming Platforms',
    items: ['Backend and platform systems', 'Operational dashboards', 'Player support operations', 'Localization and regional operations'],
  },
  {
    n: '02',
    title: 'Social, Audio & Video Platforms',
    items: ['Platform operations support', 'User service operations', 'Localization workflows', 'Data-driven operational systems'],
  },
  {
    n: '03',
    title: 'E-Commerce Platforms',
    items: ['Platform systems & integrations', 'Operational tooling', 'Data & reporting systems', 'Local operational support'],
  },
]

const trust = [
  {
    icon: 'shield' as const,
    title: 'Registered & licensed',
    desc: 'An Egyptian limited liability company, ITIDA-registered, with D-U-N-S 849222608.',
  },
  {
    icon: 'lock' as const,
    title: 'Compliance-first model',
    desc: 'Contract-based B2B delivery and a clear separation between technology services and platform ownership.',
  },
  {
    icon: 'globe' as const,
    title: 'Data protection & confidentiality',
    desc: 'Confidentiality commitments, controlled access and operational security across every engagement.',
  },
  {
    icon: 'bolt' as const,
    title: 'Local execution, global standards',
    desc: 'A Cairo-based team working in English, Arabic and Chinese, on the same clock as MENA.',
  },
]

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.webp"
            alt="Abstract visual of glowing digital infrastructure"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#04060c] via-[#04060c]/85 to-[#04060c]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#04060c] via-transparent to-[#04060c]/50" />
          <div className="bg-grid absolute inset-0 opacity-25" />
        </div>

        <div className="container-x relative pb-14 pt-20 md:pb-20 md:pt-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse-slow rounded-full bg-[#22D3EE]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-300">
                Egypt-registered LLC · ITIDA-registered
              </span>
            </div>

            <h1 className="h1 mt-6">
              Digital infrastructure
              <br />
              for <span className="text-gradient">global platforms</span>
            </h1>

            <p className="lead mt-6 max-w-xl">
              We design, build and operate scalable digital systems — with compliant local
              execution from Cairo.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/solutions" className="btn-primary">
                Explore services <span aria-hidden="true">→</span>
              </Link>
              <Link href="/ai" className="btn-ghost">
                AI services <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="container-x relative pb-14">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-md md:grid-cols-4">
            {facts.map((f) => (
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
        <div className="absolute inset-y-0 right-0 w-full opacity-30 md:w-3/5">
          <Image src="/images/ai.webp" alt="" fill sizes="60vw" className="object-cover object-left" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#04060c] via-[#04060c]/70 to-transparent" />
        </div>

        <div className="container-x relative section-y">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">AI Services</p>
              <h2 className="h2 mt-4">AI capability, delivered in days — not quarters.</h2>
              <p className="lead mt-5">
                Productised AI services with a fixed scope and a fast turnaround. Send a brief,
                get a quote in 24 hours.
              </p>
            </div>
            <Link href="/ai" className="btn-ghost shrink-0">
              See AI services <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {aiServices.map((s, i) => (
              <Link
                key={s.title}
                href="/ai"
                className="glass glass-hover group relative flex flex-col rounded-2xl p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#22D3EE]/20 to-[#A78BFA]/20 text-[#22D3EE]">
                    <Icon name={s.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    0{i + 1}
                  </span>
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
            <p className="eyebrow">What we do</p>
            <h2 className="h2 mt-4">One partner for engineering, operations and AI.</h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Link
                key={s.title}
                href={s.href}
                className="glass glass-hover group relative rounded-2xl p-7"
              >
                <div className="flex items-start justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#7DA4FF]">
                    <Icon name={s.icon} className="h-5 w-5" />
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
            <p className="eyebrow">How we work</p>
            <h2 className="h2 mt-4">From first call to running system.</h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-4">
            {steps.map((s) => (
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
              <p className="eyebrow">Industries</p>
              <h2 className="h2 mt-4">Built for platforms that serve real users.</h2>
            </div>
            <Link href="/industries" className="btn-ghost shrink-0">
              All industries <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {industries.map((ind) => (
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
            <p className="eyebrow">Why MENARUSH</p>
            <h2 className="h2 mt-4">Compliance is the foundation, not an afterthought.</h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {trust.map((t) => (
              <div key={t.title} className="flex gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#22D3EE]/15 to-[#A78BFA]/15 text-[#22D3EE]">
                  <Icon name={t.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg text-white">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        secondaryHref="/ai"
        secondaryLabel="Explore AI services"
      />
    </div>
  )
}
