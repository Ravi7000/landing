import type { ReactNode } from 'react'

export interface HomePageSectionTheme {
  wrapper?: string
  content?: string
  title?: string
  description?: string
}

export interface HomePageSectionProps {
  children: ReactNode
  title?: string
  description?: string
  theme?: HomePageSectionTheme
}
