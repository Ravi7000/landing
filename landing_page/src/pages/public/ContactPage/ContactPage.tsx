import { useTranslation } from 'react-i18next'

import { PublicLayout } from '@/components/shared'

import { ContactForm } from './components/ContactForm'
import { ContactInfoCard } from './components/ContactInfoCard'
import styles from './ContactPage.module.scss'

export const ContactPage = (): JSX.Element => {
  const { t } = useTranslation()

  return (
    <PublicLayout
      heroBackgroundPosition="center 40%"
      heroImage="/assets/contact-us-hero.png"
      heroMobileImage="/assets/family-album-hero.png"
      heroTitle={t('contact.heroTitle')}
      introDescription={t('contact.description')}
      introTitle={t('contact.title')}
    >
      <section className={styles.contentSection}>
        <div className={styles.cardContainer}>
          <div className={styles.infoColumn}>
            <ContactInfoCard />
          </div>

          <div className={styles.formColumn}>
            <ContactForm />
          </div>
        </div>
      </section>
    </PublicLayout>
  )
}
