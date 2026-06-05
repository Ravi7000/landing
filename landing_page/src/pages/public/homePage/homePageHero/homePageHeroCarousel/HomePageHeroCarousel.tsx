import { useState } from 'react'
import type { Swiper as SwiperClass } from 'swiper'
import { EffectCoverflow } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

import { cn } from '@/utils/cn'

import { ASSET_BASE } from '../../constants'

import { CAROUSEL_CARDS } from './constants'
import styles from './HomePageHeroCarousel.module.scss'

import 'swiper/css'
import 'swiper/css/effect-coverflow'

const SLIDES = [...CAROUSEL_CARDS, ...CAROUSEL_CARDS]

export const HomePageHeroCarousel = (): JSX.Element => {
  const [isDragging, setIsDragging] = useState(false)

  const handleProgress = (swiper: SwiperClass): void => {
    const MAX_PROGRESS = 3
    const SKEW_PEAK = 5
    const REF_WIDTH = 1440
    const scale = swiper.width / REF_WIDTH
    swiper.slides.forEach((slideEl) => {
      const slide = slideEl as HTMLElement & { progress: number }
      const capped = Math.min(Math.abs(slide.progress), MAX_PROGRESS)
      const centralLift = Math.max(0, 1 - Math.abs(slide.progress)) * 10 * scale
      const extraOuterDrop = Math.max(0, Math.min(1, Math.abs(slide.progress) - 1)) * 20 * scale
      const extraOutermostDrop = Math.max(0, Math.min(1, Math.abs(slide.progress) - 2)) * 45 * scale
      const extraHiddenDrop = Math.max(0, Math.abs(slide.progress) - MAX_PROGRESS) * 60 * scale
      const sphereLowerBoost = Math.max(0, Math.min(1, Math.abs(slide.progress) - 1)) * 10 * scale
      const baseArc = Math.pow(capped, 2) * 2 * scale
      const arcY = baseArc - centralLift + extraOuterDrop + extraOutermostDrop + extraHiddenDrop + sphereLowerBoost
      slide.style.setProperty('--arc-y', `${arcY}px`)

      const cappedSigned = Math.max(-MAX_PROGRESS, Math.min(slide.progress, MAX_PROGRESS))
      const skewY = -cappedSigned * SKEW_PEAK
      slide.style.setProperty('--skew-y', `${skewY}deg`)
    })
  }

  return (
    <div className={cn(styles.wrapper, { [styles.dragging]: isDragging })}>
      <Swiper
        centeredSlides
        grabCursor
        loop
        coverflowEffect={{
          rotate: -10,
          stretch: -15,
          depth: 180,
          modifier: 1,
          slideShadows: false,
        }}
        effect="coverflow"
        modules={[EffectCoverflow]}
        slidesPerView={7}
        onProgress={handleProgress}
        onSetTranslate={handleProgress}
        onTouchEnd={() => setIsDragging(false)}
        onTouchStart={() => setIsDragging(true)}
      >
        {SLIDES.map((card, i) => (
          <SwiperSlide key={`${card.title}-${i}`}>
            <div className={styles.slide}>
              <span className={styles.title}>{card.title}</span>

              <div className={styles.imageFrame}>
                <img alt={card.title} className={styles.image} src={`${ASSET_BASE}/${card.src}`} />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}
