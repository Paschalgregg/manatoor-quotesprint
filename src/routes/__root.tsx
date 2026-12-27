import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

import { NotFoundPage } from '@/components/error-pages'

import '../styles.css'

const siteName = 'Quote Revival Sprint for UK Boiler Installers | Manatoor'
const siteDescription =
  'We contact your past quotes and enquiries, find who’s still interested, and book them into your diary. For UK boiler and heating installers.'
// Link previews need an absolute URL. Update this if the domain changes.
const shareImage = 'https://website-replication-35fabf.netlify.app/og-image.png'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: siteName },
      { name: 'description', content: siteDescription },
      { property: 'og:title', content: siteName },
      { property: 'og:description', content: siteDescription },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Manatoor' },
      { property: 'og:locale', content: 'en_GB' },
      { property: 'og:image', content: shareImage },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      {
        property: 'og:image:alt',
        content: 'Manatoor logo with the words Quote Revival Sprint',
      },
      { name: 'theme-color', content: '#ffffff' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [
      {
        rel: 'preload',
        as: 'font',
        type: 'font/woff2',
        href: '/fonts/mona-sans.woff2',
        crossOrigin: 'anonymous',
      },
      { rel: 'icon', sizes: '16x16 32x32 48x48', href: '/favicon.ico' },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '192x192',
        href: '/icon-192.png',
      },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFoundPage,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
