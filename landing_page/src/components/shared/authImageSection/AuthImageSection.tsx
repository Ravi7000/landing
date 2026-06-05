import { Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

import { useAppNavigation } from '@/hooks'
import type { AuthImageSectionProps } from '@/types/shared'

import styles from './AuthImageSection.module.scss'

const AuthImageSection = ({ imagePath = '/assets/login_image.png', showInfo = true }: AuthImageSectionProps): JSX.Element => {
  const { t } = useTranslation()
  const {
    routes: { mainPage },
  } = useAppNavigation()

  return (
    <div className={styles.wrapper}>
      <div className={styles.logoContainer}>
        <Link className={styles.logoLink} to={mainPage}>
          <img alt={t('common.LOGO_TEXT')} className={styles.logoImage} src="/assets/logo_mfh.svg" />
        </Link>
      </div>

      {showInfo ? (
        <div className={styles.content}>
          <div className={styles.memoryBox}>
            <img alt={t('common.loginIllustration')} className={styles.memoriesImage} src="/assets/memories.png" />

            <div className={styles.titleBlock}>
              <h1 className={styles.gradientTitle}>{t('common.secureAccountSystem')}</h1>

              <p className={styles.subtitle}>{t('common.accountsCreatedDescription')}</p>
            </div>

            <ul className={styles.featureList}>
              <li className={styles.featureItem}>
                <span aria-hidden="true" className={styles.checkCircle}>
                  <Check className={styles.checkIcon} strokeWidth={3} />
                </span>

                <span className={styles.featureText}>{t('common.enterpriseSecurity')}</span>
              </li>

              <li className={styles.featureItem}>
                <span aria-hidden="true" className={styles.checkCircle}>
                  <Check className={styles.checkIcon} strokeWidth={3} />
                </span>

                <span className={styles.featureText}>{t('common.premiumSupport')}</span>
              </li>

              <li className={styles.featureItem}>
                <span aria-hidden="true" className={styles.checkCircle}>
                  <Check className={styles.checkIcon} strokeWidth={3} />
                </span>

                <span className={styles.featureText}>{t('common.instantActivation')}</span>
              </li>
            </ul>
          </div>

          <div aria-hidden="true" className={styles.cloudsBottom} />
        </div>
      ) : (
        <div className={styles.imageContainer}>
          <img alt={t('common.loginIllustration')} className={styles.coverImage} src={imagePath} />
        </div>
      )}
    </div>
  )
}

export default AuthImageSection
