import type { CreateCheckoutRequest } from './checkout.types'

export interface SaveCheckoutSessionParams {
  body: CreateCheckoutRequest
  /** When set, only PATCH /checkout/{token}; otherwise POST /checkout once. */
  token?: string | null
}
