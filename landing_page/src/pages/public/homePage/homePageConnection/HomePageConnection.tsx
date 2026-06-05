import { Button } from '@/components/ui/button'

import { ASSET_BASE } from '../constants'
import { HomePageSection } from '../homePageSection'

import { CONNECTION_FEATURES, CONNECTION_TITLE } from './constants'
import styles from './HomePageConnection.module.scss'

export const HomePageConnection = (): JSX.Element => (
  <HomePageSection theme={{ wrapper: styles.sectionBg }} title={CONNECTION_TITLE}>
    <div className={styles.content}>
      <article className={styles.leftBox}>
        <div className={styles.imageFrame}>
          <img alt="" className={styles.weddingImage} src={`${ASSET_BASE}/wedding.png`} />
        </div>

        <Button aria-label="Play video" theme={{ wrapper: styles.playButton }} variant="unstyled">
          <img alt="" className={styles.playIcon} src={`${ASSET_BASE}/arrow_right.svg`} />
        </Button>
      </article>

      <div className={styles.rightBox}>
        {CONNECTION_FEATURES.map((feature) => (
          <article className={styles.rightItem} key={feature.label}>
            <div className={styles.rightImageWrapper}>
              <img alt="" className={styles.rightImage} src={`${ASSET_BASE}/${feature.src}`} />
            </div>

            <p className={styles.rightLabel}>{feature.label}</p>
          </article>
        ))}
      </div>
    </div>
  </HomePageSection>
)
