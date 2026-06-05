import clsx from 'clsx'
import { Lock } from 'lucide-react'
import { useEffect, useState } from 'react'

import { OrderSummary } from '../../shared/OrderSummary'
import { WizardStepLayout } from '../../shared/WizardStepLayout'

import styles from './StepPayment.module.scss'
import type { PaymentMethodId, StepPaymentProps } from './StepPayment.types'

const PAYMENT_ASSETS = {
  ach: '/assets/master-card.png',
  manual: '/assets/Manual transfer.png',
  blik: '/assets/blik.png',
} as const

const PAYMENT_METHODS: { id: PaymentMethodId; label: string; iconType: 'bank' | 'transfer' | 'blik' }[] = [
  { id: 'ach', label: 'PayU', iconType: 'bank' },
  { id: 'manual', label: 'Manual Transfer', iconType: 'transfer' },
  { id: 'blik', label: '123456', iconType: 'blik' },
]

export const StepPayment = ({
  selectedPackage,
  summaryAddons,
  mainPlanName,
  billingPeriodSub,
  summaryPricing,
  isSubmittingCheckout = false,
  onEditPlan,
  onEditAddons,
  onPay,
}: StepPaymentProps): JSX.Element => {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('ach')
  const [blikCode, setBlikCode] = useState('')
  const [termsAccepted, setTermsAccepted] = useState(false)
  const blikTestCodes: Array<{ code: string; label: string }> = [
    { code: '200201', label: 'Success' },
    { code: '500500', label: 'Declined' },
    { code: '777777', label: 'Success (No Token)' },
    { code: '700701', label: 'Expired' },
    { code: '700702', label: 'Cancelled' },
    { code: '700703', label: 'Used' },
    { code: '123456', label: 'Test' },
  ]

  const { formatAmount, total } = summaryPricing
  const [showAllAddonsInSummary, setShowAllAddonsInSummary] = useState(false)
  const canToggleAddonsSummary = summaryAddons.length > 1

  useEffect(() => {
    if (!canToggleAddonsSummary) {
      setShowAllAddonsInSummary(false)
    }
  }, [canToggleAddonsSummary])

  const renderMethodIcon = (iconType: (typeof PAYMENT_METHODS)[number]['iconType']): JSX.Element => {
    switch (iconType) {
      case 'bank':
        return <img alt="" className={styles.methodIconImage} src={PAYMENT_ASSETS.ach} />
      case 'transfer':
        return <img alt="" className={styles.methodIconImage} src={PAYMENT_ASSETS.manual} />
      case 'blik':
        return <img alt="blik" className={styles.methodIconImage} src={PAYMENT_ASSETS.blik} />
      default:
        return <span className={styles.methodIcon} />
    }
  }

  return (
    <WizardStepLayout
      className={styles.wideLayout}
      subtitle="Complete your purchase securely using your preferred payment method."
      title="Enter payment Details"
    >
      <div className={styles.layoutSingle}>
        <div className={styles.paymentCard}>
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Select Payment Method</h3>
            <div className={styles.methodGrid}>
              {PAYMENT_METHODS.map((method) => {
                const isSelected = paymentMethod === method.id

                return (
                  <button
                    className={clsx(styles.methodOption, isSelected && styles.methodOptionSelected)}
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id)}
                  >
                    <div className={styles.methodLeft}>
                      {renderMethodIcon(method.iconType)}
                      <div>
                        <div className={styles.methodLabel}>{method.label}</div>
                      </div>
                    </div>
                    <span aria-hidden className={clsx(styles.radio, isSelected && styles.radioSelected)} />
                  </button>
                )
              })}
            </div>
          </section>

          {paymentMethod === 'manual' && (
            <section className={styles.manualTransferSection}>
              <h3 className={styles.manualTransferTitle}>Complete Your Payment via Bank Transfer</h3>

              <div className={styles.manualTransferCard}>
                <h4 className={styles.manualTransferCardTitle}>Complete Your Payment via Bank Transfer</h4>
                <p className={styles.manualTransferBody}>
                  Please transfer the payment amount to the bank account details below. Your order will be processed once we receive confirmation of
                  the payment.
                </p>
                <p className={styles.manualTransferBody}>
                  <strong>Note:</strong> After completing the bank transfer, please keep the transaction receipt. You may be asked to provide it for
                  verification purposes.
                </p>
              </div>
            </section>
          )}

          {paymentMethod === 'blik' && (
            <section className={styles.manualTransferSection}>
              <h3 className={styles.manualTransferTitle}>Complete Your Payment via BLIK</h3>

              <div className={styles.blikInfoCard}>
                <h4 className={styles.blikInfoTitle}>Complete Your Payment via BLIK</h4>
                <p className={styles.blikInfoBody}>Generate a BLIK code from your banking app and enter it below to complete the payment.</p>
              </div>

              <div className={styles.blikInputSection}>
                <h4 className={styles.blikInputTitle}>Enter BLIK Code from Your Banking App</h4>
                <input
                  className={styles.blikInput}
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="000000"
                  type="text"
                  value={blikCode}
                  onChange={(event) => setBlikCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
                />
              </div>

              <div className={styles.blikTestCard}>
                <p className={styles.blikTestTitle}>Test Codes:</p>
                <div className={styles.blikCodeGrid}>
                  {blikTestCodes.map(({ code, label }) => (
                    <button className={styles.blikCodeBtn} key={code} type="button" onClick={() => setBlikCode(code)}>
                      <span className={styles.blikCodeValue}>{code}</span>
                      <span className={styles.blikCodeLabel}>{label}</span>
                    </button>
                  ))}
                </div>
                <p className={styles.blikHint}>Click any test code above to fill it in the input field</p>
              </div>
            </section>
          )}

          <footer className={styles.paymentFooter}>
            <span className={styles.poweredBy}>Powered by Abigelai</span>
            <div className={styles.footerLinks}>
              <button className={styles.footerLink} type="button">
                Legal
              </button>
              <button className={styles.footerLink} type="button">
                Returns
              </button>
              <button className={styles.footerLink} type="button">
                Contact
              </button>
            </div>
          </footer>
        </div>

        <div className={styles.summaryColumn}>
          <OrderSummary
            dividerAfterTotal
            showChevrons
            addons={summaryAddons}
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
            footer={
              <>
                <label className={styles.terms}>
                  <input
                    checked={termsAccepted}
                    className={styles.termsCheckbox}
                    type="checkbox"
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                  />
                  <span className={styles.termsText}>
                    For buying we need the acceptance of minimum 1 checkbox of terms and conditions at least but I believe 2 will be required.
                  </span>
                </label>

                <button
                  className={clsx(styles.payBtn, !termsAccepted && styles.payBtnDisabled)}
                  disabled={!termsAccepted || isSubmittingCheckout}
                  type="button"
                  onClick={() => void onPay({ paymentEmail: '', paymentMethod })}
                >
                  Pay {formatAmount(total)}
                  <Lock aria-hidden size={16} />
                </button>
              </>
            }
            formatAmount={formatAmount}
            isTotalLoading={summaryPricing.isTotalLoading}
            mainPlanName={mainPlanName}
            mainPlanPrice={summaryPricing.mainPlanPrice}
            selectedPackage={selectedPackage}
            total={total}
            onEditAddons={onEditAddons}
            onEditPlan={onEditPlan}
          />
        </div>

        <div aria-label="Payment confirmation" className={styles.mobilePayBar} role="region">
          <div className={styles.mobilePayChecks}>
            <label className={styles.checkRow}>
              <input checked={termsAccepted} className={styles.checkInput} type="checkbox" onChange={(e) => setTermsAccepted(e.target.checked)} />
              <span className={styles.checkText}>
                For buying we need the acceptance of minimum 1 checkbox of terms and conditions at least but I believe 2 will be required.
              </span>
            </label>
          </div>

          <div className={styles.mobilePayBottomRow}>
            <button
              className={clsx(styles.payBtn, !termsAccepted && styles.payBtnDisabled)}
              disabled={!termsAccepted || isSubmittingCheckout}
              type="button"
              onClick={() => void onPay({ paymentEmail: '', paymentMethod })}
            >
              Pay
              <span aria-hidden className={styles.payAmountInline}>
                {formatAmount(total)}
              </span>
              <Lock aria-hidden size={16} />
            </button>
          </div>
        </div>
      </div>
    </WizardStepLayout>
  )
}
