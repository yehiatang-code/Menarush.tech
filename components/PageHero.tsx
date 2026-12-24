export default function PageHero({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string
  title: string
  lead?: string
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.06]">
      <div className="bg-grid absolute inset-0 opacity-30" />
      <div className="glow-orb -top-40 right-[-10%] h-[420px] w-[420px] bg-[#5B8CFF]/20" />
      <div className="glow-orb bottom-[-60%] left-[10%] h-[320px] w-[320px] bg-[#22D3EE]/10" />
      <div className="container-x relative py-20 md:py-28">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="h1 mt-4 max-w-4xl">{title}</h1>
        {lead && <p className="lead mt-6 max-w-2xl">{lead}</p>}
      </div>
    </section>
  )
}
