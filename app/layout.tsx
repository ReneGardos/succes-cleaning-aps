import type { Metadata, Viewport } from 'next'
import { Inter, Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Header from '@/components/header'
import { Footer } from '@/components/footer'
import CookieConsent from '@/components/cookie-consent'
import { localBusinessSchema } from '@/lib/local-seo'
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
    default: 'Erhvervsrengøring Midtjylland | Silkeborg, Herning, Ikast & Holstebro – Success Cleaning',
    template: '%s',
  },
  description: 'Erhvervsrengøring i Midtjylland: Silkeborg, Herning, Ikast, Holstebro og Aarhus. Kontorrengøring, industrirengøring og ejendomsservice med fast kontaktperson. Gratis tilbud – ring +45 50 90 79 07.',
  alternates: { canonical: '/' },
  keywords: ['erhvervsrengøring Midtjylland', 'erhvervsrengøring Silkeborg', 'erhvervsrengøring Herning', 'erhvervsrengøring Ikast', 'erhvervsrengøring Holstebro', 'rengøring Silkeborg', 'erhvervsrengøring Aarhus', 'rengøring Herning', 'kontorrengøring', 'industrirengøring', 'butiksrengøring', 'ejendomsservice', 'professionel rengøring', 'rengøringsfirma'],
  openGraph: { siteName: 'Success Cleaning', locale: 'da_DK', type: 'website', url: '/', title: 'Erhvervsrengøring i Midtjylland – Success Cleaning', description: 'Professionel erhvervsrengøring i Silkeborg, Herning, Ikast, Holstebro og hele Midtjylland.', images: [{ url: '/images/hero-team-blue.png', width: 1200, height: 630, alt: 'Success Cleaning – erhvervsrengøring i Midtjylland' }] },
  robots: { index: true, follow: true },
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
        <Header />
        {children}
        <Footer />
        <CookieConsent />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
