import Image from 'next/image'

export default function PageHero({
  eyebrow,
  title,
  lead,
  image,
}: {
  eyebrow: string
  title: string
  lead?: string
  image?: string
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.06]">
      {image && (
        <div className="absolute inset-y-0 end-0 w-full opacity-60 md:w-3/5">
          <Image src={image} alt="" fill priority sizes="60vw" className="object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#04060c] via-[#04060c]/80 to-transparent rtl:bg-gradient-to-l" />
        </div>
      )}
      <div className="bg-grid absolute inset-0 opacity-30" />
      <div className="glow-orb -top-40 right-[-10%] h-[420px] w-[420px] bg-[#5B8CFF]/20" />
      <div className="glow-orb bottom-[-60%] left-[10%] h-[320px] w-[320px] bg-[#22D3EE]/10" />
      <div className="container-x relative py-20 md:py-28">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="h1 mt-4 max-w-3xl">{title}</h1>
        {lead && <p className="lead mt-6 max-w-2xl">{lead}</p>}
      </div>
    </section>
  )
}
