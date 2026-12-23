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
  // 한글 폰트는 조각이 280개라 미리 받으면 로고·본문이 밀린다. 쓰는 글자 조각만 받게 한다.
  preload: false,
})

export const metadata: Metadata = {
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
