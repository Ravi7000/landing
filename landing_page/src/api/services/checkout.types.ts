export interface CheckoutSession {
  id: string
  token: string
  expiresAt: string
}

export interface UpdateCheckoutRequest {
  currentStep?: number
  selectedPackageId?: string
  selectedDurationId?: string
  selectedCategory?: string
  selectedUserCategory?: string
  preferredLanguage?: string
  selectedAddons?: string[]
  email?: string
  firstName?: string
  lastName?: string
  address?: string
  countryToSpecify?: string
  /** E.164-style full number, e.g. +48121122121 */
  phoneNumber?: string
  /** Catalog duration UUID (not "one_time" / "monthly"). */
  selectedBillingPeriod?: string
  selectedYears?: number
  currency?: string
  paymentMethod?: string
}

export interface CheckoutSessionDetails {
  id: string
  token: string
  userId: string | null
  email: string | null
  status: string
  currentStep: number | string | null
  packageId: string | null
  billingDuration: string | null
  billingYears: number | null
  addonIds: string[]
  billingFullName: string | null
  billingAddress: string | null
  billingCity: string | null
  billingZip: string | null
  billingCountry: string | null
  phone: string | null
  paymentMethod: string | null
  provider: string | null
  subtotalAmount: string | number | null
  discountAmount: string | number | null
  taxRate: string | number | null
  taxAmount: string | number | null
  totalAmount: string | number | null
  currency: string | null
  planSnapshot: unknown
  createdAt: string
  updatedAt: string
  expiresAt: string
  lastStepAt: string | null
  completedAt: string | null
  abandonedAt: string | null
}

export interface CreateCheckoutResponse {
  success: boolean
  data: CheckoutSessionDetails
}

export interface GetCheckoutResponse {
  success: boolean
  data: CheckoutSessionDetails
}

export interface UpdateCheckoutResponse {
  success: boolean
  data: CheckoutSessionDetails
}

/** POST body — same fields as PATCH so the session is fully initialized on create. */
export type CreateCheckoutRequest = UpdateCheckoutRequest & {
  selectedPackageId: string
}
