import type { PackageMeta } from './packageMetadata.types'

export const PACKAGE_METADATA: Record<string, PackageMeta> = {
  'Basic Plan': {
    packageLabel: 'BASIC PACKAGE',
    offerDescription: 'Payment in advance for 2 years will give you bonus of 2 years.',
    discountBadge: '2 years for FREE!',
    originalPriceLabel: '149/Month',
    sortOrder: 0,
  },
  'Standard Plan': {
    packageLabel: 'STANDARD PACKAGE',
    offerDescription: 'Payment in advance for 2 years will give you bonus of 2 years.',
    discountBadge: '2 years for FREE!',
    originalPriceLabel: '299/Month',
    sortOrder: 1,
  },
  'Premium Plan': {
    packageLabel: 'PREMIUM PACKAGE',
    offerDescription: 'Payment in advance for 2 years will give you bonus of 2 years.',
    discountBadge: '2 years for FREE!',
    originalPriceLabel: '399/Month',
    sortOrder: 2,
  },
  'Platinum Plan': {
    packageLabel: 'PLATINUM PACKAGE',
    offerDescription: 'Payment in advance for 2 years will give you bonus of 2 years.',
    discountBadge: '2 years for FREE!',
    originalPriceLabel: '599/Month',
    sortOrder: 3,
  },
  'Enterprise Plan': {
    packageLabel: 'ENTERPRISE PACKAGE',
    offerDescription: 'Payment in advance for 2 years will give you bonus of 2 years.',
    discountBadge: '2 years for FREE!',
    originalPriceLabel: '999/Month',
    sortOrder: 4,
  },
}

export const getPackageMeta = (name: string): PackageMeta =>
  PACKAGE_METADATA[name] ?? {
    packageLabel: name.toUpperCase(),
    offerDescription: '',
    discountBadge: null,
    originalPriceLabel: null,
    sortOrder: 99,
  }
