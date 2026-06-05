import { useCallback, useEffect, useRef, useState } from 'react'

import type { PackageCarouselState, UsePackageCarouselResult } from './usePackageCarousel.types'

export const usePackageCarousel = (enabled: boolean): UsePackageCarouselResult => {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<PackageCarouselState>({
    canScrollPrev: false,
    canScrollNext: false,
    thumbWidthPercent: 100,
    thumbLeftPercent: 0,
  })

  const updateScrollState = useCallback((): void => {
    const scroller = scrollerRef.current

    if (!scroller || !enabled) {
      setState({
        canScrollPrev: false,
        canScrollNext: false,
        thumbWidthPercent: 100,
        thumbLeftPercent: 0,
      })

      return
    }

    const { scrollLeft, scrollWidth, clientWidth } = scroller
    const maxScroll = scrollWidth - clientWidth
    const thumbWidthPercent = scrollWidth > 0 ? (clientWidth / scrollWidth) * 100 : 100
    const thumbTravel = 100 - thumbWidthPercent
    const thumbLeftPercent = maxScroll > 0 ? (scrollLeft / maxScroll) * thumbTravel : 0

    setState({
      canScrollPrev: scrollLeft > 1,
      canScrollNext: scrollLeft < maxScroll - 1,
      thumbWidthPercent,
      thumbLeftPercent,
    })
  }, [enabled])

  const scrollByCard = useCallback((direction: -1 | 1): void => {
    const scroller = scrollerRef.current

    if (!scroller) {
      return
    }

    const firstCard = scroller.querySelector<HTMLElement>('[data-package-card]')

    if (!firstCard) {
      return
    }

    const cardWidth = firstCard.offsetWidth
    const gap = parseFloat(getComputedStyle(scroller).gap) || 24
    scroller.scrollBy({ left: direction * (cardWidth + gap), behavior: 'smooth' })
  }, [])

  const scrollPrev = useCallback((): void => scrollByCard(-1), [scrollByCard])
  const scrollNext = useCallback((): void => scrollByCard(1), [scrollByCard])

  const scrollToCardIndex = useCallback(
    (index: number, totalCount: number): void => {
      const scroller = scrollerRef.current

      if (!scroller || !enabled) {
        return
      }

      if (index <= 0 || index >= totalCount - 1) {
        return
      }

      const cards = scroller.querySelectorAll<HTMLElement>('[data-package-card]')
      const card = cards[index]

      if (!card) {
        return
      }

      const cardCenter = card.offsetLeft + card.offsetWidth / 2
      const scrollerCenter = scroller.clientWidth / 2
      const targetScrollLeft = cardCenter - scrollerCenter
      const maxScroll = scroller.scrollWidth - scroller.clientWidth
      const clampedScrollLeft = Math.max(0, Math.min(targetScrollLeft, maxScroll))

      const previousSnapType = scroller.style.scrollSnapType
      scroller.style.scrollSnapType = 'none'
      scroller.scrollTo({ left: clampedScrollLeft, behavior: 'smooth' })

      const restoreSnap = (): void => {
        scroller.style.scrollSnapType = previousSnapType
      }

      scroller.addEventListener('scrollend', restoreSnap, { once: true })
      window.setTimeout(restoreSnap, 500)
    },
    [enabled]
  )

  useEffect(() => {
    updateScrollState()

    const scroller = scrollerRef.current
    scroller?.addEventListener('scroll', updateScrollState, { passive: true })

    const resizeObserver = scroller !== null && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => updateScrollState()) : null

    if (scroller !== null) {
      resizeObserver?.observe(scroller)
    }

    const handleViewportChange = (): void => updateScrollState()
    window.addEventListener('resize', handleViewportChange)

    return () => {
      scroller?.removeEventListener('scroll', updateScrollState)
      resizeObserver?.disconnect()
      window.removeEventListener('resize', handleViewportChange)
    }
  }, [updateScrollState])

  return {
    scrollerRef,
    scrollPrev,
    scrollNext,
    scrollToCardIndex,
    ...state,
  }
}
