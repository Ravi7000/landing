import { Footer, Header } from '@/components/shared'

import { Hero } from '../Hero'

import styles from './PublicLayout.module.scss'
import type { PublicLayoutProps } from './PublicLayout.types'

export const PublicLayout = ({
  heroTitle,
  heroImage,
  heroMobileImage,
  heroBackgroundPosition,
  introTitle,
  introDescription,
  children,
}: PublicLayoutProps): JSX.Element => {
  return (
    <div className={styles.wrapper}>
      <Header />

      <Hero backgroundImage={heroImage} backgroundPosition={heroBackgroundPosition} mobileBackgroundImage={heroMobileImage} title={heroTitle} />

      <div className={styles.separator} />

      <div className={styles.contentWithFooter}>
        <div className={styles.mainContent}>
          <section className={styles.introSection}>
            <h2 className={styles.introTitle}>{introTitle}</h2>

            <p className={styles.introDescription}>{introDescription}</p>
          </section>

          {children}
        </div>

        <Footer />
      </div>
    </div>
  )
}
