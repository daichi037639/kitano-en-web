import type { Metadata } from 'next'
import { Noto_Serif_JP, Noto_Sans_JP, Cormorant_Garamond, Inter, Shippori_Mincho } from 'next/font/google'
import './globals.css'

const notoSerifJP = Noto_Serif_JP({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-serif-ja',
})
const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-sans-ja',
})
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-serif-en',
})
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans-en',
})
const shipporiMincho = Shippori_Mincho({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-mincho',
})

export const metadata: Metadata = {
  title: '喜多の園 | 創業1853年 長野の日本茶',
  description: '長野善光寺下に店を構える創業170年の老舗日本茶専門店',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body
        className={`${notoSerifJP.variable} ${notoSansJP.variable} ${cormorant.variable} ${inter.variable} ${shipporiMincho.variable} bg-ivory text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
