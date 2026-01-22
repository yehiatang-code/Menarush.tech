export const metadata = {
  title: 'Industries - MENARUSH TECHNOLOGY',
  description: 'Technology and operational support services for e-commerce, gaming, and social platforms.',
}

export default function Industries() {
  return (
    <div>
      {/* Header */}
      <section className="px-6 py-24 md:py-32 lg:py-40 bg-[var(--bg-primary)]">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] mb-8 md:mb-10">
            Industries
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-[var(--text-secondary)] max-w-3xl leading-relaxed">
            We provide technology systems and operational support services for digital platforms across key industries.
          </p>
        </div>
      </section>

      {/* Gaming Platforms */}
      <section className="px-6 py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-6xl mx-auto">
          <div className="p-8 md:p-12 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl mb-16 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
            <div className="flex items-start gap-6 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-[var(--accent)] flex items-center justify-center flex-shrink-0">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl md:text-4xl font-medium mb-4 text-[var(--text-primary)] tracking-tight">Gaming Platforms</h2>
                <p className="text-lg text-[var(--text-secondary)] mb-6 leading-relaxed">
                  We provide technical and operational support services for mobile and online gaming platforms.
                </p>
              </div>
            </div>
            <div className="bg-[var(--accent)]/10 p-6 rounded-xl border border-[var(--accent)]/20 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:bg-[var(--accent)]/15 cursor-pointer">
              <h3 className="text-xl font-medium mb-4 text-[var(--text-primary)]">Support areas:</h3>
              <ul className="space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Backend and platform systems</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Operational dashboards</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Player support operations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Localization and regional operations</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Social, Audio & Video Platforms */}
          <div className="p-8 md:p-12 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl mb-16 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
            <div className="flex items-start gap-6 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-[var(--accent)] flex items-center justify-center flex-shrink-0">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl md:text-4xl font-medium mb-4 text-[var(--text-primary)] tracking-tight">Social, Audio & Video Platforms</h2>
                <p className="text-lg text-[var(--text-secondary)] mb-6 leading-relaxed">
                  We support large-scale digital platforms with technology and operational services designed for stability and compliance.
                </p>
              </div>
            </div>
            <div className="bg-[var(--accent)]/10 p-6 rounded-xl border border-[var(--accent)]/20 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:bg-[var(--accent)]/15 cursor-pointer">
              <h3 className="text-xl font-medium mb-4 text-[var(--text-primary)]">Support areas:</h3>
              <ul className="space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Platform operations support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>User service operations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Localization workflows</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Data-driven operational systems</span>
                </li>
              </ul>
            </div>
          </div>

          {/* E-Commerce Platforms */}
          <div className="p-8 md:p-12 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
            <div className="flex items-start gap-6 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-[var(--accent)] flex items-center justify-center flex-shrink-0">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl md:text-4xl font-medium mb-4 text-[var(--text-primary)] tracking-tight">E-Commerce Platforms</h2>
                <p className="text-lg text-[var(--text-secondary)] mb-6 leading-relaxed">
                  We support e-commerce businesses with technology systems and operational infrastructure that enable cross-border growth.
                </p>
              </div>
            </div>
            <div className="bg-[var(--accent)]/10 p-6 rounded-xl border border-[var(--accent)]/20 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/40 hover:bg-[var(--accent)]/15 cursor-pointer">
              <h3 className="text-xl font-medium mb-4 text-[var(--text-primary)]">Support areas:</h3>
              <ul className="space-y-3 text-base text-[var(--text-secondary)] leading-relaxed">
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Platform systems & integrations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Operational tooling</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Data & reporting systems</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2">•</span>
                  <span>Local operational support</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24 bg-[var(--bg-primary)]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium mb-6 text-[var(--text-primary)] tracking-tight">Interested in Our Industry Services?</h2>
          <p className="text-lg text-[var(--text-secondary)] mb-10 max-w-2xl mx-auto leading-relaxed">
            Let's discuss how we can support your platform's technology and operational needs.
          </p>
          <a href="/contact" className="px-8 py-3.5 rounded-full bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] transition-colors duration-200 text-base font-medium inline-block">
            Contact Us
          </a>
        </div>
      </section>
    </div>
  )
}

