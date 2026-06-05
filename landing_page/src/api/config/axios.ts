import type { AxiosError } from 'axios'
import axios from 'axios'

import './types'

import { forceLogout, tokenRefreshed } from '@/store/authActions'
import { store } from '@/store/configure'
import { refreshToken } from '@/utils/authRefresh'
import { ACCESS_TOKEN_KEY } from '@/utils/authStorage'
import { getCookieValue } from '@/utils/cookie'

import { refreshQueue } from './refreshQueue'

/** Defaults to `/api` so Vite dev proxy can forward requests when `VITE_API_URL` is unset. */
export const API_URL = import.meta.env.VITE_API_URL || '/api'

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  xsrfCookieName: 'XSRF-TOKEN',
  xsrfHeaderName: 'X-XSRF-TOKEN',
})

const MUTATING_METHODS = ['post', 'put', 'patch', 'delete']
const SKIP_REFRESH_PATHS = ['/auth/login', '/auth/refresh']
const XSRF_COOKIE_NAME = 'XSRF-TOKEN'
const XSRF_HEADER_NAME = 'X-XSRF-TOKEN'

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(ACCESS_TOKEN_KEY)

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    const method = config.method?.toLowerCase()

    if (method && MUTATING_METHODS.includes(method) && config.withCredentials === undefined) {
      config.withCredentials = true
    }

    if (config.withCredentials) {
      const xsrfToken = getCookieValue(XSRF_COOKIE_NAME)

      if (xsrfToken) {
        config.headers[XSRF_HEADER_NAME] = xsrfToken
      }
    }

    return config
  },
  (error: unknown) => Promise.reject(error instanceof Error ? error : new Error(String(error)))
)

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config
    const shouldSkipRefresh = SKIP_REFRESH_PATHS.some((path) => originalRequest?.url?.endsWith(path))

    if (!originalRequest || error.response?.status !== 401 || originalRequest._retry || shouldSkipRefresh) {
      return Promise.reject(error)
    }

    if (refreshQueue.isRefreshing) {
      const token = await refreshQueue.enqueue()
      originalRequest.headers.Authorization = `Bearer ${token}`

      return api(originalRequest)
    }

    originalRequest._retry = true
    refreshQueue.setRefreshing(true)

    try {
      const result = await refreshToken()

      if (!result.success || !result.data) {
        throw new Error(result.message || 'Token refresh failed')
      }

      const newToken = result.data.access_token

      localStorage.setItem(ACCESS_TOKEN_KEY, newToken)
      store.dispatch(tokenRefreshed({ token: newToken }))
      refreshQueue.resolveAll(newToken)

      originalRequest.headers.Authorization = `Bearer ${newToken}`

      return api(originalRequest)
    } catch (refreshError) {
      refreshQueue.rejectAll(refreshError)
      store.dispatch(forceLogout())

      return Promise.reject(refreshError instanceof Error ? refreshError : new Error(String(refreshError)))
    } finally {
      refreshQueue.setRefreshing(false)
    }
  }
)
