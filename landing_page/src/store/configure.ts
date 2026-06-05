import { configureStore, createListenerMiddleware } from '@reduxjs/toolkit'

import { clearAuthStorage } from '@/utils/authStorage'

import { authApi } from './api/authApi'
import { contactApi } from './api/contactApi'
import { newsletterApi } from './api/newsletterApi'
import { forceLogout, tokenRefreshed } from './authActions'

const listenerMiddleware = createListenerMiddleware()

export const store = configureStore({
  reducer: {
    [authApi.reducerPath]: authApi.reducer,
    [contactApi.reducerPath]: contactApi.reducer,
    [newsletterApi.reducerPath]: newsletterApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .prepend(listenerMiddleware.middleware)
      .concat(authApi.middleware)
      .concat(contactApi.middleware)
      .concat(newsletterApi.middleware),
})

listenerMiddleware.startListening({
  actionCreator: forceLogout,
  effect: () => {
    clearAuthStorage()
    store.dispatch(
      authApi.util.updateQueryData('getAuth', undefined, (draft) => {
        draft.user = null
        draft.token = null
        draft.permissions = null
        draft.isAuthenticated = false
      })
    )
  },
})

listenerMiddleware.startListening({
  actionCreator: tokenRefreshed,
  effect: (action) => {
    store.dispatch(
      authApi.util.updateQueryData('getAuth', undefined, (draft) => {
        draft.token = action.payload.token
      })
    )
  },
})

void store.dispatch(authApi.endpoints.getAuth.initiate())
