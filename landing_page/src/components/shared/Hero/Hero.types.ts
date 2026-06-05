export interface HeroProps {
  /** The h1 heading displayed over the hero image */
  title: string
  /** Path to the desktop background image */
  backgroundImage: string
  /** Optional path to a mobile-specific background image */
  mobileBackgroundImage?: string
  /** CSS background-position for the hero image (default: 'center') */
  backgroundPosition?: string
}
