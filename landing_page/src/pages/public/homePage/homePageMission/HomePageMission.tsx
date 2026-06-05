import { Infinity as InfinityIcon } from 'lucide-react'

import { cn } from '@/utils/cn'

import { ASSET_BASE } from '../constants'

import { MISSION_TILES } from './constants'
import styles from './HomePageMission.module.scss'

export const HomePageMission = (): JSX.Element => (
  <section className={styles.wrapper} id="mission">
    <img alt="" className={cn(styles.hexPattern, styles.hexPatternLeft)} src={`${ASSET_BASE}/hex_pattern.svg`} />

    <img alt="" className={cn(styles.hexPattern, styles.hexPatternRight)} src={`${ASSET_BASE}/hex_pattern.svg`} />

    <div className={styles.inner}>
      <h2 className={styles.quote}>
        This message is from someone
        <br />
        who loved you deeply. Their voice
        <br />
        <span className={styles.quoteFade}>
          may be silent, but their words
          <br />
          will stay forever.
        </span>
      </h2>

      <div className={styles.contentWrap}>
        <div className={styles.content}>
          <img alt="" className={styles.phone} src={`${ASSET_BASE}/iphone.png`} />

          {MISSION_TILES.map((tile) => (
            <div className={cn(styles.tileWrap, styles[tile.position])} key={tile.position}>
              <div className={styles.tileBg} />

              <div className={styles.tile}>
                {tile.position === 'missionTileTopLeft' ? (
                  <InfinityIcon className={styles.tileIcon} size={35} strokeWidth={2} />
                ) : (
                  <span className={styles.tileTitle}>{tile.title}</span>
                )}

                <span className={styles.tileSubtitle}>{tile.subtitle}</span>
              </div>
            </div>
          ))}

          <div className={styles.bottomFade} />
        </div>
      </div>
    </div>
  </section>
)
