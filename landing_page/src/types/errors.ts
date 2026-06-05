/**
 * API error shape and helpers for typed error handling.
 * Use getErrorMessage(error) instead of (error as any)?.message.
 */

export interface ApiErrorResponse {
  response?: {
    data?: { message?: string; error?: string }
    status?: number
  }
  message?: string
}

/**
 * Type guard for Error instances.
 */
export function isError(value: unknown): value is Error {
  return value instanceof Error
}

/**
 * Error that preserves API response (e.g. for axios).
 */
export interface ErrorWithResponse extends Error {
  response?: ApiErrorResponse['response']
}

/**
 * Extract a user-facing message from an unknown catch value.
 * Prefers API response message, then Error.message, then fallback.
 */
export function getErrorMessage(error: unknown, fallback = 'Something went wrong'): string {
  if (typeof error === 'string' && error.length > 0) {
    return error
  }

  if (error && typeof error === 'object' && 'response' in error) {
    const apiError = error as ApiErrorResponse
    const msg = apiError.response?.data?.message ?? apiError.response?.data?.error

    if (typeof msg === 'string' && msg.length > 0) {
      return msg
    }
  }

  if (isError(error)) {
    return error.message || fallback
  }

  if (error && typeof error === 'object' && 'message' in error) {
    const msg = (error as { message: unknown }).message

    if (typeof msg === 'string' && msg.length > 0) {
      return msg
    }
  }

  return fallback
}
