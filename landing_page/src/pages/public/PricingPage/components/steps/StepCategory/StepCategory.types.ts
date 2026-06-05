import type { CatalogSubcategory } from '@/api/services/catalog'

export interface StepCategoryProps {
  isLoadingSubcategories?: boolean
  isSubmittingCheckout?: boolean
  onContinue: () => void | Promise<void>
  onSelectProduct: (product: ProductKey) => void
  onSelectSubcategory: (subcategoryId: string) => void
  selectedProduct: ProductKey | null
  selectedSubcategoryId: string | null
  subcategories: CatalogSubcategory[]
  subcategoriesError?: string | null
}

export type ProductKey = 'individual' | 'familyExtended' | 'familyBox'
