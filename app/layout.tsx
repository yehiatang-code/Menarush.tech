import type { Metadata } from 'next'
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-display', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://www.menarushtechnology.com'),
  title: {
    default: 'MENARUSH TECHNOLOGY — Digital infrastructure for global platforms',
    template: '%s · MENARUSH TECHNOLOGY',
  },
  description:
    'MENARUSH TECHNOLOGY is an Egypt-registered, ITIDA-registered technology company: software & SaaS engineering, platform operations, data, BPO and AI services — compliant local execution from Cairo.',
  keywords: [
    'MENARUSH',
    'Egypt technology company',
    'software development Cairo',
    'platform operations',
    'BPO Egypt',
    'Arabic localization',
    'Arabic AI services',
    'AI automation',
  ],
  openGraph: {
    title: 'MENARUSH TECHNOLOGY — Digital infrastructure for global platforms',
    description:
      'We design, build and operate scalable digital systems — with compliant local execution from Cairo.',
    url: 'https://www.menarushtechnology.com',
    siteName: 'MENARUSH TECHNOLOGY',
    images: [{ url: '/images/hero.webp', width: 1344, height: 756 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MENARUSH TECHNOLOGY',
    description: 'Digital infrastructure for global platforms — compliant local execution from Cairo.',
    images: ['/images/hero.webp'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable} ${mono.variable}`}>
      <body className="min-h-screen bg-[#04060c] font-sans text-[var(--text-primary)] antialiased">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
