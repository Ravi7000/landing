import clsx from 'clsx'
import { useTranslation } from 'react-i18next'

import { SelectionCard } from '../../../shared/SelectionCard'

import styles from './PackageCard.module.scss'
import type { PackageCardProps } from './PackageCard.types'

export const PackageCard = ({ pkg, meta, isSelected, onSelect }: PackageCardProps): JSX.Element => {
  const { t } = useTranslation()

  const pricing = pkg.pricing?.[0]
  const price = pricing ? Number(pricing.price) : 0
  const currency = pricing?.currency ?? 'PLN'
  const featureEntries = pkg.featureGroups ? Object.entries(pkg.featureGroups) : []

  const priceLabel = price === 0 ? t('pricing.wizard.stepPackage.free') : `${price} ${currency}`

  return (
    <SelectionCard className={styles.packageCard} isSelected={isSelected} onSelect={onSelect}>
      <div className={styles.cardBody}>
        <div className={styles.cardTop}>
          <span className={styles.packageTag}>{meta.packageLabel}</span>

          <div className={styles.priceRow}>
            <span className={styles.price}>{priceLabel}</span>
            {meta.originalPriceLabel !== null && <span className={styles.originalPrice}>{meta.originalPriceLabel}</span>}
          </div>

          {meta.discountBadge !== null && <span className={styles.discountBadge}>{meta.discountBadge}</span>}

          {pkg.description.trim() !== '' && <p className={styles.offerDescription}>{pkg.description}</p>}

          {featureEntries.length > 0 && (
            <>
              <h4 className={styles.featureTitle}>{t('pricing.wizard.stepPackage.featuresTitle')}</h4>
              <ul className={styles.featureList}>
                {featureEntries.map(([key, group]) => (
                  <li className={styles.featureItem} key={key}>
                    <img aria-hidden alt="" className={styles.featureIconIncluded} src="/assets/pricing/list%20check.svg" />
                    {group.name}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <button
          className={clsx(styles.getStartedBtn, { [styles.getStartedBtnSelected]: isSelected })}
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            onSelect()
          }}
        >
          {isSelected ? t('pricing.wizard.stepPackage.btnSelected', { defaultValue: 'Selected' }) : t('pricing.wizard.stepPackage.getStarted')}
        </button>
      </div>
    </SelectionCard>
  )
}
