import { cn } from '@/utils/cn'

import { ASSET_BASE } from '../constants'

import { HERO_CLIP_PATH_D, HERO_CLIP_PATH_ID } from './constants'
import styles from './HomePageHero.module.scss'
import { HomePageHeroCarousel } from './homePageHeroCarousel'
import { HomePageHeroContent } from './homePageHeroContent'
import { HomePageHeroScrollDown } from './homePageHeroScrollDown'

export const HomePageHero = (): JSX.Element => {
  return (
    <section className={styles.wrapper}>
      <svg aria-hidden="true" className={styles.clipDef} height="0" width="0">
        <defs>
          <clipPath clipPathUnits="objectBoundingBox" id={HERO_CLIP_PATH_ID}>
            <path d={HERO_CLIP_PATH_D} />
          </clipPath>
        </defs>
      </svg>

      <div className={styles.bgImage} style={{ backgroundImage: `url(${ASSET_BASE}/hero-main-portrait.png)` }} />

      <div className={styles.bgTopOverlay} />

      <div className={styles.bgBottomOverlay} />

      <div className={cn(styles.blueGlow, styles.blueGlowLeft)} />

      <div className={cn(styles.blueGlow, styles.blueGlowRight)} />

      <div className={styles.centerPortrait}>
        <img alt="" className={styles.centerPortraitImage} src={`${ASSET_BASE}/hero-portrait.png`} />
      </div>

      <HomePageHeroCarousel />

      <HomePageHeroContent />

      <HomePageHeroScrollDown />
    </section>
  )
}
