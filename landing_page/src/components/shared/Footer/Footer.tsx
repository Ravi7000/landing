import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'react-toastify'

import { useSubmissionThrottle } from '@/hooks/useSubmissionThrottle'
import { useSubscribeNewsletterMutation } from '@/store'

import styles from './Footer.module.scss'

export const Footer = (): JSX.Element => {
  const { t } = useTranslation()
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [emailError, setEmailError] = useState<string | null>(null)
  const { isBlocked, tryRecordAttempt } = useSubmissionThrottle('newsletter')
  const [subscribeNewsletter, { isLoading: isSubscribing }] = useSubscribeNewsletterMutation()

  const handleSubscribe = async (): Promise<void> => {
    setEmailError(null)

    if (!email || !email.includes('@')) {
      setEmailError(t('validation.invalidEmail'))

      return
    }

    if (!tryRecordAttempt()) {
      toast.error(t('contact.rateLimited'))

      return
    }

    try {
      await subscribeNewsletter({ email }).unwrap()

      setIsSubscribed(true)
      setEmail('')
    } catch (error) {
      console.error('Newsletter subscription error:', error)
      toast.error(t('contact.footer.newsletterError'))
    }
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerTop}>
          <div className={styles.footerBrand}>
            <img alt={t('common.LOGO_TEXT')} className={styles.footerLogo} src="/assets/logo_mfh.svg" />

            <div className={styles.footerSocials}>
              <a aria-label="Instagram" className={styles.footerSocialLink} href="https://instagram.com" rel="noopener noreferrer" target="_blank">
                <img alt="Instagram" src="/assets/social/instagram.svg" />
              </a>

              <a aria-label="X (Twitter)" className={styles.footerSocialLink} href="https://x.com" rel="noopener noreferrer" target="_blank">
                <img alt="X" src="/assets/social/x_twitter.svg" />
              </a>

              <a aria-label="Facebook" className={styles.footerSocialLink} href="https://facebook.com" rel="noopener noreferrer" target="_blank">
                <img alt="Facebook" src="/assets/social/facebook.svg" />
              </a>
            </div>
          </div>

          <nav className={styles.footerNav}>
            <a className={styles.footerNavLink} href="/">
              {t('contact.footer.home')}
            </a>

            <a className={styles.footerNavLink} href="/how-it-works">
              {t('contact.footer.howItWorks')}
            </a>

            <a className={styles.footerNavLink} href="/about">
              {t('contact.footer.aboutUs')}
            </a>

            <a className={styles.footerNavLink} href="/pricing">
              {t('contact.footer.pricing')}
            </a>
          </nav>

          <div className={styles.footerNewsletter}>
            <p className={styles.newsletterTitle}>{t('contact.footer.newsletterTitle')}</p>

            <div className={styles.newsletterForm}>
              <input
                aria-invalid={emailError ? true : undefined}
                className={styles.newsletterInput}
                disabled={isSubscribing}
                placeholder={t('contact.footer.newsletterPlaceholder')}
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setEmailError(null)
                }}
              />

              <button className={styles.newsletterButton} disabled={isSubscribing} type="button" onClick={() => void handleSubscribe()}>
                {isSubscribing ? t('contact.footer.newsletterSubmitting') : t('contact.footer.newsletterButton')}
              </button>
            </div>

            {emailError && <p className={styles.newsletterError}>{emailError}</p>}

            {isBlocked && !isSubscribed && <p className={styles.newsletterError}>{t('contact.rateLimited')}</p>}

            {isSubscribed && (
              <p className={styles.newsletterSuccess}>
                <span className={styles.successCheck}>✓</span>

                {t('contact.footer.newsletterSuccess')}
              </p>
            )}
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p className={styles.copyright}>{t('contact.footer.copyright')}</p>
        </div>
      </div>
    </footer>
  )
}
