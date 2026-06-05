import type { ReactNode } from 'react'

import type { Package } from '@/api/services/packages'

export interface OrderSummaryAddon {
  id: string
  title: string
  price: number
  featureDescription?: string
  billingPeriodLabel?: string
}

export interface OrderSummaryContinueButton {
  label: string
  disabled?: boolean
  type?: 'button' | 'submit'
  form?: string
  onClick?: () => void
}

export interface OrderSummaryAddonsToggle {
  visible: boolean
  expanded: boolean
  onToggle: () => void
}

export interface OrderSummaryPackageMode {
  selectedPackage: Package | null
  formatPrice: (value: number) => string
  billingPeriodSub?: string
  mainPlanPrice?: number
  onContinue: () => void
  continueDisabled?: boolean
  continueLabel?: string
  totalAmount?: number
  isTotalLoading?: boolean
}

export interface OrderSummaryProps {
  className?: string
  packageMode?: OrderSummaryPackageMode
  selectedPackage?: Package | null
  mainPlanName?: string
  mainPlanPrice?: number
  formatAmount?: (value: number) => string
  addons?: OrderSummaryAddon[]
  addonsVisibility?: 'section' | 'if-any'
  addonsEmptyText?: string
  showChevrons?: boolean
  onEditPlan?: () => void
  onEditAddons?: () => void
  addonsToggle?: OrderSummaryAddonsToggle
  billingPeriodSub?: string
  total?: number
  isTotalLoading?: boolean
  dividerAfterTotal?: boolean
  footer?: ReactNode
  continueButton?: OrderSummaryContinueButton
}
