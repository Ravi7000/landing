import axios from 'axios'

import { API_URL } from '@/api/config/axios'
import type { RefreshTokenApiResponse } from '@/api/types'

export async function refreshToken(): Promise<RefreshTokenApiResponse> {
  const refreshAxios = axios.create({
    baseURL: API_URL,
    withCredentials: true,
    xsrfCookieName: 'XSRF-TOKEN',
    xsrfHeaderName: 'X-XSRF-TOKEN',
  })
  const response = await refreshAxios.post<RefreshTokenApiResponse>('/auth/refresh', {})

  return response.data
}
