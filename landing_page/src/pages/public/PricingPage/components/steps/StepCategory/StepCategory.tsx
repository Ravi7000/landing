import clsx from 'clsx'
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import { StatusDisplay } from '@/components/shared/StatusDisplay'
import { useDataStatus } from '@/hooks/useDataStatus'

import { getSubcategoryIconUrl } from '../../../utils/catalogProductMap'
import { SelectionCard, selectionCardStyles } from '../../shared/SelectionCard'
import { WizardStepLayout } from '../../shared/WizardStepLayout'

import styles from './StepCategory.module.scss'
import type { ProductKey, StepCategoryProps } from './StepCategory.types'

const PRODUCT_ICONS: Record<ProductKey, string> = {
  individual: '/assets/pricing/individual_product.svg',
  familyExtended: '/assets/pricing/family__extended_product.svg',
  familyBox: '/assets/pricing/family_box.svg',
}

export const StepCategory = ({
  isLoadingSubcategories = false,
  isSubmittingCheckout = false,
  onContinue,
  onSelectProduct,
  onSelectSubcategory,
  selectedProduct,
  selectedSubcategoryId,
  subcategories,
  subcategoriesError = null,
}: StepCategoryProps): JSX.Element => {
  const { t } = useTranslation()

  const categoriesSectionRef = useRef<HTMLDivElement>(null)
  const continueBtnRef = useRef<HTMLButtonElement>(null)

  const products: ProductKey[] = ['individual', 'familyExtended', 'familyBox']

  const isFamilyBox = (p: ProductKey) => p === 'familyBox'

  const subcategoriesStatus = useDataStatus({
    isLoading: isLoadingSubcategories,
    error: subcategoriesError,
    data: subcategories,
  })

  const handleContinue = (): void => {
    void onContinue()
  }

  useEffect(() => {
    if (selectedProduct === null || isLoadingSubcategories) {
      return
    }

    const scrollToSubcategories = (): void => {
      const continueBtn = continueBtnRef.current
      const categoriesSection = categoriesSectionRef.current

      if (continueBtn === null) {
        return
      }

      const isMobile = window.matchMedia('(max-width: 900px)').matches
      const viewportPadding = isMobile ? 12 : 24

      if (isMobile && categoriesSection !== null) {
        const sectionRect = categoriesSection.getBoundingClientRect()
        const continueHeight = continueBtn.offsetHeight
        const reservedBottom = continueHeight + 28 + viewportPadding
        const visibleLimit = window.innerHeight - reservedBottom
        const scrollDelta = sectionRect.bottom - visibleLimit

        if (scrollDelta > 4) {
          window.scrollTo({ top: window.scrollY + scrollDelta, behavior: 'smooth' })
        }

        return
      }

      const btnRect = continueBtn.getBoundingClientRect()
      const visibleLimit = window.innerHeight - viewportPadding
      const scrollDelta = btnRect.bottom - visibleLimit

      if (scrollDelta > 4) {
        window.scrollTo({ top: window.scrollY + scrollDelta, behavior: 'smooth' })
      }
    }

    const frameId = requestAnimationFrame(() => {
      requestAnimationFrame(scrollToSubcategories)
    })

    const timeoutId = window.setTimeout(scrollToSubcategories, 180)

    return () => {
      cancelAnimationFrame(frameId)
      window.clearTimeout(timeoutId)
    }
  }, [isLoadingSubcategories, selectedProduct, subcategories.length, subcategoriesError])

  const showSubcategories = selectedProduct !== null

  return (
    <WizardStepLayout subtitle={t('pricing.wizard.stepCategory.subtitle')} title={t('pricing.wizard.stepCategory.title')}>
      <div className={styles.productGrid}>
        {products.map((productKey) => {
          const isSelected = selectedProduct === productKey
          const isComingSoon = isFamilyBox(productKey)
          const features = t(`pricing.wizard.stepCategory.products.${productKey}.features`, {
            returnObjects: true,
          }) as string[]

          return (
            <SelectionCard
              className={selectionCardStyles.cardStepCategory}
              footer={
                isComingSoon ? (
                  <span className={selectionCardStyles.footerMuted}>
                    {t('pricing.wizard.stepCategory.comingSoon')}
                    <img aria-hidden alt="" className={selectionCardStyles.footerLockIcon} src="/assets/pricing/Lock.svg" />
                  </span>
                ) : (
                  <button
                    className={selectionCardStyles.footerAction}
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation()
                      onSelectProduct(productKey)
                    }}
                  >
                    {t('pricing.wizard.stepCategory.startNow')} →
                  </button>
                )
              }
              isDisabled={isComingSoon}
              isSelected={isSelected}
              topBadge={
                isComingSoon ? <span className={selectionCardStyles.topBadge}>{t('pricing.wizard.stepCategory.comingSoon')}</span> : undefined
              }
              onSelect={() => onSelectProduct(productKey)}
            >
              <div className={styles.cardHeader}>
                <div
                  className={clsx(styles.iconBox, {
                    [styles.iconBoxSelected]: isSelected,
                    [styles.iconBoxDisabled]: isComingSoon,
                  })}
                >
                  <img
                    alt={t(`pricing.wizard.stepCategory.products.${productKey}.name`)}
                    className={styles.productIcon}
                    src={PRODUCT_ICONS[productKey]}
                  />
                </div>
                <h3 className={selectionCardStyles.cardTitle}>{t(`pricing.wizard.stepCategory.products.${productKey}.name`)}</h3>
              </div>

              <p className={selectionCardStyles.cardDescription}>{t(`pricing.wizard.stepCategory.products.${productKey}.description`)}</p>

              <ul className={selectionCardStyles.featureList}>
                {features.map((feature) => (
                  <li className={selectionCardStyles.featureItem} key={feature}>
                    <span className={selectionCardStyles.featureDot} />
                    {feature}
                  </li>
                ))}
              </ul>
            </SelectionCard>
          )
        })}
      </div>

      {showSubcategories && (
        <div className={styles.categoriesSection} ref={categoriesSectionRef}>
          <h2 className={styles.categoryTitle}>{t('pricing.wizard.stepCategory.chooseCategory')}</h2>

          <StatusDisplay
            minimal
            className={styles.subcategoriesStatus}
            emptyMessage={t('pricing.wizard.stepCategory.noSubcategories')}
            errorMessage={subcategoriesError}
            loadingMessage={t('pricing.wizard.stepCategory.loadingSubcategories')}
            status={subcategoriesStatus.status}
          >
            <div className={styles.categoryRow}>
              {subcategories.map((subcategory) => (
                <button
                  className={clsx(styles.categoryBtn, {
                    [styles.categoryBtnSelected]: selectedSubcategoryId === subcategory.id,
                  })}
                  key={subcategory.id}
                  type="button"
                  onClick={() => onSelectSubcategory(subcategory.id)}
                  onMouseDown={(event) => event.preventDefault()}
                >
                  <img alt={subcategory.name} className={styles.categoryIcon} src={getSubcategoryIconUrl(subcategory.name, subcategory.iconUrl)} />
                  <span className={styles.categoryLabel}>{subcategory.name}</span>
                  <span
                    className={clsx(styles.radioCircle, {
                      [styles.radioCircleSelected]: selectedSubcategoryId === subcategory.id,
                    })}
                  >
                    {selectedSubcategoryId === subcategory.id && <span className={styles.radioDot} />}
                  </span>
                </button>
              ))}
            </div>
          </StatusDisplay>
        </div>
      )}

      <div className={styles.bottomSection}>
        <button
          className={styles.continueBtn}
          disabled={
            isSubmittingCheckout || selectedProduct === null || selectedSubcategoryId === null || isLoadingSubcategories || subcategories.length === 0
          }
          ref={continueBtnRef}
          type="button"
          onClick={handleContinue}
        >
          {t('pricing.wizard.stepCategory.continue')}
        </button>
      </div>
    </WizardStepLayout>
  )
}
