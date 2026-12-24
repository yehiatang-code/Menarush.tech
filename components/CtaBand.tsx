import Link from 'next/link'

export default function CtaBand({
  title = 'Have a platform to build — or a workflow to automate?',
  text = 'Tell us what you need. We reply within 2–3 business days.',
  primaryHref = '/contact',
  primaryLabel = 'Start a conversation',
  secondaryHref,
  secondaryLabel,
}: {
  title?: string
  text?: string
  primaryHref?: string
  primaryLabel?: string
  secondaryHref?: string
  secondaryLabel?: string
}) {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] py-20 md:py-28">
      <div className="bg-grid absolute inset-0 opacity-20" />
      <div className="glow-orb left-1/2 top-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 bg-[#5B8CFF]/15" />
      <div className="container-x relative">
        <div className="glass relative overflow-hidden rounded-3xl px-8 py-12 text-center md:px-16 md:py-16">
          <h2 className="h2 mx-auto max-w-3xl">{title}</h2>
          <p className="lead mx-auto mt-5 max-w-xl">{text}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href={primaryHref} className="btn-primary">
              {primaryLabel}
            </Link>
            {secondaryHref && secondaryLabel && (
              <Link href={secondaryHref} className="btn-ghost">
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
