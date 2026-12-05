import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'openNight - Descubra os Melhores Rolês de São Paulo',
  description: 'A plataforma que conecta você aos melhores bares, baladas, shows e eventos de São Paulo. Descubra rolês incríveis, avalie e compartilhe suas experiências.',
  keywords: ['bares', 'baladas', 'shows', 'eventos', 'São Paulo', 'vida noturna', 'nightlife', 'rolê'],
  authors: [{ name: 'openNight' }],
  creator: 'openNight',
  publisher: 'openNight',
  openGraph: {
    title: 'openNight - O Melhor Rolê. Agora. Aqui.',
    description: 'Encontre bares, festas, shows e eventos abertos agora na sua região.',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'openNight',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'openNight - Descubra os Melhores Rolês de SP',
    description: 'A plataforma que conecta você aos melhores rolês de São Paulo.',
  },
  robots: {
    index: true,
    follow: true,
  },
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
  themeColor: '#1a0a1f',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="dark bg-background">
      <body className="font-sans antialiased min-h-screen bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
