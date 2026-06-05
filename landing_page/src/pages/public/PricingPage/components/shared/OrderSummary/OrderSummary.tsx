import clsx from 'clsx'
import { ChevronDown, Pencil } from 'lucide-react'
import { useCallback, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import type { Package } from '@/api/services/packages'

import { SummaryDivider } from '../SummaryDivider'

import styles from './OrderSummary.module.scss'
import type { OrderSummaryAddon, OrderSummaryProps } from './OrderSummary.types'

const PackagePlanDetailPanel = ({
  selectedPackage,
  formatPrice,
  priceValue,
}: {
  selectedPackage: Package
  formatPrice: (value: number) => string
  priceValue: number
}): JSX.Element => {
  const featureItems =
    selectedPackage.features.length > 0
      ? selectedPackage.features.map((feature) => ({ key: feature.id, label: feature.name }))
      : Object.entries(selectedPackage.featureGroups ?? {}).map(([key, group]) => ({ key, label: group.name }))

  return (
    <>
      {featureItems.length > 0 && (
        <div className={styles.detailBlock}>
          <span className={styles.detailHeading}>Features:</span>
          <ul className={styles.detailList}>
            {featureItems.map((feature) => (
              <li key={feature.key}>{feature.label}</li>
            ))}
          </ul>
        </div>
      )}
      <p className={styles.detailSimple}>Original price: {formatPrice(priceValue)}</p>
    </>
  )
}

const SummaryRow = ({ label, value }: { label: string; value: string }): JSX.Element => (
  <div className={styles.rowBlock}>
    <div className={styles.row}>
      <span className={styles.rowLabel}>{label}</span>
      <span className={styles.rowValue}>{value}</span>
    </div>
  </div>
)

const ExpandableSummaryRow = ({
  rowKey,
  label,
  value,
  expanded,
  onToggle,
  children,
}: {
  rowKey: string
  label: string
  value: string
  expanded: boolean
  onToggle: (key: string) => void
  children: ReactNode
}): JSX.Element => (
  <div className={styles.rowBlock}>
    <div className={styles.row}>
      <button aria-expanded={expanded} className={styles.rowToggle} type="button" onClick={() => onToggle(rowKey)}>
        <span className={styles.rowLabel}>{label}</span>
        <ChevronDown aria-hidden className={clsx(styles.rowChevron, expanded && styles.rowChevronExpanded)} size={16} />
      </button>
      <span className={styles.rowValue}>{value}</span>
    </div>
    {expanded && <div className={styles.detailPanel}>{children}</div>}
  </div>
)

const AddonDetailPanel = ({ addon }: { addon: OrderSummaryAddon }): JSX.Element => (
  <>
    {addon.featureDescription !== undefined && addon.featureDescription !== '' && (
      <div className={styles.detailBlock}>
        <span className={styles.detailHeading}>Features:</span>
        <ul className={styles.detailList}>
          <li>{addon.featureDescription}</li>
        </ul>
      </div>
    )}
    {addon.billingPeriodLabel !== undefined && addon.billingPeriodLabel !== '' && (
      <div className={styles.detailBlock}>
        <span className={styles.detailHeading}>Billing period:</span>
        <ul className={styles.detailList}>
          <li>{addon.billingPeriodLabel}</li>
        </ul>
      </div>
    )}
  </>
)

const PackageOrderSummary = ({ packageMode }: { packageMode: NonNullable<OrderSummaryProps['packageMode']> }): JSX.Element => {
  const { t } = useTranslation()
  const {
    selectedPackage,
    formatPrice,
    billingPeriodSub,
    mainPlanPrice: mainPlanPriceProp,
    onContinue,
    continueDisabled = false,
    continueLabel,
    totalAmount,
    isTotalLoading = false,
  } = packageMode
  const [expandedRows, setExpandedRows] = useState<Set<string>>(() => new Set())

  const toggleRow = useCallback((key: string): void => {
    setExpandedRows((prev) => {
      const next = new Set(prev)

      if (next.has(key)) {
        next.delete(key)
      } else {
        next.add(key)
      }

      return next
    })
  }, [])

  const isRowExpanded = (key: string): boolean => expandedRows.has(key)

  const fallbackPlanPrice = Number(selectedPackage?.pricing?.[0]?.price ?? 0)
  const priceValue = mainPlanPriceProp ?? fallbackPlanPrice
  const displayTotal = totalAmount ?? priceValue

  return (
    <>
      <div className={styles.bodyScroll}>
        {selectedPackage === null ? (
          <p className={styles.placeholder}>{t('pricing.wizard.stepPackage.summaryPlaceholder')}</p>
        ) : (
          <>
            <div className={styles.section}>
              <p className={styles.sectionLabel}>{t('pricing.wizard.stepPackage.mainPlan')}</p>
              <SummaryDivider />
              <ExpandableSummaryRow
                expanded={isRowExpanded('main-plan')}
                label={selectedPackage.name}
                rowKey="main-plan"
                value={formatPrice(priceValue)}
                onToggle={toggleRow}
              >
                <PackagePlanDetailPanel formatPrice={formatPrice} priceValue={priceValue} selectedPackage={selectedPackage} />
              </ExpandableSummaryRow>
            </div>

            {billingPeriodSub !== undefined && billingPeriodSub !== '' && (
              <div className={styles.section}>
                <SummaryDivider />
                <div className={styles.sectionLabel}>Billing period</div>
                <div className={styles.sub}>{billingPeriodSub}</div>
              </div>
            )}
          </>
        )}
      </div>

      {selectedPackage !== null && (
        <div className={styles.bodyFooter}>
          <SummaryDivider className={styles.bodyFooterDivider} />
          <div className={styles.totalRow}>
            <span className={styles.totalLabel}>{t('pricing.wizard.stepPackage.total')}</span>
            <span className={styles.totalValue}>{isTotalLoading ? t('pricing.wizard.stepPackage.checkoutStarting') : formatPrice(displayTotal)}</span>
          </div>

          <button className={styles.continueBtn} disabled={continueDisabled} type="button" onClick={onContinue}>
            {continueLabel ?? t('pricing.wizard.stepPackage.continue')}
          </button>
        </div>
      )}
    </>
  )
}

const WizardOrderSummary = ({
  selectedPackage = null,
  mainPlanName = 'Minimum Package',
  mainPlanPrice = 0,
  formatAmount = (val: number): string => `$${val}`,
  addons = [],
  addonsVisibility = 'section',
  addonsEmptyText = 'None selected',
  showChevrons = false,
  onEditPlan,
  onEditAddons,
  addonsToggle,
  billingPeriodSub,
  total = 0,
  isTotalLoading = false,
  dividerAfterTotal = false,
  footer,
  continueButton,
}: Omit<OrderSummaryProps, 'packageMode' | 'className'>): JSX.Element => {
  const [expandedRows, setExpandedRows] = useState<Set<string>>(() => new Set())

  const toggleRow = useCallback((key: string): void => {
    setExpandedRows((prev) => {
      const next = new Set(prev)

      if (next.has(key)) {
        next.delete(key)
      } else {
        next.add(key)
      }

      return next
    })
  }, [])

  const isRowExpanded = (key: string): boolean => expandedRows.has(key)

  const showAddonsSection = addonsVisibility === 'section' || addons.length > 0
  const visibleAddons = addonsToggle !== undefined && addonsToggle.visible && !addonsToggle.expanded ? addons.slice(0, 1) : addons

  const mainPlanRow = showChevrons ? (
    <ExpandableSummaryRow
      expanded={isRowExpanded('main-plan')}
      label={mainPlanName}
      rowKey="main-plan"
      value={formatAmount(mainPlanPrice)}
      onToggle={toggleRow}
    >
      {selectedPackage !== null ? (
        <PackagePlanDetailPanel formatPrice={formatAmount} priceValue={mainPlanPrice} selectedPackage={selectedPackage} />
      ) : (
        <p className={styles.detailSimple}>Original price: {formatAmount(mainPlanPrice)}</p>
      )}
    </ExpandableSummaryRow>
  ) : (
    <SummaryRow label={mainPlanName} value={formatAmount(mainPlanPrice)} />
  )

  return (
    <>
      <div className={styles.bodyScroll}>
        <div className={styles.section}>
          {onEditPlan !== undefined ? (
            <div className={styles.sectionHead}>
              <span className={styles.sectionLabel}>Main Plan</span>
              <button className={styles.editBtn} type="button" onClick={onEditPlan}>
                Edit Plan
                <Pencil size={14} />
              </button>
            </div>
          ) : (
            <div className={styles.sectionLabel}>Main Plan</div>
          )}
          <SummaryDivider />
          {mainPlanRow}
        </div>

        {showAddonsSection && (
          <div className={styles.section}>
            {onEditAddons !== undefined ? (
              <div className={styles.sectionHead}>
                <span className={styles.sectionLabel}>Add-ons</span>
                <button className={styles.editBtn} type="button" onClick={onEditAddons}>
                  Edit Plan
                  <Pencil size={14} />
                </button>
              </div>
            ) : (
              <div className={styles.sectionLabel}>Add-ons</div>
            )}
            <SummaryDivider />
            {addons.length === 0 ? (
              <div className={styles.sub}>{addonsEmptyText}</div>
            ) : (
              <>
                {visibleAddons.map((addon: OrderSummaryAddon) => (
                  <div className={clsx(onEditAddons !== undefined && styles.addonItem)} key={addon.id}>
                    {showChevrons ? (
                      <ExpandableSummaryRow
                        expanded={isRowExpanded(addon.id)}
                        label={addon.title}
                        rowKey={addon.id}
                        value={formatAmount(addon.price)}
                        onToggle={toggleRow}
                      >
                        <AddonDetailPanel addon={addon} />
                      </ExpandableSummaryRow>
                    ) : (
                      <SummaryRow label={addon.title} value={formatAmount(addon.price)} />
                    )}
                  </div>
                ))}
                {addonsToggle?.visible === true && (
                  <button className={styles.viewAllBtn} type="button" onClick={addonsToggle.onToggle}>
                    {addonsToggle.expanded ? 'Show Less' : 'View All'}
                  </button>
                )}
              </>
            )}
          </div>
        )}

        <div className={styles.section}>
          <SummaryDivider />
          <div className={styles.sectionLabel}>Billing period</div>
          <div className={styles.sub}>{billingPeriodSub}</div>
        </div>
      </div>

      <div className={styles.bodyFooter}>
        <SummaryDivider className={styles.bodyFooterDivider} />
        <div className={clsx(styles.totalRow, dividerAfterTotal && styles.totalRowCompact)}>
          <span className={styles.totalLabel}>Total:</span>
          <span className={styles.totalValue}>{isTotalLoading ? '…' : formatAmount(total)}</span>
        </div>

        {dividerAfterTotal && <SummaryDivider />}

        {footer}

        {continueButton !== undefined && (
          <button
            className={styles.continueBtn}
            disabled={continueButton.disabled}
            form={continueButton.form}
            type={continueButton.type ?? 'button'}
            onClick={continueButton.onClick}
          >
            {continueButton.label}
          </button>
        )}
      </div>
    </>
  )
}

export const OrderSummary = ({ className, packageMode, ...wizardProps }: OrderSummaryProps): JSX.Element => {
  const mobileBarVisible = packageMode !== undefined ? packageMode.selectedPackage !== null : wizardProps.continueButton !== undefined

  const mobileBarAmount =
    packageMode !== undefined
      ? packageMode.isTotalLoading
        ? '...'
        : packageMode.formatPrice(
            packageMode.totalAmount ?? packageMode.mainPlanPrice ?? Number(packageMode.selectedPackage?.pricing?.[0]?.price ?? 0)
          )
      : wizardProps.isTotalLoading
        ? '...'
        : (wizardProps.formatAmount?.(wizardProps.total ?? 0) ?? `$${wizardProps.total ?? 0}`)

  return (
    <aside className={clsx(styles.sidebar, className)}>
      <div
        className={clsx(
          styles.desktopSummary,
          (packageMode !== undefined || wizardProps.continueButton !== undefined) && styles.desktopSummaryHiddenOnMobile
        )}
      >
        <div className={styles.headerCard}>
          <h2 className={styles.title}>Order Summary</h2>
        </div>

        <div className={styles.bodyCard}>
          {packageMode !== undefined ? <PackageOrderSummary packageMode={packageMode} /> : <WizardOrderSummary {...wizardProps} />}
        </div>
      </div>

      <div className={clsx(styles.mobileActionBar, !mobileBarVisible && styles.mobileActionBarHidden)}>
        <div className={styles.mobileTotalBlock}>
          <span className={styles.mobileTotalLabel}>Total:</span>
          <span className={styles.mobileTotalValue}>{mobileBarAmount}</span>
        </div>

        {packageMode !== undefined ? (
          <button
            className={styles.mobileContinueBtn}
            disabled={packageMode.selectedPackage === null || packageMode.continueDisabled === true}
            type="button"
            onClick={packageMode.onContinue}
          >
            {packageMode.continueLabel ?? 'Continue'}
          </button>
        ) : (
          wizardProps.continueButton !== undefined && (
            <button
              className={styles.mobileContinueBtn}
              disabled={wizardProps.continueButton.disabled}
              form={wizardProps.continueButton.form}
              type={wizardProps.continueButton.type ?? 'button'}
              onClick={wizardProps.continueButton.onClick}
            >
              {wizardProps.continueButton.label}
            </button>
          )
        )}
      </div>
    </aside>
  )
}
