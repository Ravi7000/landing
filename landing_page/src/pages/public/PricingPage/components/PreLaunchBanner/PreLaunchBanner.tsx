import clsx from 'clsx'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import styles from './PreLaunchBanner.module.scss'

const SCROLL_TOP_THRESHOLD = 16

export const PreLaunchBanner = (): JSX.Element => {
  const { t } = useTranslation()
  const [isAtTop, setIsAtTop] = useState(() => window.scrollY <= SCROLL_TOP_THRESHOLD)

  useEffect(() => {
    const onScroll = (): void => {
      setIsAtTop(window.scrollY <= SCROLL_TOP_THRESHOLD)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={clsx(styles.bannerWrapper, isAtTop && styles.bannerWrapperAtTop)}>
      <div className={styles.banner}>
        <span className={styles.label}>{t('pricing.wizard.preLaunchNotice')}</span>
        <span className={styles.text} dangerouslySetInnerHTML={{ __html: t('pricing.wizard.preLaunchText') }} />
      </div>
    </div>
  )
}
