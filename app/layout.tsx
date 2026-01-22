import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'MENARUSH TECHNOLOGY - Building Reliable Digital Infrastructure for Global Platforms',
  description: 'MENARUSH TECHNOLOGY is an Egypt-registered technology company specializing in software engineering, digital platforms, and local operational support for international businesses.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-gray-950">
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

