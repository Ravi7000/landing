import { createAction } from '@reduxjs/toolkit'

export const tokenRefreshed = createAction<{ token: string }>('auth/interceptor/tokenRefreshed')
export const forceLogout = createAction('auth/interceptor/forceLogout')
