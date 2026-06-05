export interface PackageCarouselState {
  canScrollPrev: boolean
  canScrollNext: boolean
  thumbWidthPercent: number
  thumbLeftPercent: number
}

export interface UsePackageCarouselResult extends PackageCarouselState {
  scrollerRef: React.RefObject<HTMLDivElement>
  scrollPrev: () => void
  scrollNext: () => void
  scrollToCardIndex: (index: number, totalCount: number) => void
}
