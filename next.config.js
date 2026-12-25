/** @type {import('next').NextConfig} */
const legacyPaths = [
  'ai',
  'solutions',
  'industries',
  'capabilities',
  'compliance',
  'about',
  'contact',
  'privacy',
  'terms',
]

const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/', destination: '/en', permanent: false },
      ...legacyPaths.map((p) => ({ source: `/${p}`, destination: `/en/${p}`, permanent: false })),
    ]
  },
}

module.exports = nextConfig





