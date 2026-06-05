import { Button } from '@/components/ui/button'

import { ASSET_BASE } from '../../constants'
import { HERO_HEADLINE, HERO_PRIMARY_CTA, HERO_SECONDARY_CTA, HERO_SUBHEAD } from '../constants'

import styles from './HomePageHeroContent.module.scss'

export const HomePageHeroContent = (): JSX.Element => {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.headline}>{HERO_HEADLINE}</h1>

      <p className={styles.subhead}>{HERO_SUBHEAD}</p>

      <div className={styles.buttons}>
        <Button rightIcon={<img alt="" src={`${ASSET_BASE}/icon-arrow-cta.svg`} />} theme={{ wrapper: styles.primaryCta }} variant="unstyled">
          {HERO_PRIMARY_CTA}
        </Button>

        <Button theme={{ wrapper: styles.secondaryCta }} variant="unstyled">
          {HERO_SECONDARY_CTA}
        </Button>
      </div>
    </div>
  )
}
