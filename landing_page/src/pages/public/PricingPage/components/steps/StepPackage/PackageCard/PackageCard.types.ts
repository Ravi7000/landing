import type { Package } from '@/api/services/packages'

import type { PackageMeta } from '../constants/packageMetadata.types'

export interface PackageCardProps {
  pkg: Package
  meta: PackageMeta
  isSelected: boolean
  selectedDurationId?: string | null
  onSelect: () => void
}
