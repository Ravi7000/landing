import { useEffect } from 'react'

import { useAppDispatch } from '@/store'
import { forceLogout } from '@/store/authActions'
import { ACCESS_TOKEN_KEY } from '@/utils/authStorage'

export function useAuthSync(): void {
  const dispatch = useAppDispatch()

  useEffect(() => {
    const handleStorageChange = (event: StorageEvent): void => {
      if (event.key === ACCESS_TOKEN_KEY && event.newValue === null) {
        dispatch(forceLogout())
      }
    }

    window.addEventListener('storage', handleStorageChange)

    return (): void => {
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [dispatch])
}
