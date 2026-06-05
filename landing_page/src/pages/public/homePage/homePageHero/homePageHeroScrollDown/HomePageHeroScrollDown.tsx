import { ASSET_BASE } from '../../constants'

import styles from './HomePageHeroScrollDown.module.scss'

export const HomePageHeroScrollDown = (): JSX.Element => {
  const handleScrollToNext = (): void => {
    document.getElementById('mission')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className={styles.wrapper}>
      <span className={styles.label}>Scroll Down</span>

      <button aria-label="Scroll to next section" className={styles.button} type="button" onClick={handleScrollToNext}>
        <img alt="" className={styles.icon} src={`${ASSET_BASE}/double_arrows.svg`} />
      </button>
    </div>
  )
}
