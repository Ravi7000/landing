import clsx from 'clsx'
import { useEffect, useMemo, useState } from 'react'

import { buildOrderSummaryAddon } from '../../../utils/buildOrderSummaryAddon'
import { OrderSummary } from '../../shared/OrderSummary'
import { WizardStepLayout } from '../../shared/WizardStepLayout'

import { ADDON_ONE_TIME_PAYMENT_LABEL, isOneTimeAddonBilling } from './constants/addonDisplayDefaults'
import styles from './StepAddons.module.scss'
import type { StepAddonsProps } from './StepAddons.types'
import { useAddonListScrollbar } from './useAddonListScrollbar'

export const StepAddons = ({
  selectedPackage,
  packageAddons,
  isLoadingAddons,
  addonsError,
  selectedAddonIds,
  billingPeriodSub,
  summaryPricing,
  isSubmittingCheckout = false,
  onToggleAddon,
  onContinue,
}: StepAddonsProps): JSX.Element => {
  const [showAllAddonsInSummary, setShowAllAddonsInSummary] = useState(false)

  const { formatAmount, isTotalLoading, mainPlanPrice, total } = summaryPricing

  const items = useMemo(() => {
    return packageAddons.map((addon) => ({ addon, isSelected: selectedAddonIds[addon.id] === true }))
  }, [packageAddons, selectedAddonIds])

  const selectedAddons = useMemo(() => items.filter((x) => x.isSelected), [items])

  const canToggleAddonsSummary = selectedAddons.length > 1

  const { onScroll, onThumbPointerDown, scrollRef, showScrollbar, thumbOffset } = useAddonListScrollbar(items.length)

  useEffect(() => {
    if (!canToggleAddonsSummary) {
      setShowAllAddonsInSummary(false)
    }
  }, [canToggleAddonsSummary])

  return (
    <WizardStepLayout className={styles.addonsWizardLayout} subtitle="Enhance your plan with optional add-ons." title="Add Extra Features">
      <div className={styles.layout}>
        <section className={styles.left}>
          <h2 className={styles.sectionTitle}>Add-Ons</h2>

          <div className={clsx(styles.addonListViewport, !showScrollbar && styles.addonListViewportNoScrollbar)}>
            <div className={styles.addonListScroll} ref={scrollRef} onScroll={onScroll}>
              {isLoadingAddons && <p className={styles.statusMessage}>Loading add-ons…</p>}
              {addonsError !== null && !isLoadingAddons && <p className={styles.statusMessageError}>{addonsError}</p>}
              {!isLoadingAddons && addonsError === null && items.length === 0 && (
                <p className={styles.statusMessage}>No add-ons available for this plan.</p>
              )}
              {!isLoadingAddons &&
                addonsError === null &&
                items.map(({ addon, isSelected }) => {
                  const hasAccessBadge = addon.accessBadgeLabel !== undefined

                  return (
                    <div className={clsx(styles.cardOuter, isSelected && styles.cardOuterSelected)} key={addon.id}>
                      <button
                        className={clsx(styles.addonCard, isSelected && styles.addonCardSelected, hasAccessBadge && styles.addonCardWithBadge)}
                        type="button"
                        onClick={() => onToggleAddon(addon.id)}
                      >
                        {hasAccessBadge && <div className={styles.badge}>{addon.accessBadgeLabel}</div>}

                        <div className={clsx(styles.cardMain, hasAccessBadge && styles.cardMainWithBadge)}>
                          <div className={styles.rowTop}>
                            <div className={styles.title}>{addon.title}</div>
                            {(addon.billingType === 'oneTime' || isOneTimeAddonBilling(addon.apiBilling)) && (
                              <div className={clsx(styles.billingTag, styles.billingTagOneTime)}>{ADDON_ONE_TIME_PAYMENT_LABEL}</div>
                            )}
                          </div>

                          <div className={styles.subtitle}>{addon.subtitle}</div>
                        </div>

                        <div className={styles.rightControls}>
                          <div className={styles.priceBox}>
                            <div className={styles.price}>{formatAmount(addon.price)}</div>
                          </div>

                          <div className={styles.actionSlot}>
                            {!isSelected ? (
                              <span
                                className={styles.actionBtn}
                                role="button"
                                tabIndex={-1}
                                onClick={(e) => {
                                  e.stopPropagation()
                                  onToggleAddon(addon.id)
                                }}
                              >
                                +Add
                              </span>
                            ) : (
                              <span aria-hidden className={styles.actionBtnPlaceholder} />
                            )}
                          </div>
                        </div>

                        {isSelected && (
                          <span aria-hidden className={styles.selectedCheck}>
                            <svg
                              fill="none"
                              height="14"
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="3"
                              viewBox="0 0 24 24"
                              width="14"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path d="M20 6 9 17l-5-5" />
                            </svg>
                          </span>
                        )}
                      </button>
                    </div>
                  )
                })}
            </div>

            {showScrollbar && (
              <div aria-hidden className={styles.addonListScrollbar}>
                <div
                  className={styles.addonListScrollbarThumb}
                  style={{ transform: `translateY(${thumbOffset}px)` }}
                  onPointerDown={onThumbPointerDown}
                />
              </div>
            )}
          </div>
        </section>

        <OrderSummary
          showChevrons
          addons={selectedAddons.map(({ addon }) => buildOrderSummaryAddon(addon))}
          addonsEmptyText="None selected"
          addonsToggle={
            canToggleAddonsSummary
              ? {
                  expanded: showAllAddonsInSummary,
                  onToggle: () => setShowAllAddonsInSummary((prev) => !prev),
                  visible: true,
                }
              : undefined
          }
          addonsVisibility="section"
          billingPeriodSub={billingPeriodSub}
          continueButton={{
            disabled: isSubmittingCheckout,
            label: 'Continue',
            onClick: () => void onContinue(),
          }}
          formatAmount={formatAmount}
          isTotalLoading={isTotalLoading}
          mainPlanName={selectedPackage?.name ?? 'Minimum Package'}
          mainPlanPrice={mainPlanPrice}
          selectedPackage={selectedPackage}
          total={total}
        />
      </div>
    </WizardStepLayout>
  )
}
