import { api } from '@/api/config/axios'

import type {
  CheckoutSessionDetails,
  CreateCheckoutRequest,
  CreateCheckoutResponse,
  GetCheckoutResponse,
  UpdateCheckoutRequest,
  UpdateCheckoutResponse,
} from './checkout.types'
import type { SaveCheckoutSessionParams } from './saveCheckoutSession.types'

export type { CheckoutSession, CheckoutSessionDetails, CreateCheckoutRequest, UpdateCheckoutRequest } from './checkout.types'

export const createCheckoutSession = async (body: CreateCheckoutRequest): Promise<CheckoutSessionDetails> => {
  const response = await api.post<CreateCheckoutResponse>('/checkout', body)

  return response.data.data
}

export const getCheckoutSession = async (token: string): Promise<CheckoutSessionDetails> => {
  const response = await api.get<GetCheckoutResponse>(`/checkout/${token}`)

  return response.data.data
}

export const updateCheckoutSession = async (token: string, body: UpdateCheckoutRequest): Promise<CheckoutSessionDetails> => {
  const response = await api.patch<UpdateCheckoutResponse>(`/checkout/${token}`, body)

  return response.data.data
}

export type { SaveCheckoutSessionParams } from './saveCheckoutSession.types'

/** POST once (no token) or PATCH when token is provided. */
export const saveCheckoutSession = async ({ body, token }: SaveCheckoutSessionParams): Promise<CheckoutSessionDetails> => {
  if (token != null && token !== '') {
    return updateCheckoutSession(token, body)
  }

  return createCheckoutSession(body)
}
