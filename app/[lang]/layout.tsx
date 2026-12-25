import type { Metadata } from 'next'
import { Inter, Space_Grotesk, JetBrains_Mono, Cairo } from 'next/font/google'
import { notFound } from 'next/navigation'
import '../globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { LANGS, dict, isLang } from '@/lib/i18n'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-display', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })
const cairo = Cairo({ subsets: ['arabic', 'latin'], variable: '--font-arabic', display: 'swap' })

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

export const dynamicParams = false

export async function generateMetadata({
  params,
}: {
  params: { lang: string }
}): Promise<Metadata> {
  if (!isLang(params.lang)) return {}
  const lang = params.lang
  const m = dict[lang].meta
  return {
    metadataBase: new URL('https://www.menarushtechnology.com'),
    title: { default: m.title, template: '%s · MENARUSH TECHNOLOGY' },
    description: m.description,
    alternates: {
      canonical: `https://www.menarushtechnology.com/${lang}`,
      languages: {
        en: 'https://www.menarushtechnology.com/en',
        ar: 'https://www.menarushtechnology.com/ar',
        zh: 'https://www.menarushtechnology.com/zh',
      },
    },
    openGraph: {
      title: m.title,
      description: m.description,
      url: `https://www.menarushtechnology.com/${lang}`,
      siteName: 'MENARUSH TECHNOLOGY',
      images: [{ url: '/images/hero.webp', width: 1344, height: 756 }],
      type: 'website',
      locale: lang === 'zh' ? 'zh_CN' : lang === 'ar' ? 'ar_EG' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: m.title,
      description: m.description,
      images: ['/images/hero.webp'],
    },
  }
}

export default function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { lang: string }
}) {
  if (!isLang(params.lang)) notFound()
  const lang = params.lang

  return (
    <html
      lang={lang}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className={`${inter.variable} ${display.variable} ${mono.variable} ${cairo.variable}`}
    >
      <body
        className={`min-h-screen bg-[#04060c] text-[var(--text-primary)] ${
          lang === 'ar' ? 'font-arabic' : 'font-sans'
        }`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'MENARUSH TECHNOLOGY',
              url: 'https://www.menarushtechnology.com',
              logo: 'https://www.menarushtechnology.com/icon.svg',
              email: 'support@menarushtechnology.com',
              telephone: '+20 101 849 9764',
              taxID: '756903386',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '16B Wali Al Ahd Street, Unit 614, 6th Floor',
                addressLocality: 'Cairo',
                addressRegion: 'Cairo Governorate',
                addressCountry: 'EG',
              },
              sameAs: ['https://www.linkedin.com/company/menarush-technology/'],
            }),
          }}
        />
        <Navigation lang={lang} />
        <main>{children}</main>
        <Footer lang={lang} />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
