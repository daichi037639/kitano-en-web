'use client'
import { useEffect, useRef } from 'react'

export default function HeroVideo() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const video = document.createElement('video')
    // muted を最初にセット — ブラウザが autoplay を評価する前に無音状態を確立する
    video.muted = true
    video.loop = true
    video.playsInline = true
    video.setAttribute('playsinline', '')
    video.poster = ''
    Object.assign(video.style, {
      position: 'absolute',
      top: '50%',
      left: '50%',
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transform: 'translate(-50%, -50%)',
    })

    const source = document.createElement('source')
    source.src = '/material/hero-image.mp4'
    source.type = 'video/mp4'
    video.appendChild(source)

    // すべてのプロパティをセットしてから DOM に追加して再生
    container.appendChild(video)
    video.play().catch(() => {})

    return () => {
      video.pause()
      container.removeChild(video)
    }
  }, [])

  return <div ref={containerRef} style={{ position: 'absolute', inset: 0 }} />
}
