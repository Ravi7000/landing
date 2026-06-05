import { cn } from '@/utils/cn'

import { ASSET_BASE } from '../constants'
import sharedStyles from '../HomePage.module.scss'

import { CONNECTION_ROWS, CONNECTION_TITLE } from './constants'
import styles from './HomePageConnectionLegacy.module.scss'

export const HomePageConnectionLegacy = (): JSX.Element => (
  <section className={styles.wrapper}>
    <h2 className={cn(sharedStyles.h2Center, sharedStyles.headingGradient)}>{CONNECTION_TITLE}</h2>

    <div className={styles.container}>
      <div className={cn(styles.cloud, styles.cloudLeft)} />

      <div className={cn(styles.cloud, styles.cloudRight)} />

      <article className={styles.main}>
        <img alt="" className={styles.mainImage} src={`${ASSET_BASE}/process-couple.png`} />

        <button aria-label="Play video" className={styles.playButton} type="button">
          <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 5V19L19 12L8 5Z" fill="white" />
          </svg>
        </button>
      </article>

      <div className={styles.rows}>
        {CONNECTION_ROWS.map((row) => (
          <article className={styles.row} key={row.title}>
            <img alt="" className={styles.rowImage} src={row.image} />

            <h3 className={styles.rowTitle}>{row.title}</h3>
          </article>
        ))}
      </div>
    </div>
  </section>
)
