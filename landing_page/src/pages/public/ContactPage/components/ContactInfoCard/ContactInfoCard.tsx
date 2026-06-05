import { Phone, Mail, MapPin } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { SOCIAL_LINKS } from '@/config/social'

import styles from './ContactInfoCard.module.scss'

export const ContactInfoCard = (): JSX.Element => {
  const { t } = useTranslation()

  return (
    <div className={styles.card}>
      <div className={styles.content}>
        <div className={styles.header}>
          <h3 className={styles.title}>{t('contact.info.title')}</h3>

          <p className={styles.subtitle}>{t('contact.info.subtitle')}</p>
        </div>

        <ul className={styles.details}>
          <li className={styles.detailItem}>
            <span className={styles.icon}>
              <Phone size={18} />
            </span>

            <span>{t('contact.info.phone')}</span>
          </li>

          <li className={styles.detailItem}>
            <span className={styles.icon}>
              <Mail size={18} />
            </span>

            <span>{t('contact.info.email')}</span>
          </li>

          <li className={styles.detailItem}>
            <span className={styles.icon}>
              <MapPin size={18} />
            </span>

            <span>
              {t('contact.info.companyName')}

              <br />

              {t('contact.info.address')}
            </span>
          </li>
        </ul>

        <div className={styles.socials}>
          <a aria-label="Facebook" className={styles.socialLink} href={SOCIAL_LINKS.facebook} rel="noopener noreferrer" target="_blank">
            <img alt="Facebook" src="/assets/social/facebook.svg" />
          </a>

          <a aria-label="X (Twitter)" className={styles.socialLink} href={SOCIAL_LINKS.twitter} rel="noopener noreferrer" target="_blank">
            <img alt="X" src="/assets/social/x_twitter.svg" />
          </a>

          <a aria-label="Instagram" className={styles.socialLink} href={SOCIAL_LINKS.instagram} rel="noopener noreferrer" target="_blank">
            <img alt="Instagram" src="/assets/social/instagram.svg" />
          </a>
        </div>
      </div>

      <div aria-hidden className={styles.decorativeCircleBottom} />

      <div aria-hidden className={styles.decorativeCircleTop} />
    </div>
  )
}
