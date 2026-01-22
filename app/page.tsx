import Link from 'next/link'

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="px-6 py-24 md:py-32 lg:py-40 bg-[var(--bg-primary)]">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.2] tracking-[-0.02em] text-[var(--text-primary)] mb-6 md:mb-8">
            <span className="block">Building Reliable Digital Infrastructure</span>
            <span className="block">for Global Platforms</span>
          </h1>

          <p className="text-lg md:text-xl lg:text-2xl text-[var(--text-secondary)] max-w-3xl leading-relaxed mb-12 md:mb-16">
            We help global companies design, build, and operate scalable digital systems with compliant local execution.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <Link
              href="/solutions"
              className="px-8 py-3.5 rounded-full bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] transition-colors duration-200 text-base font-medium"
            >
              Our Services
            </Link>

            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-primary)] transition-colors duration-200 text-base font-medium"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="px-6 py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-medium mb-5 text-[var(--text-primary)] tracking-tight">What We Do</h2>
          </div>
          <div className="space-y-8">
            {/* First Row - 3 Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-[var(--accent)] flex items-center justify-center mb-6">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <h3 className="text-xl font-medium mb-4 text-[var(--text-primary)]">Software & SaaS Development</h3>
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  Modern software systems tailored for scalability, security, and maintainability.
                </p>
              </div>

              <div className="p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-[var(--accent)] flex items-center justify-center mb-6">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-medium mb-4 text-[var(--text-primary)]">Digital Platform Engineering</h3>
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  Development and operation of digital platforms serving large user bases across regions.
                </p>
              </div>

              <div className="p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-[var(--accent)] flex items-center justify-center mb-6">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-medium mb-4 text-[var(--text-primary)]">Data & Intelligence Solutions</h3>
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  Transform data into actionable insights through structured systems and reporting.
                </p>
              </div>
            </div>

            {/* Second Row - 2 Cards Centered */}
            <div className="flex flex-col md:flex-row justify-center items-stretch gap-8 max-w-4xl mx-auto">
              <div className="flex-1 md:max-w-md p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-[var(--accent)] flex items-center justify-center mb-6">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-medium mb-4 text-[var(--text-primary)]">Local Operations & BPO</h3>
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  Compliant, technology-driven local operations and BPO services for international digital platforms.
                </p>
              </div>

              <div className="flex-1 md:max-w-md p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-[var(--accent)] flex items-center justify-center mb-6">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-xl font-medium mb-4 text-[var(--text-primary)]">Technology Consulting</h3>
                <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                  Strategic consulting and implementation services for technology infrastructure and operations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why MENARUSH Section */}
      <section className="px-6 py-24 bg-[var(--bg-primary)]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-medium mb-5 text-[var(--text-primary)] tracking-tight">Why MENARUSH</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
              <h3 className="text-xl font-medium mb-4 text-[var(--text-primary)]">Legally Registered & Licensed</h3>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                Registered and licensed in Egypt with full compliance to local and international business standards.
              </p>
            </div>

            <div className="p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
              <h3 className="text-xl font-medium mb-4 text-[var(--text-primary)]">Compliance-First Model</h3>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                Our operational model prioritizes compliance, transparency, and regulatory adherence.
              </p>
            </div>

            <div className="p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
              <h3 className="text-xl font-medium mb-4 text-[var(--text-primary)]">International Standards</h3>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                We deliver services meeting international quality and operational standards.
              </p>
            </div>

            <div className="p-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
              <h3 className="text-xl font-medium mb-4 text-[var(--text-primary)]">Enterprise-Grade Mindset</h3>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                Long-term partnerships built on reliability, sustainability, and production-ready systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium mb-6 text-[var(--text-primary)] tracking-tight">Ready to Build Together?</h2>
          <p className="text-lg text-[var(--text-secondary)] mb-10 max-w-2xl mx-auto leading-relaxed">
            Let's discuss how we can help you build and operate reliable digital infrastructure for your global platform.
          </p>
          <Link href="/contact" className="px-8 py-3.5 rounded-full bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] transition-colors duration-200 text-base font-medium inline-block">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  )
}
