import { api } from '@/api/config/axios'

import type { CheckAvailabilityRequest, CheckAvailabilityResponse } from './subscription.types'

export type { CheckAvailabilityRequest, CheckAvailabilityResponse } from './subscription.types'

export const checkSubscriptionAvailability = async (body: CheckAvailabilityRequest): Promise<CheckAvailabilityResponse> => {
  const response = await api.post<CheckAvailabilityResponse>('/subscription/check-availability', body)

  return response.data
}
