'use client'
import Image from 'next/image'
import { useParams } from 'next/navigation'

export default function SeasonalPickSection() {
  const params = useParams()
  const locale = params.locale as string
  const isJa = locale === 'ja'
  const isFr = locale === 'fr'

  return (
    <section className="py-10 md:py-14 px-6 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center">
        <div>
          <p className="font-serif-en text-gold tracking-[0.3em] text-xs mb-2">OUR PHILOSOPHY</p>
          <h2 className="font-serif-ja text-3xl md:text-4xl font-bold text-ink leading-tight mb-4 whitespace-pre-line">
            {isJa
              ? 'お茶は、\n香りで味わう。'
              : isFr
              ? 'Le thé se savoure\npar son parfum.'
              : 'Tea is savored\nby its aroma.'}
          </h2>
          <div className="w-10 h-px bg-gold mb-5" />
          <p className="text-ink/70 leading-relaxed text-sm whitespace-pre-line">
            {isJa
              ? '陽の光を浴び、風にそよぐ茶葉が育む、澄んだ香り。\n喜多の園は、お茶本来の香りと余韻を大切に、ていねいな一杯をお届けします。'
              : isFr
              ? 'Un arôme pur, nourri par la lumière du soleil et les brises douces qui caressent les feuilles.\nChez Kitano-en, nous chérissons le parfum naturel et la longueur en bouche du thé, pour vous offrir une tasse préparée avec soin.'
              : 'A pure aroma, nurtured by sunlight and gentle breezes that caress the tea leaves.\nAt Kitano-en, we cherish the natural aroma and lingering finish of tea, delivering every cup with care.'}
          </p>
        </div>

        <div className="relative">
          <div className="absolute w-[580px] h-[580px] rounded-full border-2 border-gold -top-[240px] -right-[240px] z-0" />
          <div className="relative w-full aspect-[16/9] z-10">
            <Image
              src="/material/herbal-teacups-surrounded-around-teapots-isolated-white-backdrop.jpg"
              alt={isJa ? '茶器と急須' : 'Teacups and teapots'}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
