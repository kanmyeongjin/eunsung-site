import type { Metadata } from 'next'
import { IBM_Plex_Sans_KR } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const plex = IBM_Plex_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plex',
  display: 'swap',
})

export const metadata: Metadata = {
  title: '주식회사 은성이앤지 (eunsung&G Co.Ltd)',
  description: '소방시설·기계설비 공사 전문 기업 주식회사 은성이앤지입니다.',
  metadataBase: new URL('https://www.eunsungeng.co.kr'),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko" className={plex.variable}>
      <body className="font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
