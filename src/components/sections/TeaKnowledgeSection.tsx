'use client'
import Link from 'next/link'
import { useParams } from 'next/navigation'

const cards = [
  {
    icon: '🍵',
    titleJa: '正しい温度で',
    titleEn: 'Perfect Temperature',
    titleFr: 'La bonne température',
    descJa: 'お茶の種類によって適温が異なります。煎茶は70〜80°C、抹茶は80°C程度が最適です。',
    descEn: 'Different teas need different temperatures. Sencha at 70–80°C, Matcha at around 80°C.',
    descFr: 'Chaque thé demande sa propre chaleur. Sencha à 70–80°C, Matcha autour de 80°C.',
  },
  {
    icon: '🫖',
    titleJa: '丁寧に、ゆっくりと',
    titleEn: 'Slow and Steady',
    titleFr: 'Lentement, avec soin',
    descJa: '急がず、ゆっくりと茶葉を開かせることで、本来の甘みと香りが引き出されます。',
    descEn: 'Allow the leaves to slowly unfurl. This is where the sweetness and aroma bloom.',
    descFr: 'Laissez les feuilles s\'ouvrir doucement. C\'est là que naissent douceur et arôme.',
  },
  {
    icon: '🎁',
    titleJa: '贈り物にも',
    titleEn: 'Made to Gift',
    titleFr: 'Idéal en cadeau',
    descJa: '上品な包装でギフトにも対応。大切な方への和の心遣いをお手伝いします。',
    descEn: 'Elegantly wrapped for gifting. Let the spirit of wa reach those you cherish.',
    descFr: 'Emballé avec élégance pour offrir. Laissez l\'esprit du wa toucher ceux que vous aimez.',
  },
]

export default function TeaKnowledgeSection() {
  const params = useParams()
  const locale = params.locale as string
  const isJa = locale === 'ja'
  const isFr = locale === 'fr'

  return (
    <section className="py-10 md:py-14 px-6 bg-ivory border-t border-gold/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <p className="font-serif-en text-gold tracking-[0.3em] text-xs mb-3">HOW TO ENJOY</p>
          <h2 className="font-serif-ja text-3xl font-bold text-ink">
            {isJa ? 'お茶の楽しみ方' : isFr ? 'L\'art de déguster le thé' : 'How to Enjoy Tea'}
          </h2>
          <div className="w-12 h-px bg-gold mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {cards.map((card, i) => (
            <div
              key={i}
              className="text-center p-8 border border-gold/20 bg-ivory-light"
            >
              <span className="text-4xl mb-4 block">{card.icon}</span>
              <h3 className="font-serif-ja text-xl font-bold text-ink mb-3">
                {isJa ? card.titleJa : isFr ? card.titleFr : card.titleEn}
              </h3>
              <p className="text-ink/70 leading-relaxed text-sm">
                {isJa ? card.descJa : isFr ? card.descFr : card.descEn}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href={`/${locale}/tea`}
            className="inline-block border border-forest text-forest px-8 py-3 text-sm tracking-widest hover:bg-forest hover:text-ivory transition-colors shadow-sm"
          >
            {isJa ? 'お茶のことをもっと知る' : isFr ? 'En savoir plus sur le thé' : 'Learn More About Tea'}
          </Link>
        </div>
      </div>
    </section>
  )
}
