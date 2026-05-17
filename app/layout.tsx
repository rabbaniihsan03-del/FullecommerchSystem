import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: 'Rabbdev | Premium Fashion Essentials',
  description: 'Discover timeless wardrobe essentials crafted with premium materials. Shop our collection of minimalist fashion pieces designed for modern living.',
  keywords: ['fashion', 'clothing', 'streetwear', 'minimalist', 'premium', 'essentials', 'indonesia'],
  authors: [{ name: 'Rabbdev' }],
  creator: 'Rabbdev',
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://rabbdev.id',
    title: 'Rabbdev | Premium Fashion Essentials',
    description: 'Discover timeless wardrobe essentials crafted with premium materials.',
    siteName: 'Rabbdev',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rabbdev | Premium Fashion Essentials',
    description: 'Discover timeless wardrobe essentials crafted with premium materials.',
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
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f5f3' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1a1a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased min-h-screen">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
