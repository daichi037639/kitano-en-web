import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

const isExport = process.env.NEXT_EXPORT === '1'

export default withNextIntl({
  ...(isExport ? { output: 'export' } : {}),
  images: {
    unoptimized: isExport,
    remotePatterns: [
      { hostname: 'images.unsplash.com' },
    ],
  },
})
