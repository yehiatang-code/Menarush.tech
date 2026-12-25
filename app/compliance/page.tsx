import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import Icon from '@/components/Icon'

const commitments = [
  { icon: 'shield' as const, t: 'Registered commercial entity in Egypt', d: 'A limited liability company (LLC) operating under Egyptian law.' },
  { icon: 'layers' as const, t: 'Licensed technology activities', d: 'Registered with ITIDA, Egypt\u2019s Information Technology Industry Development Agency.' },
  { icon: 'lock' as const, t: 'Contract-based B2B service delivery', d: 'Every engagement is governed by a written contract, scope and invoice.' },
  { icon: 'check' as const, t: 'Clear separation of roles', d: 'We operate as a technology services provider — not a platform owner and not a content provider.' },
]

const protections = [
  'Confidential information handling',
  'Controlled access systems',
  'Operational security measures',
  'Client data protection commitments',
]

const company = [
  { k: 'Legal name', v: 'MENARUSH TECHNOLOGY' },
  { k: 'Legal form', v: 'Limited Liability Company (LLC), Egypt' },
  { k: 'Registration', v: 'Registered with ITIDA (Information Technology Industry Development Agency)' },
  { k: 'D-U-N-S', v: '849222608' },
  { k: 'Address', v: 'Unit 614, 6th Floor, 16B Wali Al Ahd Street, Hadayek El Qobba, Cairo, Egypt' },
  { k: 'Email', v: 'support@menarushtechnology.com', href: 'mailto:support@menarushtechnology.com' },
  { k: 'WhatsApp', v: '+20 101 849 9764', href: 'https://wa.me/201018499764' },
]

export const metadata = {
  title: 'Compliance & Trust',
  description:
    'MENARUSH TECHNOLOGY operates a compliance-first framework: Egyptian LLC, ITIDA-registered, contract-based B2B delivery and data protection commitments.',
}

export default function CompliancePage() {
  return (
    <div>
      <PageHero
        eyebrow="Compliance & Trust"
        title="Compliance-first by design."
        lead="MENARUSH TECHNOLOGY operates under a compliance-first framework aligned with Egyptian laws and international business standards."
      />

      <section className="container-x section-y">
        <p className="eyebrow">Key commitments</p>
        <h2 className="h2 mt-4">How we work with clients.</h2>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {commitments.map((c) => (
            <div key={c.t} className="flex gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#22D3EE]/15 to-[#A78BFA]/15 text-[#22D3EE]">
                <Icon name={c.icon} className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg text-white">{c.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{c.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-white/[0.06] bg-[#070b16]">
        <div className="container-x section-y">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
            <div>
              <p className="eyebrow">Data protection</p>
              <h2 className="h2 mt-4">Confidentiality is part of the contract.</h2>
              <p className="lead mt-5">
                We apply strict data protection and confidentiality principles across all engagements.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-[var(--text-secondary)]">
                {protections.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass rounded-3xl p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Company information
              </p>
              <dl className="mt-6 space-y-5">
                {company.map((c) => (
                  <div key={c.k}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      {c.k}
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-[var(--text-primary)]">
                      {c.href ? (
                        <a
                          href={c.href}
                          target={c.href.startsWith('http') ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          className="text-[#9DB8FF] hover:text-white"
                        >
                          {c.v}
                        </a>
                      ) : (
                        c.v
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x section-y">
        <p className="eyebrow">Serving local &amp; international clients</p>
        <h2 className="h2 mt-4">Cross-border digital operations, compliant service structure.</h2>
        <p className="lead mt-5 max-w-3xl">
          MENARUSH TECHNOLOGY is a legally registered and licensed technology company operating in
          the Arab Republic of Egypt. The company is incorporated as a limited liability company
          (LLC) and operates in accordance with applicable Egyptian laws and regulations governing
          technology and information services. MENARUSH TECHNOLOGY is registered with the Information
          Technology Industry Development Agency (ITIDA), the official government authority
          responsible for regulating and developing the technology and IT services sector in Egypt.
        </p>
      </section>

      <CtaBand />
    </div>
  )
}
