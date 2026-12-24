import Image from 'next/image'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import Icon from '@/components/Icon'

const offers = [
  {
    n: '01',
    icon: 'video' as const,
    title: 'Arabic Video Localization',
    desc: 'Your video, ready for Arabic audiences — without a local team.',
    points: [
      'Arabic subtitles (SRT) and burned-in option',
      'AI voiceover in Modern Standard or Egyptian Arabic',
      'On-screen text adaptation and cultural review',
      'Final MP4, source files and thumbnail',
    ],
    meta: 'From $95 per video · 48h turnaround',
  },
  {
    n: '02',
    icon: 'bot' as const,
    title: 'Arabic AI Customer Support',
    desc: 'An Arabic-speaking assistant trained on your product, live where your customers talk to you.',
    points: [
      'Assistant trained on your FAQs, catalogue and policies',
      'Deployment on WhatsApp, website or Instagram DM',
      'Human handover rules and escalation paths',
      'Knowledge base, monthly monitoring and updates',
    ],
    meta: 'Custom quote · setup + monthly retainer',
  },
  {
    n: '03',
    icon: 'flow' as const,
    title: 'AI Automation & Content Pipelines',
    desc: 'Repetitive work, turned into a system that runs without you.',
    points: [
      'Content production lines: script → voice → visuals → export',
      'Reporting and data pipelines on a schedule',
      'Back-office workflow automation and integrations',
      'Documentation and handover to your team',
    ],
    meta: 'Custom quote · project-based',
  },
]

const steps = [
  { n: '01', t: 'Send a brief', d: 'A link, a file, a sample — tell us what you need and when.' },
  { n: '02', t: 'Quote in 24h', d: 'Fixed scope, fixed price, fixed delivery date.' },
  { n: '03', t: 'Delivery', d: 'First version inside the agreed timeline, with source files.' },
  { n: '04', t: 'Revisions & handover', d: 'One revision round included; everything handed over cleanly.' },
]

const guarantees = [
  { icon: 'shield' as const, t: 'Contract-based B2B delivery', d: 'Invoiced by MENARUSH TECHNOLOGY, an Egypt-registered LLC.' },
  { icon: 'globe' as const, t: 'Native Arabic review', d: 'Machine output is always reviewed by a native speaker before delivery.' },
  { icon: 'lock' as const, t: 'Confidentiality', d: 'NDA on request. Your files and data stay yours.' },
  { icon: 'clock' as const, t: 'Same time zone as MENA', d: 'Cairo-based team, working in English, Arabic and Chinese.' },
]

export const metadata = {
  title: 'AI Services',
  description:
    'Productised AI services from MENARUSH TECHNOLOGY: Arabic video localization, Arabic AI customer support, and AI automation & content pipelines.',
}

export default function AiServicesPage() {
  return (
    <div>
      <PageHero
        eyebrow="AI Services"
        title="AI capability, delivered in days — not quarters."
        lead="Productised AI services for teams that need Arabic content, customer support and automation — without hiring a local team. Fixed scope, fixed price, fast turnaround."
      />

      <section className="container-x section-y">
        <div className="grid grid-cols-1 gap-6">
          {offers.map((o) => (
            <div key={o.n} className="glass glass-hover rounded-3xl p-8 md:p-10">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                <div className="md:col-span-4">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#22D3EE]/20 to-[#A78BFA]/20 text-[#22D3EE]">
                      <Icon name={o.icon} className="h-6 w-6" />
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
                    What you get
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {o.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                        <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Link href="/contact" className="btn-primary">
                      Request a quote <span aria-hidden="true">→</span>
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
          <p className="eyebrow">How it works</p>
          <h2 className="h2 mt-4">Simple process. Fast delivery.</h2>
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-4">
            {steps.map((s) => (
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
          <p className="eyebrow">Why buy this from MENARUSH</p>
          <h2 className="h2 mt-4">AI speed, real accountability.</h2>
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {guarantees.map((g) => (
              <div key={g.t} className="flex gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#22D3EE]/15 to-[#A78BFA]/15 text-[#22D3EE]">
                  <Icon name={g.icon} className="h-5 w-5" />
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
        title="Send us a brief — get a quote in 24 hours."
        text="Tell us what you need: a video, a chatbot, a workflow. We reply with scope, price and a delivery date."
        primaryLabel="Request a quote"
        secondaryHref="/solutions"
        secondaryLabel="All services"
      />
    </div>
  )
}
