'use client'

import Link from 'next/link'

export default function Logo() {
  return (
    <Link 
      href="/" 
      className="flex items-center space-x-3 group transition-all duration-300 hover:-translate-y-0.5"
      aria-label="MENA RUSH Home"
    >
      {/* Owl Icon - Optimized SVG */}
      <div className="flex-shrink-0">
        <svg
          width="52"
          height="52"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-all duration-300 group-hover:opacity-90 group-hover:scale-105 group-active:scale-95"
        >
          {/* Owl Body - Rounded shape */}
          <ellipse
            cx="50"
            cy="58"
            rx="22"
            ry="20"
            stroke="var(--accent)"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Left Eye - Large and round */}
          <circle
            cx="38"
            cy="48"
            r="9"
            stroke="var(--accent)"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Right Eye - Large and round */}
          <circle
            cx="62"
            cy="48"
            r="9"
            stroke="var(--accent)"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Eye Pupils */}
          <circle cx="38" cy="48" r="4" fill="var(--accent)" />
          <circle cx="62" cy="48" r="4" fill="var(--accent)" />
          {/* Left Eyebrow - Distinct arch */}
          <path
            d="M 28 40 Q 38 36 48 40"
            stroke="var(--accent)"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Right Eyebrow - Distinct arch */}
          <path
            d="M 52 40 Q 62 36 72 40"
            stroke="var(--accent)"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Beak - Small triangular */}
          <path
            d="M 47 55 L 50 62 L 53 55 Z"
            fill="var(--accent)"
            stroke="var(--accent)"
            strokeWidth="1"
          />
          {/* Left Foot - Small triangular */}
          <path
            d="M 38 82 L 33 88 L 38 88 Z"
            fill="var(--accent)"
          />
          {/* Right Foot - Small triangular */}
          <path
            d="M 62 82 L 57 88 L 62 88 Z"
            fill="var(--accent)"
          />
        </svg>
      </div>
      
      {/* Text - Thin, modern, monolinear style */}
      <div className="flex flex-col leading-[1.1]">
        <span className="text-[var(--accent)] font-extralight text-[24px] tracking-[0.2em] group-hover:opacity-90 group-active:opacity-70 transition-all duration-300">
          MENA
        </span>
        <span className="text-[var(--accent)] font-extralight text-[24px] tracking-[0.2em] group-hover:opacity-90 group-active:opacity-70 transition-all duration-300">
          RUSH
        </span>
      </div>
    </Link>
  )
}

