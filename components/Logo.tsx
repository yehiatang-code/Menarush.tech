import Link from 'next/link'

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label="MENARUSH TECHNOLOGY — Home"
      className="group flex items-center gap-3"
    >
      <svg
        width="36"
        height="36"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        <defs>
          <linearGradient id="mr-mark" x1="10" y1="10" x2="90" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#22D3EE" />
            <stop offset="0.55" stopColor="#5B8CFF" />
            <stop offset="1" stopColor="#A78BFA" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="58" rx="22" ry="20" stroke="url(#mr-mark)" strokeWidth="2.6" />
        <circle cx="38" cy="48" r="9" stroke="url(#mr-mark)" strokeWidth="2.6" />
        <circle cx="62" cy="48" r="9" stroke="url(#mr-mark)" strokeWidth="2.6" />
        <circle cx="38" cy="48" r="4" fill="#22D3EE" />
        <circle cx="62" cy="48" r="4" fill="#22D3EE" />
        <path d="M 28 40 Q 38 36 48 40" stroke="url(#mr-mark)" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 52 40 Q 62 36 72 40" stroke="url(#mr-mark)" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M 47 55 L 50 62 L 53 55 Z" fill="#A78BFA" />
        <path d="M 38 82 L 33 88 L 38 88 Z" fill="#A78BFA" />
        <path d="M 62 82 L 57 88 L 62 88 Z" fill="#A78BFA" />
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
