import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Inter } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400','500','600','700','800'],
  variable: '--font-jakarta',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400','500'],
  variable: '--font-inter',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F97316',
}

export const metadata: Metadata = {
  title: 'Orlee Laundry — Bersih, Wangi, Rapih',
  description: 'Jasa laundry terpercaya di Lampung. 2 outlet: Metro & Gading Rejo. Kiloan, satuan, ekspress, kilat. Antar jemput tersedia.',
  keywords: ['laundry metro lampung','laundry gading rejo pringsewu','orlee laundry','cuci kiloan lampung','laundry antar jemput metro'],
  openGraph: {
    title: 'Orlee Laundry — Bersih, Wangi, Rapih',
    description: 'Jasa laundry terpercaya di Lampung dengan 2 outlet aktif.',
    type: 'website',
    locale: 'id_ID',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${jakarta.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  )
}
