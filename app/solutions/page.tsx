import Link from 'next/link'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import Icon from '@/components/Icon'

const groups = [
  {
    n: '01',
    icon: 'code' as const,
    title: 'Software & SaaS Development',
    lead: 'We design and develop modern software systems tailored for scalability, security, and maintainability — across the full product lifecycle.',
    items: [
      'Web and cloud-based applications',
      'SaaS platforms and subscription systems',
      'Backend systems and service architectures',
      'System maintenance and continuous improvement',
    ],
  },
  {
    n: '02',
    icon: 'layers' as const,
    title: 'Digital Platforms & Online Systems',
    lead: 'We support the development and operation of digital platforms serving large user bases across regions.',
    items: [
      'Platform architecture and engineering',
      'API development and system integration',
      'Cloud infrastructure and deployment',
      'Operational tooling and dashboards',
    ],
  },
  {
    n: '03',
    icon: 'chart' as const,
    title: 'Data, Analytics & Intelligence',
    lead: 'We help organizations transform data into actionable insights through structured systems and reporting.',
    items: [
      'Data processing and management',
      'Reporting and analytics systems',
      'Business intelligence solutions',
      'Data-driven operational support',
    ],
  },
  {
    n: '04',
    icon: 'headset' as const,
    title: 'Local Operations & BPO for Global Digital Platforms',
    lead: 'Compliant, technology-driven local operations and BPO services for international digital platforms expanding into emerging markets. We operate as a professional service provider — not a platform owner and not a content provider.',
    items: [
      'Platform operations support',
      'User support & service operations',
      'Localization & regional adaptation',
      'Content operations support (non-editorial)',
      'Data-assisted operational workflows',
    ],
  },
  {
    n: '05',
    icon: 'compass' as const,
    title: 'Technology Consulting',
    lead: 'Strategic consulting and implementation services for technology infrastructure and operations.',
    items: [
      'Infrastructure and architecture review',
      'Vendor and stack selection',
      'Delivery planning and execution support',
      'Operational readiness',
    ],
  },
]

export const metadata = {
  title: 'Services',
  description:
    'Software & SaaS development, digital platform engineering, data & intelligence, local operations & BPO, and AI services from MENARUSH TECHNOLOGY in Cairo.',
}

export default function ServicesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Services"
        title="Professional technology services for scalable digital systems."
        lead="From architecture to long-term operation — engineering, data, BPO and AI, delivered under one contract."
      />

      <section className="container-x section-y">
        <div className="grid grid-cols-1 gap-6">
          {groups.map((g) => (
            <div key={g.n} className="glass glass-hover rounded-3xl p-8 md:p-10">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                <div className="md:col-span-4">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#22D3EE]/20 to-[#A78BFA]/20 text-[#22D3EE]">
                      <Icon name={g.icon} className="h-6 w-6" />
                    </span>
                    <span className="font-mono text-sm text-[var(--text-muted)]">{g.n}</span>
                  </div>
                  <h2 className="h3 mt-6 text-2xl">{g.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{g.lead}</p>
                </div>

                <div className="md:col-span-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    Capabilities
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
            <p className="eyebrow">New · AI Services</p>
            <h2 className="h3 mt-3 text-2xl">Need Arabic content or AI automation — fast?</h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--text-secondary)]">
              Productised AI services: Arabic video localization from $95, Arabic AI customer support,
              and AI automation pipelines.
            </p>
          </div>
          <Link href="/ai" className="btn-primary shrink-0">
            Explore AI services <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <CtaBand />
    </div>
  )
}
