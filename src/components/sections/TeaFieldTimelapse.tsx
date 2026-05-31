'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useParams } from 'next/navigation'

export default function TeaFieldTimelapse() {
  const params = useParams()
  const locale = params.locale as string
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const isJa = locale === 'ja'

  return (
    <section ref={ref} className="py-20 bg-ink overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="text-center mb-10 px-6"
      >
        <p className="font-serif-en text-gold tracking-[0.3em] text-xs mb-3">TEA GARDEN</p>
        <h2 className="font-serif-ja text-2xl font-bold text-ivory">
          {isJa ? '朝から夕暮れまで、茶畑の一日' : 'A Day in the Tea Garden'}
        </h2>
        <div className="w-12 h-px bg-gold mx-auto mt-5" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-4xl mx-auto px-6"
      >
        <div className="relative w-full rounded-sm overflow-hidden shadow-2xl shadow-black/60"
          style={{ aspectRatio: '640/480' }}>
          <iframe
            src="/tea_field_timelapse.html"
            className="absolute inset-0 w-full h-full border-0"
            title={isJa ? '茶畑 時間変化アニメーション' : 'Tea Garden Timelapse'}
          />
        </div>
        <p className="text-center text-ivory/40 text-xs tracking-widest mt-5 font-serif-en">
          {isJa ? '朝・昼・夕方、光が変わるたびに茶畑の表情が変わります' : 'Morning, noon, evening — the garden shifts with the light.'}
        </p>
      </motion.div>
    </section>
  )
}
