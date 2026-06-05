import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

import { LoginForm } from '@/components/auth'
import type { LoginFormValues } from '@/components/auth/types'
import { AuthImageSection } from '@/components/shared/authImageSection'
import { useAppNavigation, useAuth } from '@/hooks'
import { useLoginMutation } from '@/store'

import styles from './LoginPage.module.scss'

export const LoginPage = (): JSX.Element => {
  const { t } = useTranslation()
  const {
    routes: { mainPage },
    goHome,
    goPackages,
  } = useAppNavigation()

  const { isAuthenticated, user } = useAuth()
  const [login, { isLoading, reset: resetMutation }] = useLoginMutation()

  useEffect(() => {
    if (isAuthenticated) {
      if (user?.role === 'ADMIN') {
        goPackages()
      } else {
        goHome()
      }
    }
  }, [isAuthenticated, user, goHome, goPackages])

  useEffect(() => {
    return () => {
      resetMutation()
    }
  }, [resetMutation])

  const onLogin = async (data: LoginFormValues): Promise<void> => {
    await login({ identifier: data.identifier, password: data.password, rememberMe: data.rememberMe }).unwrap()
  }

  return (
    <div className={styles.wrapper}>
      {/* Desktop */}
      <main className={styles.desktopMain}>
        <div className={styles.desktopImageSection}>
          <AuthImageSection imagePath="/assets/login_image.png" />
        </div>

        <div className={styles.desktopFormSection}>
          <div className={styles.desktopFormOuter}>
            <div className={styles.desktopFormCard}>
              <Link className={styles.desktopBackLink} to={mainPage}>
                <img alt={t('common.back')} className={styles.desktopBackIcon} src="/assets/forget-back-icon.svg" />
              </Link>

              <div className={styles.desktopFormContent}>
                <LoginForm isLoading={isLoading} variant="desktop" onLogin={onLogin} />
              </div>

              <div className={styles.desktopFooter}>
                <p className={styles.desktopFooterText}>{t('auth.login.footer')}</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile */}
      <main className={styles.mobileMain}>
        <div className={styles.mobileImageContainer}>
          <AuthImageSection imagePath="/assets/clouds_bottom.png" showInfo={false} />
        </div>

        <div className={styles.mobileBackSection}>
          <Link className={styles.mobileBackLink} to={mainPage}>
            <img alt={t('common.back')} className={styles.mobileBackIcon} src="/assets/back-to-home.svg" />

            <span className={styles.mobileBackText}>{t('auth.login.backToHome')}</span>
          </Link>
        </div>

        <div className={styles.mobileFormContainer}>
          <LoginForm isLoading={isLoading} variant="mobile" onLogin={onLogin} />

          <div className={styles.mobileFooter}>
            <p className={styles.mobileFooterText}>{t('auth.login.footer')}</p>
          </div>
        </div>
      </main>
    </div>
  )
}
