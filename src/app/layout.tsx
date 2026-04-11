import type { Metadata } from 'next'
import { Montserrat, Poppins } from 'next/font/google'
import './globals.css'
import { ScrollToTop } from '@/components/ScrollToTop'

const poppins = Poppins({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  subsets: ['latin'],
})

const montserrat = Montserrat({
  weight: ['700'],
  variable: '--font-montserrat',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Plaiss - Unique Designs',
  description: 'Furniture for distinctive spaces',
  icons: {
    icon: '/images/logo3.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        {/* Favicon and social images - replace example domain with your real site URL */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/images/logo3.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

        {/* Open Graph & Twitter images (relative paths are OK; Google prefers absolute URLs for schema) */}
        <meta property="og:image" content="/images/logo3.png" />
        <meta name="twitter:image" content="/images/logo3.png" />

        {/* Organization structured data (replace https://yourdomain.com) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Plaiss',
              url: 'https://yourdomain.com',
              logo: 'https://yourdomain.com/images/logo3.png',
            }),
          }}
        />
      </head>
      <body
        className={`${poppins.variable} ${montserrat.variable} font-sans antialiased`}
      >
        <ScrollToTop />
        {children}
      </body>
    </html>
  )
}
