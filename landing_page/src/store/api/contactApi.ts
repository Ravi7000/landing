import { createApi } from '@reduxjs/toolkit/query/react'

import type { ContactResponse, ContactSubmissionRequest } from '@/api/types'

import { axiosBaseQuery } from './axiosBaseQuery'

export const contactApi = createApi({
  reducerPath: 'contactApi',
  baseQuery: axiosBaseQuery,
  endpoints: (builder) => ({
    submitContact: builder.mutation<ContactResponse, ContactSubmissionRequest>({
      query: (data) => ({
        url: '/contact/submit',
        method: 'POST',
        data,
      }),
    }),
  }),
})

export const { useSubmitContactMutation } = contactApi
