'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, useMemo } from 'react'
import { Heart, ShoppingCart, Check, ChevronDown, Minus, Plus, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

type Category = 'all' | 'sencha' | 'matcha' | 'hojicha' | 'gift' | 'teaware'
type SortKey = 'recommended' | 'price-asc' | 'price-desc' | 'new'

interface Product {
  id: string
  slug: string
  nameJa: string
  nameEn: string
  nameFr: string
  category: Exclude<Category, 'all'>
  price: number
  weight: string
  badge: string
  isNew: boolean
  descJa: string
  descEn: string
  descFr: string
  image: string
}

interface CartItem {
  product: Product
  quantity: number
}

const products: Product[] = [
  {
    id: '1',
    slug: 'aoi-no-shiro',
    nameJa: '上煎茶 葵の白',
    nameEn: 'Aoi no Shiro Sencha',
    nameFr: 'Sencha Aoi no Shiro',
    category: 'sencha',
    price: 1620,
    weight: '100g',
    badge: 'おすすめ',
    isNew: false,
    descJa: '清澄な水色と穏やかな甘みが特徴の上級煎茶。長野の清冽な空気が育んだ上品な一品。',
    descEn: 'A premium sencha with a clear liquor and gentle sweetness, nurtured by Nagano\'s crisp mountain air.',
    descFr: 'Un sencha premium à la couleur limpide et à la douceur subtile, cultivé dans l\'air pur de Nagano.',
    image: '/material/商品1.png',
  },
  {
    id: '2',
    slug: 'shinano-no-asa',
    nameJa: '深蒸し煎茶 信濃の朝',
    nameEn: 'Shinano no Asa',
    nameFr: 'Sencha Shinano no Asa',
    category: 'sencha',
    price: 1080,
    weight: '100g',
    badge: '',
    isNew: true,
    descJa: '深蒸し製法による濃厚なコクと鮮やかな緑色が自慢の煎茶。毎朝の一杯に。',
    descEn: 'A richly flavored deep-steamed sencha with a vivid green color — perfect for morning.',
    descFr: 'Un sencha profondément cuit à la vapeur, riche en saveur et d\'un vert éclatant.',
    image: '/material/商品2.png',
  },
  {
    id: '3',
    slug: 'seiryuu',
    nameJa: '煎茶 清流',
    nameEn: 'Seiryuu Sencha',
    nameFr: 'Sencha Seiryuu',
    category: 'sencha',
    price: 1404,
    weight: '100g',
    badge: '新入荷',
    isNew: true,
    descJa: '清らかな流れを思わせる香り立ちの良い煎茶。日常使いにも贈り物にもおすすめ。',
    descEn: 'A fragrant sencha with a clean, refreshing aroma — ideal as an everyday or gift tea.',
    descFr: 'Un sencha au parfum frais et pur, idéal pour offrir ou pour la dégustation quotidienne.',
    image: '/material/商品1.png',
  },
  {
    id: '4',
    slug: 'hana-no-shiro',
    nameJa: '薄茶 花の白',
    nameEn: 'Hana no Shiro Matcha',
    nameFr: 'Matcha Hana no Shiro',
    category: 'matcha',
    price: 2160,
    weight: '40g',
    badge: '人気No.1',
    isNew: false,
    descJa: '淡い花の香りをまとった薄茶用抹茶。石臼で丁寧に挽いた、繊細でなめらかな一品。',
    descEn: 'A delicate usucha matcha with a faint floral aroma, stone-ground with meticulous care.',
    descFr: 'Un matcha usucha délicat au parfum floral subtil, moulu à la meule de pierre avec soin.',
    image: '/material/商品2.png',
  },
  {
    id: '5',
    slug: 'matsu-no-midori',
    nameJa: '濃茶 松の緑',
    nameEn: 'Matsu no Midori Matcha',
    nameFr: 'Matcha Matsu no Midori',
    category: 'matcha',
    price: 5400,
    weight: '40g',
    badge: '',
    isNew: false,
    descJa: '茶道の濃茶に用いられる本格抹茶。深い緑と力強いコクが、茶席の格を高める。',
    descEn: 'A premium koicha matcha for the traditional tea ceremony, with a deep green hue and bold depth.',
    descFr: 'Un matcha koicha premium pour la cérémonie du thé, au vert profond et à la saveur intense.',
    image: '/material/商品1.png',
  },
  {
    id: '6',
    slug: 'kunka-hojicha',
    nameJa: '特上ほうじ茶 燻香',
    nameEn: 'Kunka Hojicha',
    nameFr: 'Hojicha Kunka',
    category: 'hojicha',
    price: 1296,
    weight: '100g',
    badge: 'おすすめ',
    isNew: false,
    descJa: '高温で丁寧に焙じた香ばしいほうじ茶。煙のような薫りと、ほのかな甘い後味が特徴。',
    descEn: 'A carefully roasted hojicha with a smoky fragrance and a pleasantly sweet, lingering finish.',
    descFr: 'Un hojicha torréfié avec soin, au parfum fumé et à la finale douce et agréable.',
    image: '/material/商品2.png',
  },
  {
    id: '7',
    slug: 'genmaicha',
    nameJa: '玄米茶',
    nameEn: 'Genmaicha',
    nameFr: 'Genmaicha',
    category: 'hojicha',
    price: 864,
    weight: '100g',
    badge: '',
    isNew: false,
    descJa: '番茶と玄米を合わせた素朴な味わい。香ばしい香りが食事のひとときに寄り添う。',
    descEn: 'A humble blend of bancha and roasted brown rice with a toasty aroma that pairs well with meals.',
    descFr: 'Un mélange humble de bancha et de riz brun torréfié, au parfum grillé, parfait à table.',
    image: '/material/商品1.png',
  },
  {
    id: '8',
    slug: 'sanshuno-ka',
    nameJa: 'お茶の詰め合わせ 三種の香',
    nameEn: 'Three Teas Gift Set',
    nameFr: 'Coffret Trois Thés',
    category: 'gift',
    price: 3240,
    weight: '各30g',
    badge: 'ギフト人気',
    isNew: false,
    descJa: '煎茶・抹茶・ほうじ茶を丁寧に箱に詰めた3種セット。のし・熨斗対応可。',
    descEn: 'A gift-ready assortment of sencha, matcha, and hojicha. Noshi wrapping available on request.',
    descFr: 'Un coffret cadeau de sencha, matcha et hojicha. Emballage noshi disponible sur demande.',
    image: '/material/商品2.png',
  },
  {
    id: '9',
    slug: 'natsu-no-okurimono',
    nameJa: '夏の贈り物セット',
    nameEn: 'Summer Gift Set',
    nameFr: 'Coffret Été',
    category: 'gift',
    price: 5400,
    weight: '各50g',
    badge: '季節限定',
    isNew: false,
    descJa: '涼やかな香りを届ける夏のギフトセット。和紙の化粧箱入りでそのままお持ちになれます。',
    descEn: 'A refreshing summer gift set in a washi paper box, bringing cool fragrance to the season.',
    descFr: 'Un coffret estival rafraîchissant dans une boîte en papier washi.',
    image: '/material/商品1.png',
  },
  {
    id: '10',
    slug: 'hakuji-kyusu',
    nameJa: '白磁急須',
    nameEn: 'White Porcelain Teapot',
    nameFr: 'Théière en Porcelaine Blanche',
    category: 'teaware',
    price: 8640,
    weight: '250ml',
    badge: '',
    isNew: false,
    descJa: '清潔感あふれる白磁の急須。茶葉の色合いをそのまま映し出す、茶人に愛される定番。',
    descEn: 'A pristine white porcelain kyusu that reflects the true color of the tea — a classic among tea lovers.',
    descFr: 'Une kyusu en porcelaine blanche immaculée, reflet fidèle de la couleur du thé.',
    image: '/material/商品2.png',
  },
]

const CATEGORIES: { key: Category; ja: string; en: string; fr: string }[] = [
  { key: 'all',      ja: '全商品',    en: 'All',      fr: 'Tous' },
  { key: 'sencha',   ja: '煎茶',      en: 'Sencha',   fr: 'Sencha' },
  { key: 'matcha',   ja: '抹茶',      en: 'Matcha',   fr: 'Matcha' },
  { key: 'hojicha',  ja: 'ほうじ茶',  en: 'Hojicha',  fr: 'Hojicha' },
  { key: 'gift',     ja: 'ギフト',    en: 'Gift',     fr: 'Cadeaux' },
  { key: 'teaware',  ja: '茶器',      en: 'Teaware',  fr: 'Ustensiles' },
]

const SORT_OPTIONS: { key: SortKey; ja: string; en: string; fr: string }[] = [
  { key: 'recommended', ja: 'おすすめ順',    en: 'Recommended',      fr: 'Recommandé' },
  { key: 'price-asc',   ja: '価格：安い順',  en: 'Price: Low to High', fr: 'Prix croissant' },
  { key: 'price-desc',  ja: '価格：高い順',  en: 'Price: High to Low', fr: 'Prix décroissant' },
  { key: 'new',         ja: '新着順',        en: 'Newest First',     fr: 'Nouveautés' },
]

function t(obj: { ja: string; en: string; fr: string }, locale: string) {
  if (locale === 'ja') return obj.ja
  if (locale === 'fr') return obj.fr
  return obj.en
}

export default function ShopContent({ locale }: { locale: string }) {
  const isJa = locale === 'ja'
  const isFr = locale === 'fr'

  const [selectedCategory, setSelectedCategory] = useState<Category>('all')
  const [sortKey, setSortKey]             = useState<SortKey>('recommended')
  const [sortOpen, setSortOpen]           = useState(false)
  const [favorites, setFavorites]         = useState<Set<string>>(new Set())
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)
  const [addedItems, setAddedItems]       = useState<Set<string>>(new Set())

  // カート状態
  const [cart, setCart]         = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)

  const totalItems = cart.reduce((s, i) => s + i.quantity, 0)
  const totalPrice = cart.reduce((s, i) => s + i.product.price * i.quantity, 0)

  const filteredProducts = useMemo(() => {
    return products
      .filter(p => selectedCategory === 'all' || p.category === selectedCategory)
      .filter(p => !showFavoritesOnly || favorites.has(p.id))
      .slice()
      .sort((a, b) => {
        switch (sortKey) {
          case 'price-asc':  return a.price - b.price
          case 'price-desc': return b.price - a.price
          case 'new':        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)
          default:           return 0
        }
      })
  }, [selectedCategory, sortKey, showFavoritesOnly, favorites])

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev =>
      prev
        .map(item => item.product.id === id ? { ...item, quantity: item.quantity + delta } : item)
        .filter(item => item.quantity > 0)
    )
  }

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.product.id !== id))
  }

  const handleAddToCart = (id: string) => {
    const product = products.find(p => p.id === id)!
    setCart(prev => {
      const existing = prev.find(item => item.product.id === id)
      if (existing) {
        return prev.map(item =>
          item.product.id === id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { product, quantity: 1 }]
    })
    // ボタン上の一時的なフィードバック
    setAddedItems(prev => new Set([...prev, id]))
    setTimeout(() => {
      setAddedItems(prev => {
        const next = new Set(prev)
        next.delete(id)
        return next
      })
    }, 1500)
  }

  const currentSort = SORT_OPTIONS.find(o => o.key === sortKey)!

  return (
    <div className="min-h-screen bg-ivory-light">

      {/* ─── Hero ─── */}
      <section className="relative w-full aspect-[1942/580] min-h-[240px] flex items-end overflow-hidden border-b border-gold/20 bg-ink">
        <Image
          src="/material/shop-hero.png"
          alt="Kitano-en Online Shop"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/30 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 to-transparent" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-12 pt-28">
          <nav className="flex items-center gap-2 text-xs text-ivory/80 mb-8 tracking-wide [text-shadow:0_1px_4px_rgba(0,0,0,0.8)]">
            <Link href={`/${locale}`} className="hover:text-gold transition-colors">
              {isJa ? 'ホーム' : isFr ? 'Accueil' : 'Home'}
            </Link>
            <span className="text-ivory/50">/</span>
            <span className="text-ivory">
              {isJa ? 'オンラインショップ' : isFr ? 'Boutique en ligne' : 'Online Shop'}
            </span>
          </nav>
          <p className="font-serif-en text-gold tracking-[0.3em] text-xs mb-3 uppercase [text-shadow:0_1px_4px_rgba(0,0,0,0.8)]">
            Online Shop
          </p>
          <h1 className="font-mincho text-4xl md:text-5xl font-bold text-ivory mb-4 tracking-widest [text-shadow:0_2px_8px_rgba(0,0,0,0.6)]">
            {isJa ? 'オンラインショップ' : isFr ? 'Boutique en ligne' : 'Online Shop'}
          </h1>
          <div className="w-12 h-px bg-gold mb-6" />
          <p className="text-sm text-ivory/75 leading-relaxed max-w-xl">
            {isJa
              ? '喜多の園が選び抜いた日本茶と茶器。ひとつひとつ真摯に向き合ってきた一品を、どうぞ。'
              : isFr
              ? 'Des thés japonais et ustensiles soigneusement sélectionnés par Kitano-en, façonnés avec sincérité.'
              : 'Carefully selected Japanese teas and teaware from Kitano-en, each crafted with sincerity.'}
          </p>
          <div className="mt-8 inline-flex items-center gap-3 border border-gold/40 px-4 py-2.5 text-xs text-ivory/60 tracking-wide">
            <span className="text-gold">◇</span>
            {isJa
              ? 'ギフトラッピング対応（+¥330）｜のし・メッセージカード無料'
              : isFr
              ? 'Emballage cadeau disponible (+¥330) · Carte message offerte'
              : 'Gift wrapping available (+¥330) · Message card included free'}
          </div>
        </div>
      </section>

      {/* ─── Sticky category tabs ─── */}
      <div className="sticky top-[72px] z-30 bg-ivory-light/96 backdrop-blur-sm border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-6">
          <div
            className="flex overflow-x-auto [&::-webkit-scrollbar]:hidden"
            style={{ scrollbarWidth: 'none' }}
          >
            {CATEGORIES.map(cat => {
              const count = cat.key === 'all'
                ? products.length
                : products.filter(p => p.category === cat.key).length
              return (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`flex-none py-4 px-5 text-sm tracking-wide border-b-2 transition-all whitespace-nowrap ${
                    selectedCategory === cat.key
                      ? 'border-forest text-forest font-bold'
                      : 'border-transparent text-ink/45 hover:text-ink/80 hover:border-gold/30'
                  }`}
                >
                  {t(cat, locale)}
                  <span className={`ml-1.5 text-[11px] ${
                    selectedCategory === cat.key ? 'text-forest/60' : 'text-ink/30'
                  }`}>
                    ({count})
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* ─── Sort bar ─── */}
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <p className="text-sm text-ink/45 tracking-wide">
            {filteredProducts.length}
            {isJa ? '点の商品' : isFr ? ' articles' : ' products'}
          </p>
          <button
            onClick={() => setShowFavoritesOnly(v => !v)}
            className={`flex items-center gap-1.5 text-xs border px-3 py-1.5 transition-colors ${
              showFavoritesOnly
                ? 'border-gold bg-gold/10 text-gold'
                : 'border-ink/20 text-ink/50 hover:border-gold/40 hover:text-ink'
            }`}
          >
            <Heart
              size={12}
              className={showFavoritesOnly ? 'fill-gold stroke-gold' : ''}
            />
            {isJa ? 'お気に入りのみ' : isFr ? 'Favoris' : 'Favorites only'}
          </button>
        </div>
        <div className="relative">
          <button
            onClick={() => setSortOpen(v => !v)}
            className="flex items-center gap-2 text-sm text-ink/65 border border-ink/20 px-4 py-2 hover:border-gold/60 hover:text-ink transition-colors"
          >
            {t(currentSort, locale)}
            <ChevronDown
              size={14}
              className={`transition-transform duration-200 ${sortOpen ? 'rotate-180' : ''}`}
            />
          </button>
          {sortOpen && (
            <>
              <div className="fixed inset-0 z-0" onClick={() => setSortOpen(false)} />
              <div className="absolute right-0 top-full mt-1 w-48 bg-white shadow-lg border border-ink/10 z-10">
                {SORT_OPTIONS.map(opt => (
                  <button
                    key={opt.key}
                    onClick={() => { setSortKey(opt.key); setSortOpen(false) }}
                    className={`block w-full text-left px-4 py-3 text-sm transition-colors hover:bg-ivory ${
                      sortKey === opt.key ? 'text-forest font-bold bg-ivory/60' : 'text-ink/65'
                    }`}
                  >
                    {t(opt, locale)}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* ─── Product grid ─── */}
      <div className="max-w-7xl mx-auto px-6 pb-28">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-24 text-ink/40 text-sm">
            {showFavoritesOnly
              ? (isJa ? 'お気に入りに登録した商品がありません' : isFr ? 'Aucun favori' : 'No favorites yet')
              : (isJa ? '該当する商品がありません' : isFr ? 'Aucun produit trouvé' : 'No products found')
            }
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8">
            {filteredProducts.map(product => {
              const name  = locale === 'ja' ? product.nameJa : locale === 'fr' ? product.nameFr : product.nameEn
              const desc  = locale === 'ja' ? product.descJa : locale === 'fr' ? product.descFr : product.descEn
              const catLabel = CATEGORIES.find(c => c.key === product.category)
              const isFav    = favorites.has(product.id)
              const isAdded  = addedItems.has(product.id)

              return (
                <article key={product.id} className="group flex flex-col">
                  {/* 画像エリア */}
                  <div className="relative aspect-[4/5] overflow-hidden bg-ivory mb-3">
                    <Link
                      href={`/${locale}/products/${product.slug}`}
                      className="block absolute inset-0"
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      <Image
                        src={product.image}
                        alt={name}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </Link>
                    {product.badge && (
                      <span className="absolute top-3 left-3 z-10 bg-gold text-ivory text-[11px] px-2.5 py-1 tracking-widest pointer-events-none">
                        {product.badge}
                      </span>
                    )}
                    {product.isNew && !product.badge && (
                      <span className="absolute top-3 left-3 z-10 bg-forest text-ivory text-[11px] px-2.5 py-1 tracking-widest pointer-events-none">
                        NEW
                      </span>
                    )}
                    {/* お気に入りボタン */}
                    <button
                      onClick={() => toggleFavorite(product.id)}
                      aria-label={isFav
                        ? (isJa ? 'お気に入りを解除' : 'Remove from favorites')
                        : (isJa ? 'お気に入りに追加' : 'Add to favorites')}
                      className={`absolute top-3 right-3 z-10 w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all duration-200 ${
                        isFav
                          ? 'bg-white scale-110'
                          : 'bg-white/85 backdrop-blur-sm hover:bg-white hover:scale-105'
                      }`}
                    >
                      <Heart
                        size={17}
                        className={`transition-all duration-200 ${
                          isFav
                            ? 'fill-gold stroke-gold'
                            : 'fill-none stroke-ink/35 group-hover:stroke-ink/60'
                        }`}
                      />
                    </button>
                    {/* カートアイコン（左下・常時表示、ホバーで非表示） */}
                    <button
                      onClick={() => handleAddToCart(product.id)}
                      aria-label={isJa ? 'カートに入れる' : isFr ? 'Ajouter au panier' : 'Add to cart'}
                      className={`absolute bottom-2.5 left-2.5 z-10 w-8 h-8 flex items-center justify-center shadow-sm transition-all duration-300 opacity-100 group-hover:opacity-0 ${
                        isAdded ? 'bg-forest' : 'bg-white/90 backdrop-blur-sm'
                      }`}
                    >
                      {isAdded
                        ? <Check size={13} strokeWidth={2.5} className="text-ivory" />
                        : <ShoppingCart size={13} strokeWidth={1.5} className="text-ink/60" />
                      }
                    </button>
                    {/* ホバーオーバーレイ：カートに入れる */}
                    <button
                      onClick={() => handleAddToCart(product.id)}
                      disabled={isAdded}
                      className="absolute inset-x-0 bottom-0 z-[5] py-2.5 bg-white/95 backdrop-blur-sm flex items-center justify-center gap-1.5 text-[11px] tracking-widest text-ink opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      {isAdded ? (
                        <>
                          <Check size={11} strokeWidth={2.5} className="text-forest" />
                          {isJa ? '追加しました' : isFr ? 'Ajouté' : 'Added'}
                        </>
                      ) : (
                        <>
                          <ShoppingCart size={11} strokeWidth={1.5} />
                          {isJa ? 'カートに入れる' : isFr ? 'Ajouter' : 'Add to Cart'}
                        </>
                      )}
                    </button>
                  </div>

                  {/* 商品情報 */}
                  <div className="flex flex-col flex-1">
                    {catLabel && (
                      <span className="text-[11px] tracking-[0.2em] text-forest/55 uppercase mb-1.5">
                        {t(catLabel, locale)}
                      </span>
                    )}
                    <Link
                      href={`/${locale}/products/${product.slug}`}
                      className="font-serif-ja text-sm font-bold text-ink hover:text-forest transition-colors mb-1.5 leading-snug"
                    >
                      {name}
                    </Link>
                    <p className="text-[11px] text-ink/55 leading-relaxed line-clamp-2 mb-2 flex-1">
                      {desc}
                    </p>
                    <div className="flex items-end justify-between">
                      <span className="text-[10px] text-ink/35 tracking-wide">{product.weight}</span>
                      <div className="text-right">
                        <span className="font-serif-en text-base text-gold leading-none">
                          ¥{product.price.toLocaleString()}
                        </span>
                        <span className="block text-[10px] text-ink/35 mt-0.5">
                          {isJa ? '税込' : isFr ? 'TTC' : 'incl. tax'}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>


{/* ─── カートウィジェット（右下固定） ─── */}
      <AnimatePresence>
        {cart.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.94 }}
            transition={{ type: 'spring', damping: 22, stiffness: 320 }}
            className="fixed bottom-6 right-6 z-50 w-72 rounded-2xl overflow-hidden shadow-2xl shadow-black/40"
            style={{ willChange: 'transform' }}
          >
            {/* ヘッダー部分（クリックで開閉） */}
            <button
              onClick={() => setCartOpen(v => !v)}
              className="w-full bg-ink/97 backdrop-blur-2xl px-4 pt-4 pb-3 text-left border border-white/10 rounded-t-2xl"
              style={{ borderBottom: 'none' }}
            >
              <div className="flex items-center justify-between mb-2">
                {/* カートアイコン + バッジ */}
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <ShoppingCart size={15} className="text-ivory/65" strokeWidth={1.75} />
                  </div>
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-gold rounded-full text-[9px] text-ink font-bold flex items-center justify-center leading-none">
                    {totalItems}
                  </span>
                </div>
                {/* ラベル + 開閉矢印 */}
                <div className="flex items-center gap-1.5 text-ivory/60">
                  <span className="font-sans-ja text-xs tracking-[0.15em] uppercase">
                    {isJa ? 'カート' : isFr ? 'Panier' : 'Cart'}
                  </span>
                  <ChevronDown
                    size={15}
                    className={`transition-transform duration-300 ${cartOpen ? 'rotate-180' : ''}`}
                  />
                </div>
              </div>

              {/* 合計金額（大きく・ゴールド） */}
              <div className="text-right">
                <p className="font-sans-ja text-[11px] tracking-[0.15em] text-ivory/50 uppercase mb-0.5">
                  {isJa ? '合計' : isFr ? 'Total' : 'Total'}
                </p>
                <motion.p
                  key={totalPrice}
                  initial={{ opacity: 0.4, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-sans-en text-[1.25rem] font-light text-gold leading-none tracking-tight"
                >
                  ¥{totalPrice.toLocaleString()}
                </motion.p>
              </div>
            </button>

            {/* 展開時：全アイテムリスト */}
            <AnimatePresence>
              {cartOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                  className="overflow-hidden bg-ink/97 backdrop-blur-2xl border-x border-white/10"
                >
                  <div className="px-4 pb-3 max-h-44 overflow-y-auto">
                    {cart.map((item, idx) => {
                      const iname = locale === 'ja' ? item.product.nameJa
                        : locale === 'fr' ? item.product.nameFr
                        : item.product.nameEn
                      return (
                        <div key={item.product.id} className={`py-2 ${idx > 0 ? 'border-t border-white/8' : ''}`}>
                          <div className="flex items-center justify-between gap-1 mb-2">
                            <span className="font-sans-ja text-[12px] text-ivory/75 truncate flex-1 leading-snug">{iname}</span>
                            <button
                              onClick={() => removeFromCart(item.product.id)}
                              className="shrink-0 w-6 h-6 flex items-center justify-center text-ivory/30 hover:text-ivory/75 transition-colors ml-1"
                              aria-label={isJa ? '削除' : 'Remove'}
                            >
                              <X size={14} />
                            </button>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => updateQuantity(item.product.id, -1)}
                                className="w-5 h-5 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center text-ivory/65 transition-colors"
                                aria-label={isJa ? '減らす' : 'Decrease'}
                              >
                                <Minus size={10} />
                              </button>
                              <span className="text-xs text-ivory/80 w-5 text-center tabular-nums font-medium">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.product.id, 1)}
                                className="w-5 h-5 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center text-ivory/65 transition-colors"
                                aria-label={isJa ? '増やす' : 'Increase'}
                              >
                                <Plus size={10} />
                              </button>
                            </div>
                            <span className="font-sans-en text-[13px] text-ivory/85">
                              ¥{(item.product.price * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 決済へ進むボタン */}
            <Link
              href={`/${locale}/cart`}
              className="block bg-forest hover:bg-forest-light text-ivory text-center text-sm tracking-[0.15em] py-3.5 transition-colors rounded-b-2xl border border-white/10 border-t-0"
            >
              {isJa ? '決済へ進む →' : isFr ? 'Passer au paiement →' : 'Proceed to Checkout →'}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}
