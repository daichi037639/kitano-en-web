'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState, useCallback } from 'react'
import { useParams } from 'next/navigation'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const dummyProducts = [
  {
    id: '1',
    slug: 'fukuryoku-sencha',
    nameJa: '福緑 煎茶',
    nameEn: 'Fukuryoku Sencha',
    price: 1620,
    badge: '人気No.1',
    image: '/material/24944993_s.jpg',
  },
  {
    id: '2',
    slug: 'kincha-hojicha',
    nameJa: '金茶 ほうじ茶',
    nameEn: 'Kincha Hojicha',
    price: 1404,
    badge: '季節限定',
    image: '/material/34522490_s.jpg',
  },
  {
    id: '3',
    slug: 'gift-set-sakura',
    nameJa: 'ギフトセット 桜',
    nameEn: 'Gift Set Sakura',
    price: 3240,
    badge: 'ギフト人気',
    image: '/material/hot-green-tea-glass-with-cream-topped-with-green-tea-decorated-with-green-tea-powder.jpg',
  },
  {
    id: '4',
    slug: 'matcha-premium',
    nameJa: '特撰 抹茶',
    nameEn: 'Premium Matcha',
    price: 2160,
    badge: '新入荷',
    image: '/material/25554806_s.jpg',
  },
  {
    id: '5',
    slug: 'genmaicha',
    nameJa: '玄米茶',
    nameEn: 'Genmaicha',
    price: 1188,
    badge: '',
    image: '/material/25554809_s.jpg',
  },
]

export default function FeaturedProductsSection() {
  const params = useParams()
  const locale = params.locale as string
  const sectionRef = useRef(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const isJa = locale === 'ja'
  const isFr = locale === 'fr'

  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(true)

  const onScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setCanLeft(el.scrollLeft > 4)
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4)
  }, [])

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollRef.current
    if (!el) return
    const card = el.querySelector('[data-card]') as HTMLElement | null
    const step = card ? card.offsetWidth + 24 : 300
    el.scrollBy({ left: dir === 'right' ? step : -step, behavior: 'smooth' })
  }

  return (
    <section ref={sectionRef} className="py-10 bg-ivory overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* タイトル */}
        <div className="text-center mb-8 px-6">
          <p className="font-serif-en text-gold tracking-[0.3em] text-xs mb-3">FEATURED</p>
          <h2 className="font-serif-ja text-3xl font-bold text-ink">
            {isJa ? 'おすすめの一品' : isFr ? 'Nos sélections' : 'Featured Products'}
          </h2>
          <div className="w-12 h-px bg-gold mx-auto mt-6" />
        </div>

        {/* カルーセル */}
        <div className="relative">
          {/* 左矢印 */}
          <button
            onClick={() => scroll('left')}
            disabled={!canLeft}
            className={`absolute left-2 top-1/2 -translate-y-8 z-10 w-10 h-10 rounded-full bg-ivory border border-gold/40 shadow-md flex items-center justify-center transition-all hover:bg-gold hover:text-ivory hover:border-gold ${
              canLeft ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            aria-label="前へ"
          >
            <ChevronLeft size={20} />
          </button>

          {/* スクロールコンテナ */}
          <div
            ref={scrollRef}
            onScroll={onScroll}
            className="flex gap-6 overflow-x-auto px-6 pb-4 scroll-smooth [&::-webkit-scrollbar]:hidden"
            style={{ scrollbarWidth: 'none' }}
          >

            {dummyProducts.map((product) => (
              <div
                key={product.id}
                data-card
                className="flex-none w-72 bg-ivory rounded-sm shadow-md group"
              >
                <div className="relative h-56 overflow-hidden rounded-t-sm">
                  <Image
                    src={product.image}
                    alt={product.nameJa}
                    fill
                    sizes="288px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.badge && (
                    <span className="absolute top-3 left-3 bg-gold text-ivory text-xs px-2 py-1 tracking-wide shadow-sm">
                      {product.badge}
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <h3 className="font-serif-ja text-lg font-bold text-ink mb-1">
                    {isJa ? product.nameJa : product.nameEn}
                  </h3>
                  <p className="text-gold font-serif-en text-lg mb-4">
                    ¥{product.price.toLocaleString()}
                  </p>
                  <button className="w-full border border-forest text-forest py-2 text-sm tracking-widest hover:bg-forest hover:text-ivory transition-all shadow-sm hover:shadow-md">
                    {isJa ? 'カートに入れる' : isFr ? 'Ajouter au panier' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}

            {/* 右端の余白 */}
            <div className="flex-none w-2" />
          </div>

          {/* 右矢印 */}
          <button
            onClick={() => scroll('right')}
            disabled={!canRight}
            className={`absolute right-2 top-1/2 -translate-y-8 z-10 w-10 h-10 rounded-full bg-ivory border border-gold/40 shadow-md flex items-center justify-center transition-all hover:bg-gold hover:text-ivory hover:border-gold ${
              canRight ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            aria-label="次へ"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* もっと見るリンク */}
        <div className="text-center mt-10 px-6">
          <Link
            href={`/${locale}/shop`}
            className="inline-block bg-forest text-ivory px-10 py-3 text-sm tracking-widest hover:bg-forest-light transition-all shadow-md hover:shadow-lg hover:shadow-forest/30 hover:-translate-y-0.5"
          >
            {isJa ? 'すべての商品を見る' : isFr ? 'Voir tous les produits' : 'View All Products'}
          </Link>
        </div>
      </div>
    </section>
  )
}
