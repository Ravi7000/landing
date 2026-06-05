import type { ReactNode } from 'react'

export interface WizardStepLayoutProps {
  title: string
  subtitle?: string
  children: ReactNode
  /** When provided, renders a two-column grid: children on the left, summary on the right. */
  summary?: ReactNode
  className?: string
}
