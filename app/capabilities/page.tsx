export const metadata = {
  title: 'Capabilities - MENARUSH TECHNOLOGY',
  description: 'Full-stack engineering, cloud integration, and local operations capabilities for global digital platforms.',
}

export default function Capabilities() {
  return (
    <div>
      {/* Header */}
      <section className="px-6 py-24 md:py-32 lg:py-40 bg-[var(--bg-primary)]">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] mb-8 md:mb-10">
            Capabilities
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-[var(--text-secondary)] max-w-3xl leading-relaxed">
            Our core capabilities combine engineering expertise with operational excellence to deliver reliable digital infrastructure.
          </p>
        </div>
      </section>

      {/* Full-Stack Engineering */}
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
                <h2 className="text-3xl md:text-4xl font-medium mb-4 text-[var(--text-primary)] tracking-tight">Full-Stack Engineering</h2>
                <p className="text-lg text-[var(--text-secondary)] mb-6 leading-relaxed">
                  We deliver end-to-end engineering services with a focus on stability and scalability.
                </p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[var(--accent)]/10 p-6 rounded-xl border border-[var(--accent)]/20">
                <ul className="space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
                  <li className="flex items-start">
                    <span className="text-[var(--accent)] mr-2">•</span>
                    <span>Frontend & backend development</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[var(--accent)] mr-2">•</span>
                    <span>API & system integration</span>
                  </li>
                </ul>
              </div>
              <div className="bg-[var(--accent)]/10 p-6 rounded-xl border border-[var(--accent)]/20">
                <ul className="space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
                  <li className="flex items-start">
                    <span className="text-[var(--accent)] mr-2">•</span>
                    <span>Cloud-native architecture</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[var(--accent)] mr-2">•</span>
                    <span>Long-term maintainability</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Cloud & System Integration */}
          <div className="p-8 md:p-12 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl mb-16 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
            <div className="flex items-start gap-6 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-[var(--accent)] flex items-center justify-center flex-shrink-0">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4 4 0 003 15z" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl md:text-4xl font-medium mb-4 text-[var(--text-primary)] tracking-tight">Cloud & System Integration</h2>
                <p className="text-lg text-[var(--text-secondary)] mb-6 leading-relaxed">
                  We integrate complex systems across cloud environments and third-party services.
                </p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[var(--accent)]/10 p-6 rounded-xl border border-[var(--accent)]/20">
                <ul className="space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
                  <li className="flex items-start">
                    <span className="text-[var(--accent)] mr-2">•</span>
                    <span>API design & integration</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[var(--accent)] mr-2">•</span>
                    <span>Cloud infrastructure support</span>
                  </li>
                </ul>
              </div>
              <div className="bg-[var(--accent)]/10 p-6 rounded-xl border border-[var(--accent)]/20">
                <ul className="space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
                  <li className="flex items-start">
                    <span className="text-[var(--accent)] mr-2">•</span>
                    <span>Secure system connectivity</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[var(--accent)] mr-2">•</span>
                    <span>Operational reliability</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Local Operations in Egypt */}
          <div className="p-8 md:p-12 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
            <div className="flex items-start gap-6 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-[var(--accent)] flex items-center justify-center flex-shrink-0">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl md:text-4xl font-medium mb-4 text-[var(--text-primary)] tracking-tight">Local Operations in Egypt</h2>
                <p className="text-lg text-[var(--text-secondary)] mb-6 leading-relaxed">
                  We help international companies operate locally through compliant, contract-based service models.
                </p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[var(--accent)]/10 p-6 rounded-xl border border-[var(--accent)]/20 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:bg-[var(--accent)]/15 cursor-pointer">
                <ul className="space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
                  <li className="flex items-start">
                    <span className="text-[var(--accent)] mr-2">•</span>
                    <span>Local operational teams</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[var(--accent)] mr-2">•</span>
                    <span>Process execution & support</span>
                  </li>
                </ul>
              </div>
              <div className="bg-[var(--accent)]/10 p-6 rounded-xl border border-[var(--accent)]/20 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:bg-[var(--accent)]/15 cursor-pointer">
                <ul className="space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
                  <li className="flex items-start">
                    <span className="text-[var(--accent)] mr-2">•</span>
                    <span>Technology-enabled operations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[var(--accent)] mr-2">•</span>
                    <span>Compliance-aligned delivery</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24 bg-[var(--bg-primary)]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium mb-6 text-[var(--text-primary)] tracking-tight">Want to Learn More?</h2>
          <p className="text-lg text-[var(--text-secondary)] mb-10 max-w-2xl mx-auto leading-relaxed">
            Let's discuss how our capabilities can support your digital infrastructure needs.
          </p>
          <a href="/contact" className="px-8 py-3.5 rounded-full bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] transition-colors duration-200 text-base font-medium inline-block">
            Contact Us
          </a>
        </div>
      </section>
    </div>
  )
}

