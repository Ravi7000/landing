import type { BillingType } from '../StepPackage.types'

export interface BillingToggleProps {
  value: BillingType
  onChange: (value: BillingType) => void
}
