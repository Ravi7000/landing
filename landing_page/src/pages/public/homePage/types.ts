export interface RelationshipCard {
  number: string
  title: string
  body: string
}

export interface HowItWorksStep {
  number: string
  title: string
  description: string
}

export interface PricingBullet {
  text: string
  disabled?: boolean
}

export interface PricingPlan {
  plan: string
  price: string
  period: string
  tagline: string
  bullets: PricingBullet[]
  cta: string
  highlighted: boolean
  badge: string
}

export interface Testimonial {
  quote: string
  authorName: string
  authorRole: string
  avatar: string
}

export interface FooterFeature {
  label: string
  icon: string
}

export interface FooterColumn {
  title: string
  items: string[]
}
