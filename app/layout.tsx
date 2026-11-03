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
  metadataBase: new URL('https://www.successcleaningaps.dk'),
  title: {
    default: 'Success Cleaning | Professionel Erhvervsrengøring i Midtjylland',
    template: '%s',
  },
  description: 'Pålidelig og professionel rengøring til virksomheder i hele Midtjylland. Kontorrengøring, industrirengøring, ejendomsservice og skræddersyede løsninger. Ring +45 21 12 70 55.',
  keywords: ['erhvervsrengøring Midtjylland', 'rengøring Silkeborg', 'erhvervsrengøring Aarhus', 'rengøring Herning', 'kontorrengøring', 'industrirengøring', 'butiksrengøring', 'ejendomsservice', 'professionel rengøring', 'rengøringsfirma'],
  openGraph: { siteName: 'Success Cleaning', locale: 'da_DK', type: 'website' },
  robots: { index: true, follow: true },
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon-48.png',
    apple: { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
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
