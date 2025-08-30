import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import Header from '@/components/header'

export const metadata: Metadata = {
  title: 'Nano Banana Image Generator',
  description: 'AI-powered image generation with Nano Banana - Create stunning visuals from your imagination!',
  icons: {
    icon: '/nano-banana.png',
    shortcut: '/nano-banana.png',
    apple: '/nano-banana.png',
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Header />
        <main className="pt-20">
          {children}
        </main>
        <Analytics />
      </body>
    </html>
  )
}
