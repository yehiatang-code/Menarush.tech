import Link from 'next/link'

export const metadata = {
  title: 'About - MENARUSH TECHNOLOGY',
  description: 'About MENARUSH TECHNOLOGY, a technology company focused on building and operating digital systems for modern businesses.',
}

export default function About() {
  return (
    <div>
      {/* Header */}
      <section className="px-6 py-24 md:py-32 lg:py-40 bg-[var(--bg-primary)]">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] mb-8 md:mb-10">
            About MENARUSH TECHNOLOGY
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-[var(--text-secondary)] max-w-3xl leading-relaxed">
            MENARUSH TECHNOLOGY is a technology company focused on building and operating digital systems for modern businesses.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="px-6 py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium mb-6 text-[var(--text-primary)] tracking-tight">About MENARUSH TECHNOLOGY</h2>
              <p className="text-lg text-[var(--text-secondary)] mb-4 leading-relaxed">
                MENARUSH TECHNOLOGY is a technology company focused on building and operating digital systems for modern businesses.
              </p>
              <p className="text-lg text-[var(--text-secondary)] mb-4 leading-relaxed">
                Our team combines engineering expertise with operational experience to help clients scale reliably across markets.
              </p>
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-16">
              <h2 className="text-3xl md:text-4xl font-medium mb-6 text-[var(--text-primary)] tracking-tight">We Believe In</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="p-6 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
                  <h3 className="text-xl font-medium mb-3 text-[var(--text-primary)]">Sustainable Technology</h3>
                  <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                    Building systems designed for long-term reliability and maintainability.
                  </p>
                </div>
                <div className="p-6 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
                  <h3 className="text-xl font-medium mb-3 text-[var(--text-primary)]">Long-Term Partnerships</h3>
                  <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                    Committed to building lasting relationships with our clients.
                  </p>
                </div>
                <div className="p-6 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
                  <h3 className="text-xl font-medium mb-3 text-[var(--text-primary)]">Compliance and Transparency</h3>
                  <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                    Operating with full transparency and regulatory compliance.
                  </p>
                </div>
                <div className="p-6 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-surface)]/80 cursor-pointer">
                  <h3 className="text-xl font-medium mb-3 text-[var(--text-primary)]">Production-Ready Systems</h3>
                  <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                    Delivering solutions built for real-world production environments.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-16">
              <h2 className="text-3xl md:text-4xl font-medium mb-6 text-[var(--text-primary)] tracking-tight">Our Approach</h2>
              <div className="space-y-6 text-lg text-[var(--text-secondary)] leading-relaxed">
                <div className="flex items-start gap-4">
                  <span className="text-[var(--accent)] text-2xl">•</span>
                  <p><strong className="text-[var(--text-primary)]">Technology as infrastructure, not experiments</strong> — We build systems that are reliable, scalable, and production-ready from day one.</p>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-[var(--accent)] text-2xl">•</span>
                  <p><strong className="text-[var(--text-primary)]">Operations driven by systems and data</strong> — Our operational approach leverages technology and data to ensure efficiency and quality.</p>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-[var(--accent)] text-2xl">•</span>
                  <p><strong className="text-[var(--text-primary)]">Compliance embedded into execution</strong> — Compliance is not an afterthought; it's integrated into every aspect of our operations.</p>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-[var(--accent)] text-2xl">•</span>
                  <p><strong className="text-[var(--text-primary)]">Solutions designed for longevity</strong> — We focus on building systems that will serve your business for years to come.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24 bg-[var(--bg-primary)]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-medium mb-6 text-[var(--text-primary)] tracking-tight">Get in Touch</h2>
          <p className="text-lg text-[var(--text-secondary)] mb-10 max-w-2xl mx-auto leading-relaxed">
            If you have questions about our company or would like to discuss how we might assist with your technology requirements, please contact us.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3.5 rounded-full bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] transition-colors duration-200 text-base font-medium"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  )
}
