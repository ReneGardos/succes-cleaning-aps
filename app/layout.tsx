import type { Metadata, Viewport } from 'next'
import { Inter, Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Header from '@/components/header'
import { Footer } from '@/components/footer'
import CookieConsent from '@/components/cookie-consent'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
})

const manrope = Manrope({
  subsets: ["latin"],
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  title: 'Success Cleaning | Professionel Erhvervsrengøring i Midtjylland',
  description: 'Pålidelig og professionel rengøring til virksomheder i hele Midtjylland. Kontorrengøring, industrirengøring, ejendomsservice og skræddersyede løsninger. Ring +45 21 12 70 55.',
  keywords: ['erhvervsrengøring', 'kontorrengøring', 'rengøring midtjylland', 'professionel rengøring', 'industrirengøring', 'succes cleaning'],
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="da" data-scroll-behavior="smooth" className={`${inter.variable} ${manrope.variable} bg-background`}>
      <body className="font-sans antialiased">
        <Header />
        {children}
        <Footer />
        <CookieConsent />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
