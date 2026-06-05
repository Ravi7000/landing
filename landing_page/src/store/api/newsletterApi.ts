import { createApi } from '@reduxjs/toolkit/query/react'

import type { NewsletterSubscribeRequest, NewsletterSubscribeResponse } from '@/api/types'

import { axiosBaseQuery } from './axiosBaseQuery'

export const newsletterApi = createApi({
  reducerPath: 'newsletterApi',
  baseQuery: axiosBaseQuery,
  endpoints: (builder) => ({
    subscribeNewsletter: builder.mutation<NewsletterSubscribeResponse, NewsletterSubscribeRequest>({
      query: (data) => ({
        url: '/newsletter/subscribe',
        method: 'POST',
        data,
      }),
    }),
  }),
})

export const { useSubscribeNewsletterMutation } = newsletterApi
