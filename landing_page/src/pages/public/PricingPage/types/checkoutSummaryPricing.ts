export interface CheckoutSummaryPricing {
  formatAmount: (value: number) => string
  mainPlanPrice: number
  total: number
  isTotalLoading: boolean
}
