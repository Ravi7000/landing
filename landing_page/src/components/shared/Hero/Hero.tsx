import type { CSSProperties } from 'react'

import styles from './Hero.module.scss'
import type { HeroProps } from './Hero.types'

export const Hero = ({ title, backgroundImage, mobileBackgroundImage, backgroundPosition = 'center' }: HeroProps): JSX.Element => {
  const bgVars = {
    '--hero-bg-image': `url('${backgroundImage}')`,
    '--hero-bg-position': backgroundPosition,
    ...(mobileBackgroundImage ? { '--hero-bg-image-mobile': `url('${mobileBackgroundImage}')` } : {}),
  } as CSSProperties

  return (
    <section className={styles.hero}>
      <div className={styles.heroBg} style={bgVars} />

      <div className={styles.heroOverlay} />

      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>{title}</h1>
      </div>

      <div className={styles.heroGlow} />
    </section>
  )
}
