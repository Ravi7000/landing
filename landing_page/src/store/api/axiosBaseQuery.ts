import type { BaseQueryFn } from '@reduxjs/toolkit/query'
import type { AxiosError, RawAxiosRequestHeaders } from 'axios'

import { api } from '@/api/config/axios'

import type { AxiosBaseQueryArgs } from './types'

export const axiosBaseQuery: BaseQueryFn<AxiosBaseQueryArgs, unknown, string> = async (args) => {
  try {
    const headers: RawAxiosRequestHeaders = {}

    if (args.data instanceof FormData) {
      headers['Content-Type'] = 'multipart/form-data'
    }

    const result = await api({
      url: args.url,
      method: args.method ?? 'GET',
      data: args.data,
      params: args.params,
      withCredentials: args.withCredentials,
      headers,
    })

    return { data: result.data }
  } catch (axiosError) {
    const err = axiosError as AxiosError<{ message?: string; error?: string }>

    return { error: err.response?.data?.message || err.response?.data?.error || err.message || 'Unknown error' }
  }
}
