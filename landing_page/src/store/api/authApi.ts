import { createApi } from '@reduxjs/toolkit/query/react'
import axios from 'axios'

import { api } from '@/api/config/axios'
import type { AuthData, LoginApiResponse, LoginCredentials, LoginResult } from '@/api/types'
import { getErrorMessage } from '@/types/errors'
import { getCurrentUser, getPermissions, getToken, isTokenValid, storeLoginResponse } from '@/utils/authStorage'
import { getAuthErrorMessage } from '@/utils/errors'

import { axiosBaseQuery } from './axiosBaseQuery'

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: axiosBaseQuery,
  endpoints: (builder) => ({
    getAuth: builder.query<AuthData, void>({
      queryFn: () => {
        const authenticated = isTokenValid()

        return {
          data: {
            user: authenticated ? getCurrentUser() : null,
            token: authenticated ? getToken() : null,
            permissions: authenticated ? getPermissions() : null,
            isAuthenticated: authenticated,
          },
        }
      },
    }),

    login: builder.mutation<LoginResult, LoginCredentials>({
      queryFn: async (credentials) => {
        try {
          const result = await api.post<LoginApiResponse>('/auth/login', credentials, { withCredentials: true })
          const res = result.data

          if (!res.success || !res.data) {
            return { error: res.message || 'Login failed' }
          }

          storeLoginResponse(res.data)
          const u = res.data.user

          return {
            data: {
              user: { id: u.id, email: u.email, name: u.name, role: u.role || 'SUB_USER', language: u.language },
              token: res.data.access_token,
              permissions: res.data.permissions ?? null,
            },
          }
        } catch (error: unknown) {
          if (axios.isAxiosError(error)) {
            const data = error.response?.data as { message?: unknown } | undefined
            const apiMessage = data?.message

            if (typeof apiMessage === 'string' && apiMessage.length > 0) {
              return { error: apiMessage }
            }

            const status = error.response?.status

            if (status) {
              return { error: getAuthErrorMessage(status) }
            }

            if (error.request) {
              return { error: getAuthErrorMessage(500) }
            }
          }

          return { error: getErrorMessage(error, 'Login failed') }
        }
      },
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled

          dispatch(
            authApi.util.updateQueryData('getAuth', undefined, (draft) => {
              draft.user = data.user
              draft.token = data.token
              draft.permissions = data.permissions
              draft.isAuthenticated = true
            })
          )
        } catch {
          // handled by mutation error state
        }
      },
    }),
  }),
})

export const { useGetAuthQuery, useLoginMutation } = authApi
