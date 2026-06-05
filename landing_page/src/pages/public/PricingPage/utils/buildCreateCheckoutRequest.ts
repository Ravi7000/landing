import type { CreateCheckoutRequest, UpdateCheckoutRequest } from '@/api/services/checkout.types'

/** POST /checkout uses the same payload shape as PATCH so all wizard fields are saved on create. */
export const toCreateCheckoutRequest = (selectedPackageId: string, patchPayload: UpdateCheckoutRequest): CreateCheckoutRequest => ({
  selectedPackageId,
  ...patchPayload,
})
