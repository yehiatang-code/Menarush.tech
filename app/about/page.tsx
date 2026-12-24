import PageHero from '@/components/PageHero'
import CtaBand from '@/components/CtaBand'
import Image from 'next/image'

const beliefs = [
  { t: 'Sustainable technology', d: 'Building systems designed for long-term reliability and maintainability.' },
  { t: 'Long-term partnerships', d: 'Committed to building lasting relationships with our clients.' },
  { t: 'Compliance and transparency', d: 'Operating with full transparency and regulatory compliance.' },
  { t: 'Production-ready systems', d: 'Delivering solutions built for real-world production environments.' },
]

const approach = [
  { t: 'Technology as infrastructure, not experiments', d: 'We build systems that are reliable, scalable, and production-ready from day one.' },
  { t: 'Operations driven by systems and data', d: 'Our operational approach leverages technology and data to ensure efficiency and quality.' },
  { t: 'Compliance embedded into execution', d: 'Compliance is not an afterthought; it\u2019s integrated into every aspect of our operations.' },
  { t: 'Solutions designed for longevity', d: 'We focus on building systems that will serve your business for years to come.' },
]

export const metadata = {
  title: 'About',
  description:
    'MENARUSH TECHNOLOGY is an Egypt-registered, ITIDA-registered technology company building and operating digital systems for modern businesses.',
}

export default function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="About"
        title="Building and operating digital systems for modern businesses."
        lead="MENARUSH TECHNOLOGY is a technology company focused on building and operating digital systems for modern businesses. Our team combines engineering expertise with operational experience to help clients scale reliably across markets."
      />

      <section className="container-x section-y">
        <p className="eyebrow">We believe in</p>
        <h2 className="h2 mt-4">Principles we don’t compromise on.</h2>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {beliefs.map((b) => (
            <div key={b.t} className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7">
              <h3 className="font-display text-lg text-white">{b.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-white/[0.06] bg-[#070b16]">
        <div className="container-x section-y">
          <p className="eyebrow">Our approach</p>
          <h2 className="h2 mt-4">How we think about every engagement.</h2>
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {approach.map((a, i) => (
              <div key={a.t} className="glass glass-hover rounded-2xl p-7">
                <span className="font-mono text-sm text-[#22D3EE]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 font-display text-lg text-white">{a.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{a.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  )
}
