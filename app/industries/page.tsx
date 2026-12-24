import Image from 'next/image'
import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import Icon from '@/components/Icon'

const industries = [
  {
    n: '01',
    title: 'Gaming Platforms',
    lead: 'Technical and operational support for mobile and online gaming platforms.',
    items: [
      'Backend and platform systems',
      'Operational dashboards',
      'Player support operations',
      'Localization and regional operations',
    ],
  },
  {
    n: '02',
    title: 'Social, Audio & Video Platforms',
    lead: 'Technology and operational services designed for stability and compliance at scale.',
    items: [
      'Platform operations support',
      'User service operations',
      'Localization workflows',
      'Data-driven operational systems',
    ],
  },
  {
    n: '03',
    title: 'E-Commerce Platforms',
    lead: 'Technology systems and operational infrastructure that enable cross-border growth.',
    items: [
      'Platform systems & integrations',
      'Operational tooling',
      'Data & reporting systems',
      'Local operational support',
    ],
  },
]

export const metadata = {
  title: 'Industries',
  description:
    'MENARUSH TECHNOLOGY serves gaming platforms, social/audio/video platforms and e-commerce platforms with engineering, operations and localization.',
}

export default function IndustriesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Industries"
        title="Technology and operations for digital platforms."
        lead="We provide technology systems and operational support services for digital platforms across key industries."
      />

      <section className="container-x section-y">
        <div className="grid grid-cols-1 gap-6">
          {industries.map((ind) => (
            <div key={ind.n} className="glass glass-hover rounded-3xl p-8 md:p-10">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                <div className="md:col-span-5">
                  <span className="font-mono text-sm text-[var(--text-muted)]">{ind.n}</span>
                  <h2 className="h3 mt-3 text-2xl">{ind.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{ind.lead}</p>
                </div>
                <div className="md:col-span-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    Support areas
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

      <CtaBand />
    </div>
  )
}
