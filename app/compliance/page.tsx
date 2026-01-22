export const metadata = {
  title: 'Compliance & Trust - MENARUSH TECHNOLOGY',
  description: 'Compliance-first framework, data protection, and regulatory adherence for MENARUSH TECHNOLOGY.',
}

export default function Compliance() {
  return (
    <div>
      {/* Header */}
      <section className="px-6 py-24 md:py-32 lg:py-40 bg-[var(--bg-primary)]">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] mb-8 md:mb-10">
            Compliance & Trust
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-[var(--text-secondary)] max-w-3xl leading-relaxed">
            MENARUSH TECHNOLOGY operates under a compliance-first framework aligned with Egyptian laws and international business standards.
          </p>
        </div>
      </section>

      {/* Compliance-First by Design */}
      <section className="px-6 py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-4xl mx-auto space-y-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-medium mb-6 text-[var(--text-primary)] tracking-tight">
              Compliance-First by Design
            </h2>
            <p className="text-lg text-[var(--text-secondary)] mb-6 leading-relaxed">
              MENARUSH TECHNOLOGY operates under a compliance-first framework aligned with Egyptian laws and international business standards.
            </p>
            <div className="bg-[var(--accent)]/10 p-6 rounded-xl border border-[var(--accent)]/20 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:bg-[var(--accent)]/15 cursor-pointer">
              <h3 className="text-xl font-medium mb-4 text-[var(--text-primary)]">Key commitments:</h3>
              <ul className="space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Registered commercial entity in Egypt</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Licensed technology activities</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Contract-based B2B service delivery</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Clear separation between technology services and platform ownership</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-16">
            <h2 className="text-3xl md:text-4xl font-medium mb-6 text-[var(--text-primary)] tracking-tight">
              Data Protection & Confidentiality
            </h2>
            <p className="text-lg text-[var(--text-secondary)] mb-6 leading-relaxed">
              We apply strict data protection and confidentiality principles across all engagements.
            </p>
            <div className="bg-[var(--accent)]/10 p-6 rounded-xl border border-[var(--accent)]/20 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:bg-[var(--accent)]/15 cursor-pointer">
              <ul className="space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Confidential information handling</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Controlled access systems</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Operational security measures</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Client data protection commitments</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-16">
            <h2 className="text-3xl md:text-4xl font-medium mb-6 text-[var(--text-primary)] tracking-tight">
              Serving Local & International Clients
            </h2>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
              We provide technology and digital services to both local and international organizations, supporting cross-border digital operations through compliant service structures.
            </p>
          </div>
        </div>
      </section>

      {/* Registration Details */}
      <section className="px-6 py-24 bg-[var(--bg-primary)]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-medium mb-6 text-[var(--text-primary)] tracking-tight">
            Company Registration & Licensing
          </h2>
          <div className="space-y-6 text-lg text-[var(--text-secondary)] leading-relaxed">
            <p>
              MENARUSH TECHNOLOGY is a legally registered and licensed technology company operating in the Arab Republic of Egypt.
            </p>
            <p>
              The company is incorporated as a limited liability company (LLC) and operates in accordance with applicable Egyptian laws and regulations governing technology and information services.
            </p>
            <p>
              MENARUSH TECHNOLOGY is registered with the Information Technology Industry Development Agency (ITIDA), the official government authority responsible for regulating and developing the technology and IT services sector in Egypt.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
