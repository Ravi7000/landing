import type { TypedUseSelectorHook } from 'react-redux'
import { useDispatch, useSelector } from 'react-redux'

import { store } from './configure'
import type { AppDispatch, RootState } from './store.types'

export { store }
export type { AppDispatch, RootState }

export { useGetAuthQuery, useLoginMutation } from './api/authApi'
export { useSubmitContactMutation } from './api/contactApi'
export { useSubscribeNewsletterMutation } from './api/newsletterApi'

// Hooks for use in the app
export const useAppDispatch = (): AppDispatch => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
