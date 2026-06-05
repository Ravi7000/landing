import clsx from 'clsx'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import type { Package } from '@/api/services/packages'
import { StatusDisplay } from '@/components/shared/StatusDisplay'
import { useDataStatus } from '@/hooks/useDataStatus'

import { OrderSummary } from '../../shared/OrderSummary'
import { WizardStepLayout } from '../../shared/WizardStepLayout'

import { BillingToggle } from './BillingToggle'
import { getPackageMeta } from './constants/packageMetadata'
import { PackageCarousel, VISIBLE_PACKAGE_COUNT, VISIBLE_PACKAGE_COUNT_UNSELECTED } from './PackageCarousel'
import { usePackageCarousel } from './PackageCarousel/usePackageCarousel'
import styles from './StepPackage.module.scss'
import type { StepPackageProps } from './StepPackage.types'

export const StepPackage = ({
  billingType,
  catalogDurations,
  checkoutError = null,
  checkoutToken = null,
  isCreatingCheckout = false,
  isLoadingPackages = false,
  isSubmittingCheckout = false,
  packages,
  packagesError = null,
  onBillingTypeChange,
  onContinue,
  onDurationChange,
  onSelectPackage,
  billingPeriodSub,
  selectedDurationId,
  selectedPackage: selectedPackageProp,
  summaryPricing,
}: StepPackageProps): JSX.Element => {
  const { t } = useTranslation()

  const [internalSelectedPackage, setInternalSelectedPackage] = useState<Package | null>(null)

  const selectedPackage = selectedPackageProp ?? internalSelectedPackage
  const visiblePackageCount = selectedPackage === null ? VISIBLE_PACKAGE_COUNT_UNSELECTED : VISIBLE_PACKAGE_COUNT
  const showSlider = packages.length > visiblePackageCount
  const carousel = usePackageCarousel(showSlider)
  const setSelectedPackage = onSelectPackage ?? setInternalSelectedPackage

  const packagesStatus = useDataStatus({
    isLoading: isLoadingPackages,
    error: packagesError,
    data: packages,
  })

  const formatPrice = (val: number): string => (val === 0 ? t('pricing.wizard.stepPackage.free') : summaryPricing.formatAmount(val))

  const canContinueCheckout =
    selectedPackage !== null &&
    selectedDurationId !== null &&
    checkoutToken !== null &&
    !isCreatingCheckout &&
    !isSubmittingCheckout &&
    checkoutError === null

  const isDurationAvailableForPackage = (durationId: string): boolean => {
    if (selectedPackage === null) {
      return true
    }

    return selectedPackage.pricing.some((tier) => tier.durationId === durationId)
  }

  return (
    <WizardStepLayout className={styles.wideLayout} subtitle={t('pricing.wizard.stepPackage.subtitle')} title={t('pricing.wizard.stepPackage.title')}>
      <BillingToggle value={billingType} onChange={onBillingTypeChange} />

      <div aria-label={t('pricing.wizard.stepPackage.recurring')} className={styles.recurringOptions} role="radiogroup">
        {catalogDurations.map((duration) => {
          const isAvailable = isDurationAvailableForPackage(duration.id)

          return (
            <label className={clsx(styles.recurringOption, !isAvailable && styles.recurringOptionDisabled)} key={duration.id}>
              <input
                checked={selectedDurationId === duration.id}
                className={styles.recurringRadioInput}
                disabled={!isAvailable}
                name="catalogDuration"
                type="radio"
                value={duration.id}
                onChange={() => onDurationChange(duration.id)}
              />
              <span aria-hidden className={styles.recurringRadioMark} />
              <span className={styles.recurringLabel}>{duration.description}</span>
            </label>
          )
        })}
      </div>

      <div className={styles.mainContent}>
        <div className={styles.packagesLayout}>
          <div className={clsx(styles.contentRow, selectedPackage === null && styles.contentRowNoSummary)}>
            <div className={styles.cardsSection}>
              <StatusDisplay
                minimal
                className={styles.packagesStatus}
                emptyMessage={t('pricing.wizard.stepPackage.summaryPlaceholder')}
                errorMessage={packagesError}
                loadingMessage={t('pricing.wizard.stepPackage.loading')}
                status={packagesStatus.status}
              >
                <PackageCarousel
                  controls={
                    showSlider
                      ? {
                          scrollerRef: carousel.scrollerRef,
                          scrollPrev: carousel.scrollPrev,
                          scrollNext: carousel.scrollNext,
                          scrollToCardIndex: carousel.scrollToCardIndex,
                          canScrollPrev: carousel.canScrollPrev,
                          canScrollNext: carousel.canScrollNext,
                        }
                      : undefined
                  }
                  getMeta={getPackageMeta}
                  packages={packages}
                  selectedPackageId={selectedPackage?.id ?? null}
                  visiblePackageCount={visiblePackageCount}
                  onSelect={setSelectedPackage}
                />
              </StatusDisplay>

              {showSlider && selectedPackage !== null && (
                <div aria-hidden className={styles.scrollIndicator}>
                  <div className={styles.scrollIndicatorTrack}>
                    <div
                      className={styles.scrollIndicatorThumb}
                      style={{
                        left: `${carousel.thumbLeftPercent}%`,
                        width: `${carousel.thumbWidthPercent}%`,
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            {selectedPackage !== null && (
              <div className={styles.summaryColumn}>
                {checkoutError !== null && <p className={styles.checkoutError}>{checkoutError}</p>}
                <OrderSummary
                  packageMode={{
                    billingPeriodSub,
                    continueDisabled: !canContinueCheckout,
                    formatPrice,
                    isTotalLoading: false,
                    mainPlanPrice: summaryPricing.mainPlanPrice,
                    onContinue: () => void onContinue(),
                    selectedPackage,
                    totalAmount: summaryPricing.total,
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </WizardStepLayout>
  )
}
