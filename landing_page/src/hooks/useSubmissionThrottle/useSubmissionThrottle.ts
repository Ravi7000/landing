import { useCallback, useState } from 'react'

import { getThrottleStorageKey, readThrottleState, writeThrottleState } from './storage'
import type { ThrottleState, UseSubmissionThrottleResult } from './types'

export const SUBMISSION_THROTTLE_MAX_ATTEMPTS_PER_DAY = 5

export function useSubmissionThrottle(key: string, maxAttempts = SUBMISSION_THROTTLE_MAX_ATTEMPTS_PER_DAY): UseSubmissionThrottleResult {
  const storageKey = getThrottleStorageKey(key)

  const [state, setState] = useState(() => readThrottleState(storageKey))

  const isBlocked = state.count >= maxAttempts
  const remainingAttempts = Math.max(0, maxAttempts - state.count)

  const tryRecordAttempt = useCallback((): boolean => {
    const current = readThrottleState(storageKey)

    if (current.count >= maxAttempts) {
      setState(current)

      return false
    }

    const next: ThrottleState = {
      day: current.day,
      count: current.count + 1,
    }

    writeThrottleState(storageKey, next)
    setState(next)

    return true
  }, [maxAttempts, storageKey])

  return {
    isBlocked,
    remainingAttempts,
    tryRecordAttempt,
  }
}
