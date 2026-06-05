import type { QueueEntry } from './types'

let isRefreshing = false
const queue: QueueEntry[] = []

export const refreshQueue = {
  get isRefreshing(): boolean {
    return isRefreshing
  },

  setRefreshing(value: boolean): void {
    isRefreshing = value
  },

  enqueue(): Promise<string> {
    return new Promise<string>((resolve, reject) => {
      queue.push({ resolve, reject })
    })
  },

  resolveAll(token: string): void {
    queue.forEach((entry) => entry.resolve(token))
    queue.length = 0
  },

  rejectAll(error: unknown): void {
    queue.forEach((entry) => entry.reject(error))
    queue.length = 0
  },
}
