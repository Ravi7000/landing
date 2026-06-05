import type { ProductKey } from '../components/steps/StepCategory/StepCategory.types'

/** Maps wizard product selection to catalog API `category` query param. */
export const PRODUCT_TO_CATALOG_CATEGORY: Record<ProductKey, string> = {
  /** Individual + Family extended both use live catalog (`current`) subcategories/packages. */
  individual: 'current',
  familyExtended: 'current',
  familyBox: 'future',
}

const SUBCATEGORY_ICON_BY_NAME: Record<string, string> = {
  general: '/assets/pricing/general_category.png',
  army: '/assets/pricing/army_category.png',
  senior: '/assets/pricing/senior_category.png',
}

export const getSubcategoryIconUrl = (name: string, iconUrl: string | null): string => {
  if (iconUrl !== null && iconUrl.trim() !== '') {
    return iconUrl
  }

  const key = name.trim().toLowerCase()

  return SUBCATEGORY_ICON_BY_NAME[key] ?? SUBCATEGORY_ICON_BY_NAME.general
}
