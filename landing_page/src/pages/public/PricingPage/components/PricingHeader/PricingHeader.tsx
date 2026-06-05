import { ShoppingCart } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

import styles from './PricingHeader.module.scss'

export const PricingHeader = ({ cartCount = 0, onViewOrder }: { cartCount?: number; onViewOrder?: () => void }): JSX.Element => {
  const { t } = useTranslation()

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.logoLink} to="/">
          <img alt="Message From Heaven" className={styles.logo} src="/assets/logo_mfh.svg" />
        </Link>

        <div className={styles.actions}>
          <button className={styles.viewOrderBtn} type="button" onClick={onViewOrder}>
            <ShoppingCart size={18} />
            <span>{t('pricing.wizard.viewOrder')}</span>
            <span className={styles.cartBadge}>{cartCount}</span>
          </button>

          <Link className={styles.contactBtn} to="/contact">
            {t('pricing.wizard.contactUs')}
          </Link>
        </div>
      </div>
    </header>
  )
}
