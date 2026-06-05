import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

import { Accordion, PublicLayout } from '@/components/shared'
import { useAppNavigation } from '@/hooks'

import styles from './FAQPage.module.scss'
import type { FAQItem } from './FAQPage.types'

export const FAQPage = (): JSX.Element => {
  const { t } = useTranslation()
  const {
    routes: { contact },
  } = useAppNavigation()

  const faqItems = (t('faq.items', { returnObjects: true }) || []) as FAQItem[]

  return (
    <PublicLayout
      heroImage="/assets/family-album-hero.png"
      heroTitle={t('faq.heroTitle')}
      introDescription={t('faq.description')}
      introTitle={t('faq.title')}
    >
      <div className={styles.faqContainer}>
        <div className={styles.accordionSection}>
          <Accordion items={faqItems} />
        </div>

        <div className={styles.contactSection}>
          <h2 className={styles.contactTitle}>{t('faq.stillHaveQuestions')}</h2>

          <Link className={styles.contactButton} to={contact}>
            {t('faq.contactMe')}
            <span className={styles.arrowCircle}>
              <ArrowRight size={14} strokeWidth={3} />
            </span>
          </Link>
        </div>
      </div>
    </PublicLayout>
  )
}
