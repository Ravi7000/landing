import type { ThrottleState } from './types'

const STORAGE_PREFIX = 'submission-throttle:'

function getLocalDayKey(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function createEmptyState(day: string): ThrottleState {
  return { day, count: 0 }
}

export function getThrottleStorageKey(key: string): string {
  return `${STORAGE_PREFIX}${key}`
}

export function readThrottleState(storageKey: string): ThrottleState {
  const today = getLocalDayKey()
  const raw = localStorage.getItem(storageKey)

  if (!raw) {
    return createEmptyState(today)
  }

  try {
    const parsed = JSON.parse(raw) as ThrottleState

    if (parsed.day !== today || typeof parsed.count !== 'number') {
      return createEmptyState(today)
    }

    return parsed
  } catch {
    return createEmptyState(today)
  }
}

export function writeThrottleState(storageKey: string, state: ThrottleState): void {
  localStorage.setItem(storageKey, JSON.stringify(state))
}
