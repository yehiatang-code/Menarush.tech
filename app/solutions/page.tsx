export const metadata = {
  title: 'Services - MENARUSH TECHNOLOGY',
  description: 'Software & SaaS development, digital platforms, data services, and local operations services for global businesses.',
}

export default function Solutions() {
  return (
    <div>
      {/* Header */}
      <section className="px-6 py-24 md:py-32 lg:py-40 bg-[var(--bg-primary)]">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] mb-8 md:mb-10">
            Services
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-[var(--text-secondary)] max-w-3xl leading-relaxed">
            Professional technology services for building and operating scalable digital systems.
          </p>
        </div>
      </section>

      {/* Software & SaaS Solutions */}
      <section className="px-6 py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-6xl mx-auto">
          <div className="p-8 md:p-12 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl mb-16 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
            <div className="flex items-start gap-6 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-[var(--accent)] flex items-center justify-center flex-shrink-0">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl md:text-4xl font-medium mb-4 text-[var(--text-primary)] tracking-tight">Software & SaaS Development</h2>
                <p className="text-lg text-[var(--text-secondary)] mb-6 leading-relaxed">
                  We design and develop modern software systems tailored for scalability, security, and maintainability.
                </p>
                <p className="text-lg text-[var(--text-secondary)] mb-6 leading-relaxed">
                  Our services cover the full lifecycle of software products, from architecture design to deployment and long-term operation.
                </p>
              </div>
            </div>
            <div className="bg-[var(--accent)]/10 p-6 rounded-xl border border-[var(--accent)]/20 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:bg-[var(--accent)]/15 cursor-pointer">
              <h3 className="text-xl font-medium mb-4 text-[var(--text-primary)]">Capabilities include:</h3>
              <ul className="space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Web and cloud-based applications</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>SaaS platforms and subscription systems</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Backend systems and service architectures</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>System maintenance and continuous improvement</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Digital Platforms & Online Systems */}
          <div className="p-8 md:p-12 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl mb-16 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
            <div className="flex items-start gap-6 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-[var(--accent)] flex items-center justify-center flex-shrink-0">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl md:text-4xl font-medium mb-4 text-[var(--text-primary)] tracking-tight">Digital Platforms & Online Systems</h2>
                <p className="text-lg text-[var(--text-secondary)] mb-6 leading-relaxed">
                  We support the development and operation of digital platforms serving large user bases across regions.
                </p>
              </div>
            </div>
            <div className="bg-[var(--accent)]/10 p-6 rounded-xl border border-[var(--accent)]/20 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:bg-[var(--accent)]/15 cursor-pointer">
              <h3 className="text-xl font-medium mb-4 text-[var(--text-primary)]">Platform support includes:</h3>
              <ul className="space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Platform architecture and engineering</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>API development and system integration</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Cloud infrastructure and deployment</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Operational tooling and dashboards</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Data, Analytics & Intelligence */}
          <div className="p-8 md:p-12 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl mb-16 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
            <div className="flex items-start gap-6 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-[var(--accent)] flex items-center justify-center flex-shrink-0">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl md:text-4xl font-medium mb-4 text-[var(--text-primary)] tracking-tight">Data, Analytics & Intelligence</h2>
                <p className="text-lg text-[var(--text-secondary)] mb-6 leading-relaxed">
                  We help organizations transform data into actionable insights through structured systems and reporting.
                </p>
              </div>
            </div>
            <div className="bg-[var(--accent)]/10 p-6 rounded-xl border border-[var(--accent)]/20 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:bg-[var(--accent)]/15 cursor-pointer">
              <h3 className="text-xl font-medium mb-4 text-[var(--text-primary)]">Services include:</h3>
              <ul className="space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Data processing and management</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Reporting and analytics systems</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Business intelligence solutions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Data-driven operational support</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Local Operations & BPO */}
          <div className="p-8 md:p-12 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
            <div className="flex items-start gap-6 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-[var(--accent)] flex items-center justify-center flex-shrink-0">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl md:text-4xl font-medium mb-4 text-[var(--text-primary)] tracking-tight">Local Operations & BPO for Global Digital Platforms</h2>
                <p className="text-lg text-[var(--text-secondary)] mb-6 leading-relaxed">
                  We provide compliant, technology-driven local operations and BPO services for international digital platforms expanding into emerging markets.
                </p>
                <div className="bg-[var(--bg-secondary)] p-6 rounded-xl border border-[var(--border-subtle)] mb-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-secondary)]/80 cursor-pointer">
                  <p className="text-base text-[var(--text-secondary)] leading-relaxed mb-4">
                    <strong className="text-[var(--text-primary)]">Our role:</strong> We operate as a professional service provider — not a platform owner and not a content provider.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[var(--accent)]/10 p-6 rounded-xl border border-[var(--accent)]/20 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:bg-[var(--accent)]/15 cursor-pointer">
              <h3 className="text-xl font-medium mb-4 text-[var(--text-primary)]">Supported areas:</h3>
              <ul className="space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Platform operations support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>User support & service operations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Localization & regional adaptation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Content operations support (non-editorial)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Data-assisted operational workflows</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24 bg-[var(--bg-primary)]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium mb-6 text-[var(--text-primary)] tracking-tight">Ready to Discuss Your Needs?</h2>
          <p className="text-lg text-[var(--text-secondary)] mb-10 max-w-2xl mx-auto leading-relaxed">
            Let's explore how our services can support your digital infrastructure and operational requirements.
          </p>
          <a href="/contact" className="px-8 py-3.5 rounded-full bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] transition-colors duration-200 text-base font-medium inline-block">
            Contact Us
          </a>
        </div>
      </section>
    </div>
  )
}

