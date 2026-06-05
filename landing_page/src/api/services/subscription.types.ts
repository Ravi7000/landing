export interface CheckAvailabilityRequest {
  email: string
  phone: string
}

export interface CheckAvailabilityFieldResult {
  available: boolean
  email?: string
  phone?: string
  reason: string | null
}

export interface CheckAvailabilityData {
  available: boolean
  email: CheckAvailabilityFieldResult
  phone: CheckAvailabilityFieldResult
}

export interface CheckAvailabilityResponse {
  success: boolean
  message: string
  data: CheckAvailabilityData
}
