export interface ThrottleState {
  day: string
  count: number
}

export interface UseSubmissionThrottleResult {
  isBlocked: boolean
  remainingAttempts: number
  tryRecordAttempt: () => boolean
}
