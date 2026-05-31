'use client'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ChevronDown } from 'lucide-react'
import HeroTextShop from './HeroTextShop'

// ssr: false でサーバーレンダリングを完全にスキップ。
// ReactのSSRはvideoのmuted属性をHTMLに出力しないバグがあり、
// ブラウザがhydration前に自動再生をブロックする。
// クライアントのみで生成することでその問題を回避する。
const HeroVideo = dynamic(() => import('./HeroVideo'), { ssr: false })

export default function HeroSection() {
  const params = useParams()
  const locale = params.locale as string
  const isJa = locale === 'ja'
  const isFr = locale === 'fr'

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <HeroVideo />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/40 to-transparent" />

      {/* ヒーローテキスト - 右上オーバーレイ */}
      <HeroTextShop
        className="absolute right-24 top-28 z-20 w-[6rem] md:w-[7rem] lg:w-[8.5rem] text-white"
        aria-hidden="true"
      />

      {/* 商品を見るボタン - 動画下部に重ねて配置 */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20">
        <Link
          href={`/${locale}/shop`}
          className="block bg-forest hover:bg-ink/80 text-ivory text-sm tracking-widest px-10 py-2.5 rounded-full shadow-lg shadow-ink/40 transition-colors duration-300"
        >
          {isJa ? '商品を見る' : isFr ? 'Découvrir' : 'Shop Now'}
        </Link>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ivory/60">
        <ChevronDown size={32} />
      </div>
    </section>
  )
}
