import type { z } from 'zod'

import type { loginSchema } from './loginSchema'

/** Location state passed to ResetPasswordPage (e.g. from ForgotPasswordPage). */
export interface ResetPasswordLocationState {
  email?: string
}

export type LoginFormValues = z.infer<typeof loginSchema>

export interface LoginFormProps {
  variant: 'desktop' | 'mobile'
  onLogin: (data: LoginFormValues) => Promise<void>
  isLoading: boolean
}
