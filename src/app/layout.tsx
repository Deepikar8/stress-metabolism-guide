import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { Analytics } from '@vercel/analytics/next'

const geist = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://stress-metabolism-guide.vercel.app'),
  title: {
    template: '%s | Stress & Metabolism Guide',
    default: 'Stress & Metabolism Guide',
  },
  description:
    'Evidence-based guide to chronic stress, cortisol, metabolism, and how to recognize when your body is dysregulated',
  openGraph: {
    title: 'Stress & Metabolism Guide',
    description: 'Evidence-based guide to chronic stress, cortisol, metabolism, and how to recognize when your body is dysregulated',
    url: '/',
    siteName: 'Stress & Metabolism Guide',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Stress & Metabolism Guide',
    description: 'Evidence-based guide to chronic stress, cortisol, metabolism, and how to recognize when your body is dysregulated',
  },
}

import { ThemeProvider } from '@/components/ThemeProvider'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-stone-50 text-stone-800 dark:bg-stone-900 dark:text-stone-200 transition-colors duration-300">
        <ThemeProvider>
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
