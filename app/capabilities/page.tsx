import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import Icon from '@/components/Icon'

const caps = [
  {
    n: '01',
    icon: 'code' as const,
    title: 'Full-Stack Engineering',
    lead: 'End-to-end engineering services with a focus on stability and scalability.',
    items: ['Frontend & backend development', 'API & system integration', 'Cloud-native architecture', 'Long-term maintainability'],
  },
  {
    n: '02',
    icon: 'layers' as const,
    title: 'Cloud & System Integration',
    lead: 'We integrate complex systems across cloud environments and third-party services.',
    items: ['API design & integration', 'Cloud infrastructure support', 'Secure system connectivity', 'Operational reliability'],
  },
  {
    n: '03',
    icon: 'globe' as const,
    title: 'Local Operations in Egypt',
    lead: 'We help international companies operate locally through compliant, contract-based service models.',
    items: ['Local operational teams', 'Process execution & support', 'Technology-enabled operations', 'Compliance-aligned delivery'],
  },
]

export const metadata = {
  title: 'Capabilities',
  description:
    'Full-stack engineering, cloud & system integration, and compliant local operations in Egypt — MENARUSH TECHNOLOGY.',
}

export default function CapabilitiesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Capabilities"
        title="Engineering expertise, operational excellence."
        lead="Our core capabilities combine engineering expertise with operational excellence to deliver reliable digital infrastructure."
      />

      <section className="container-x section-y">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {caps.map((c) => (
            <div key={c.n} className="glass glass-hover flex flex-col rounded-3xl p-8">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#22D3EE]/20 to-[#A78BFA]/20 text-[#22D3EE]">
                  <Icon name={c.icon} className="h-6 w-6" />
                </span>
                <span className="font-mono text-sm text-[var(--text-muted)]">{c.n}</span>
              </div>
              <h2 className="h3 mt-6 text-2xl">{c.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{c.lead}</p>
              <ul className="mt-6 space-y-3 text-sm text-[var(--text-secondary)]">
                {c.items.map((it) => (
                  <li key={it} className="flex items-start gap-3">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </div>
  )
}
