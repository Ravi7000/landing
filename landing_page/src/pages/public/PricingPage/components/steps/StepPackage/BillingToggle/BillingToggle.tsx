import clsx from 'clsx'
import { useTranslation } from 'react-i18next'

import styles from './BillingToggle.module.scss'
import type { BillingToggleProps } from './BillingToggle.types'

export const BillingToggle = ({ value, onChange }: BillingToggleProps): JSX.Element => {
  const { t } = useTranslation()

  return (
    <div className={styles.wrapper}>
      <button
        className={clsx(styles.btn, styles.btnFirst, { [styles.btnActive]: value === 'oneTime' })}
        type="button"
        onClick={() => onChange('oneTime')}
      >
        {t('pricing.wizard.stepPackage.oneTime')}
      </button>
      <button
        className={clsx(styles.btn, styles.btnLast, { [styles.btnActive]: value === 'recurring' })}
        type="button"
        onClick={() => onChange('recurring')}
      >
        {t('pricing.wizard.stepPackage.recurring')}
      </button>
    </div>
  )
}
