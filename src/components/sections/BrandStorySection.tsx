'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'

export default function BrandStorySection() {
  const params = useParams()
  const locale = params.locale as string
  const isJa = locale === 'ja'
  const isFr = locale === 'fr'

  return (
    <section className="py-10 md:py-16 px-6 bg-ivory-light">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center">
        <div>
          <p className="font-serif-en text-gold tracking-[0.2em] text-xs mb-4">OUR PURSUIT</p>
          <h2 className="font-serif-ja text-3xl md:text-4xl font-bold text-ink mb-6 leading-tight">
            {isJa
              ? <><span className="text-gold">山のお茶</span>へのこだわり</>
              : isFr
              ? <>L&apos;art du <span className="text-gold">thé de montagne</span></>
              : <>A Dedication to <span className="text-gold">Mountain Tea</span></>}
          </h2>
          <div className="w-12 h-px bg-gold mb-8" />
          <p className="text-ink/80 leading-relaxed mb-4 text-sm whitespace-pre-line">
            {isJa
              ? '喜多の園は、嘉永6年（1853年）、善光寺参道のほとりで生まれました。\n代々大切にしてきたのは、山の自然が育てるお茶です。\n霧に包まれ、寒暖差を受けて育つ茶葉には、澄んだ香りと奥行きある味わいが宿ります。'
              : isFr
              ? 'Fondée en 1853 au pied du temple Zenkoji, la maison Kitano-en a toujours chéri le thé façonné par la nature de la montagne.\nEnveloppées de brume et soumises aux écarts de température entre le jour et la nuit, les feuilles développent un arôme pur et une saveur profonde.'
              : "Founded in 1853 at the foot of Zenkoji Temple, Kitano-en has long cherished tea shaped by mountain nature.\nNurtured in morning mist and sharp temperature shifts between day and night, the leaves develop a clear aroma and deep, layered flavor."}
          </p>
          <p className="text-ink/80 leading-relaxed mb-8 text-sm whitespace-pre-line">
            {isJa
              ? 'その一杯で、人の心を温めたい。\n時代は変わっても、変わらぬのはその想いです。\n喜多の園は、これからも山のお茶にこだわり続けます。'
              : isFr
              ? 'Réchauffer les cœurs, une tasse à la fois.\nLes temps changent, mais cette conviction demeure.\nKitano-en continuera de défendre le thé de montagne.'
              : 'To warm hearts with every cup — this wish has never changed.\nKitano-en will continue its dedication to the teas of the mountain.'}
          </p>
          <Link
            href={`/${locale}/about/history`}
            className="inline-block border border-forest text-forest px-6 py-3 text-sm tracking-widest hover:bg-forest hover:text-ivory transition-colors shadow-sm"
          >
            {isJa ? '喜多の園の想いを読む' : isFr ? 'Lire notre engagement' : 'Read Our Story'}
          </Link>
        </div>

        <div className="relative h-96 md:h-[500px]">
          <Image
            src="/material/matcha-tea-black-bowl-dark.jpg"
            alt="茶器"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute -bottom-4 -left-4 w-24 h-24 border-2 border-gold" />
        </div>
      </div>
    </section>
  )
}
