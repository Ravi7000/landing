import type { ReactNode } from 'react'

export interface WizardStepLayoutProps {
  title: string
  subtitle?: string
  children: ReactNode
  className?: string
}
