import type { FooterColumn, FooterFeature, HowItWorksStep, PricingPlan, RelationshipCard, Testimonial } from './types'

export const ASSET_BASE = '/assets/homePage'

export const RELATIONSHIP_CARDS: RelationshipCard[] = [
  {
    number: '01',
    title: 'Plan Future Surprises',
    body: 'Schedule meaningful messages for birthdays, anniversaries, and special occasions.',
  },
  {
    number: '02',
    title: 'Preserve Family Memories',
    body: 'Capture the stories, voice, and emotions of your loved ones so they can be remembered forever.',
  },
  {
    number: '03',
    title: 'Be There Anytime',
    body: 'Share your thoughts, advice, and answers in advance so your loved ones can hear them whenever they need.',
  },
]

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  { number: '1', title: 'Share Your Stories', description: 'Record your voice, experiences, and personality' },
  { number: '2', title: 'AI Learns You', description: 'Technology captures your unique essence.' },
  { number: '3', title: 'Connect People', description: 'Invite others to your digital presence.' },
  { number: '4', title: 'Always Available', description: 'Be there for every important moment.' },
]

export const PRICING_PLANS: PricingPlan[] = [
  {
    plan: 'Starter',
    price: '$29',
    period: '$58/month',
    tagline: 'Perfect for getting started',
    bullets: [
      { text: 'Basic AI avatar creation.' },
      { text: '50 future messages.' },
      { text: 'Voice recording (2 hours).' },
      { text: '1 loved one access.' },
      { text: 'Email support.' },
      { text: 'Video calls.', disabled: true },
      { text: 'Advanced personality AI.', disabled: true },
      { text: 'Special occasions.', disabled: true },
    ],
    cta: 'Start Your Legacy',
    highlighted: false,
    badge: '50%OFF',
  },
  {
    plan: 'Circle',
    price: '$59',
    period: '$118/month',
    tagline: 'For your inner circle.',
    bullets: [
      { text: 'Advanced AI avatar.' },
      { text: 'Unlimited messages.' },
      { text: 'Voice recording (10 hours).' },
      { text: 'Up to 5 loved ones.' },
      { text: 'Video calls (30/month).' },
      { text: 'Special occasions reminders.' },
      { text: 'Priority support.' },
      { text: 'Personality learning AI.' },
    ],
    cta: 'Start Your Legacy',
    highlighted: true,
    badge: '50%OFF',
  },
  {
    plan: 'Premium',
    price: '$99',
    period: '$58/month',
    tagline: 'For larger families.',
    bullets: [
      { text: 'Premium AI avatar.' },
      { text: 'Unlimited everything.' },
      { text: 'Voice recording (unlimited).' },
      { text: 'Up to 15 connections.' },
      { text: 'Unlimited video calls.' },
      { text: 'First month for free.' },
      { text: 'Advanced emotions AI.' },
      { text: 'Custom voice training.' },
    ],
    cta: 'Start Your Legacy',
    highlighted: false,
    badge: '50%OFF',
  },
  {
    plan: 'Starter',
    price: '$29',
    period: '$58/month',
    tagline: 'Perfect for getting started',
    bullets: [
      { text: 'Enterprise AI platform.' },
      { text: 'Unlimited everything.' },
      { text: 'Multi-language support.' },
      { text: 'API access.' },
      { text: 'Unlimited connections.' },
      { text: 'Custom integrations.' },
      { text: 'Dedicated account manager.' },
      { text: 'SLA & enterprise support.' },
    ],
    cta: 'Start Your Legacy',
    highlighted: false,
    badge: '50%OFF',
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Universe Dynamics gave me peace of mind knowing I can be there for everyone I care about my kids, my best friends, my mentees. The technology is incredible and setup was surprisingly easy.',
    authorName: 'Sarah Mitchell',
    authorRole: 'Teacher & Mother, California.',
    avatar: `${ASSET_BASE}/testimonial-sarah.png`,
  },
  {
    quote:
      'My friends and family can still get my advice and encouragement whenever they need it. This technology has brought so much comfort and connection to everyone I love.',
    authorName: 'Michael Johnson',
    authorRole: 'Mentor & Father, Texas.',
    avatar: `${ASSET_BASE}/testimonial-michael.png`,
  },
  {
    quote:
      'Universe Dynamics gave me peace of mind knowing I can be there for everyone I care about my kids, my best friends, my mentees. The technology is incredible and setup was surprisingly easy.',
    authorName: 'Lisa Wang',
    authorRole: 'Leader & Connector, New York.',
    avatar: `${ASSET_BASE}/testimonial-lisa.png`,
  },
]

export const FOOTER_FEATURES: FooterFeature[] = [
  { label: 'Avatar with your voice', icon: `${ASSET_BASE}/footer-feat-voice.png` },
  { label: 'Future messages', icon: `${ASSET_BASE}/footer-feat-future-msgs.png` },
  { label: 'AI video calls', icon: `${ASSET_BASE}/footer-feat-video-calls.png` },
  { label: 'Personality learning', icon: `${ASSET_BASE}/footer-feat-personality.png` },
  { label: 'Emotional intelligence', icon: `${ASSET_BASE}/footer-feat-emotional.png` },
  { label: 'Secure storage', icon: `${ASSET_BASE}/footer-feat-secure.png` },
]

export const FOOTER_COLUMNS: FooterColumn[] = [
  { title: 'Quick  Links', items: ['Home', 'How It Works', 'About Us', 'Pricing'] },
  { title: 'Support', items: ['FAQ', 'Contact', 'Privacy', 'Terms', 'Security'] },
]

export const FOOTER_BRAND_DESCRIPTION =
  "We are pioneers in the field of human personality preservation technology. Our advanced AI system allows you to create digital avatars that preserve your unique personality, voice and wisdom forever. This isn't science fiction it's the future available to your family today."

export const FOOTER_COPYRIGHT = '2025 Universe Dynamics. All rights reserved. The world’s first digital preservation technology.'
