import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/sections/HeroSection'
import BrandStorySection from '@/components/sections/BrandStorySection'
import FeaturedProductsSection from '@/components/sections/FeaturedProductsSection'
import GiftStorySection from '@/components/sections/GiftStorySection'
import TeaKnowledgeSection from '@/components/sections/TeaKnowledgeSection'

import SeasonalPickSection from '@/components/sections/SeasonalPickSection'
import { setRequestLocale } from 'next-intl/server'

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <SeasonalPickSection />
        <BrandStorySection />
        <FeaturedProductsSection />
        <GiftStorySection />
        <TeaKnowledgeSection />
      </main>
      <Footer locale={locale} />
    </>
  )
}
