import type { ReactNode } from 'react'

export interface PublicLayoutProps {
  /** The h1 heading shown in the hero banner */
  heroTitle: string
  /** Desktop hero background image path */
  heroImage: string
  /** Optional mobile hero background image path */
  heroMobileImage?: string
  /** Optional CSS background-position for the hero image (e.g. 'center 25%') */
  heroBackgroundPosition?: string
  /** The h2 heading in the intro section below the hero */
  introTitle: string
  /** Paragraph text below the intro heading */
  introDescription: string
  /** Page-specific content */
  children: ReactNode
}
