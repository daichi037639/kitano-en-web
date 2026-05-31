'use client'
import Image from 'next/image'
import { useParams } from 'next/navigation'

const scenes = [
  {
    image: '/material/top-view-matcha-tea-with-bamboo-whisk-copy-space.jpg',
    textJa: '大切な人への贈り物',
    textEn: 'A Gift for Someone Dear',
    textFr: 'Un cadeau précieux',
  },
  {
    image: '/material/oolong-green-tea-teapot-bowl.jpg',
    textJa: '心ほどける、ひととき',
    textEn: 'A Moment of Ease',
    textFr: 'Un instant de sérénité',
  },
  {
    image: '/material/japanese-food-cooking.jpg',
    textJa: '日々の小さな贅沢',
    textEn: 'A Daily Indulgence',
    textFr: 'Un plaisir quotidien',
  },
  {
    image: '/material/porcelain-gaiwan-three-cups-chinese-tea-golden-frog-tea-desk.jpg',
    textJa: '来客のおもてなし',
    textEn: 'Welcoming Guests',
    textFr: 'Accueillir ses invités',
  },
  {
    image: '/material/high-angle-man-with-matcha-tea.jpg',
    textJa: '和を楽しむ、茶道体験',
    textEn: 'The Way of Tea',
    textFr: "L'art du thé japonais",
  },
]

export default function GiftStorySection() {
  const params = useParams()
  const locale = params.locale as string
  const isJa = locale === 'ja'
  const isFr = locale === 'fr'

  return (
    <section className="py-10 md:py-14 px-6 bg-ivory-light border-t border-gold/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <p className="font-serif-en text-gold tracking-[0.3em] text-xs mb-3">HOW TO ENJOY</p>
          <h2 className="font-serif-ja text-3xl font-bold text-ink">
            {isJa ? 'お茶のある場面' : isFr ? 'Les moments du thé' : 'Every Occasion for Tea'}
          </h2>
          <div className="w-12 h-px bg-gold mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-1.5">
          {scenes.map((scene, i) => (
            <div
              key={i}
              className="group relative overflow-hidden aspect-[2/3] cursor-pointer"
            >
              <Image
                src={scene.image}
                alt={isJa ? scene.textJa : isFr ? scene.textFr : scene.textEn}
                fill
                sizes="(max-width: 768px) 50vw, 20vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent group-hover:from-black/70 transition-colors duration-500" />
              <p
                className="absolute bottom-4 right-3 text-ivory font-mincho text-sm tracking-[0.2em] leading-loose"
                style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
              >
                {isJa ? scene.textJa : isFr ? scene.textFr : scene.textEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
