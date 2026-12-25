import Link from 'next/link'

export default function Logo({ href = '/' }: { href?: string }) {
  return (
    <Link
      href={href}
      aria-label="MENARUSH TECHNOLOGY — Home"
      className="group flex items-center gap-3"
    >
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        <defs>
          <linearGradient id="mr-mark" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#22D3EE" />
            <stop offset="0.55" stopColor="#5B8CFF" />
            <stop offset="1" stopColor="#A78BFA" />
          </linearGradient>
        </defs>
        <path
          d="M18 3l13 7.5v15L18 33 5 25.5v-15L18 3z"
          stroke="url(#mr-mark)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M12.5 22.5V14l5.5 4 5.5-4v8.5"
          stroke="url(#mr-mark)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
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
