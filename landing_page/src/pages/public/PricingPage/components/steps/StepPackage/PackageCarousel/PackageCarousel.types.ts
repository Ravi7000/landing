import type { Package } from '@/api/services/packages'

import type { PackageMeta } from '../constants/packageMetadata.types'

export interface PackageCarouselControls {
  scrollerRef: React.RefObject<HTMLDivElement>
  scrollPrev: () => void
  scrollNext: () => void
  scrollToCardIndex: (index: number, totalCount: number) => void
  canScrollPrev: boolean
  canScrollNext: boolean
}

export interface PackageCarouselProps {
  packages: Package[]
  selectedPackageId: string | null
  visiblePackageCount: number
  getMeta: (name: string) => PackageMeta
  onSelect: (pkg: Package) => void
  controls?: PackageCarouselControls
}
