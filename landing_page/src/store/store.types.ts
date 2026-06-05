import type { store } from './configure'

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
