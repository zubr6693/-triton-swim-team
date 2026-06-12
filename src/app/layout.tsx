import type { Metadata } from 'next'
import { Bebas_Neue, Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Triton Swim Team — Youth Swimming Ages 7–14',
    template: '%s | Triton Swim Team',
  },
  description:
    'Triton Swim Team is a high-energy youth swim club for kids ages 7–14. Expert coaches, competitive meets, and a family that cheers you on every lap.',
  keywords: ['triton swim team', 'youth swimming', 'kids swim club', 'competitive swimming', 'swim lessons'],
  openGraph: {
    title: 'Triton Swim Team',
    description: 'Make Waves. Make History.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-ink">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
