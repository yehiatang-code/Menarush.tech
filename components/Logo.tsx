import Link from 'next/link'

export default function Logo({ href = '/' }: { href?: string }) {
  return (
    <Link
      href={href}
      aria-label="MENARUSH TECHNOLOGY — Home"
      className="group flex items-center gap-3"
    >
      <svg
        width="40"
        height="40"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        <defs>
          <linearGradient id="mr-owl" x1="22" y1="22" x2="78" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#22D3EE" />
            <stop offset="0.55" stopColor="#5B8CFF" />
            <stop offset="1" stopColor="#A78BFA" />
          </linearGradient>
        </defs>

        {/* Body */}
        <ellipse
          cx="50"
          cy="58"
          rx="23"
          ry="20.5"
          stroke="url(#mr-owl)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Eyes */}
        <circle cx="38.5" cy="47.5" r="9.5" stroke="url(#mr-owl)" strokeWidth="3" />
        <circle cx="61.5" cy="47.5" r="9.5" stroke="url(#mr-owl)" strokeWidth="3" />
        <circle cx="38.5" cy="47.5" r="4" fill="url(#mr-owl)" />
        <circle cx="61.5" cy="47.5" r="4" fill="url(#mr-owl)" />
        {/* Brows */}
        <path
          d="M28.5 39.5 Q38.5 35 48.5 39.5"
          stroke="url(#mr-owl)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M51.5 39.5 Q61.5 35 71.5 39.5"
          stroke="url(#mr-owl)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Beak */}
        <path d="M46.6 55.5 L50 62.5 L53.4 55.5 Z" fill="url(#mr-owl)" />
        {/* Feet */}
        <path d="M38 82 L33 88 L38 88 Z" fill="url(#mr-owl)" />
        <path d="M62 82 L57 88 L62 88 Z" fill="url(#mr-owl)" />
      </svg>

      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-semibold tracking-[0.16em] text-white">
          MENARUSH
        </span>
        <span className="mt-1 font-mono text-[9px] tracking-[0.32em] text-[var(--text-muted)]">
          TECHNOLOGY
        </span>
      </span>
    </Link>
  )
}
