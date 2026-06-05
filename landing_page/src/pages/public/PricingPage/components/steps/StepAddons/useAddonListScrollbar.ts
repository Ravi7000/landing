import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type RefObject } from 'react'

export const ADDON_LIST_SCROLLBAR_THUMB_HEIGHT = 75

export const useAddonListScrollbar = (
  contentKey: number
): {
  scrollRef: RefObject<HTMLDivElement>
  showScrollbar: boolean
  thumbOffset: number
  onScroll: () => void
  onThumbPointerDown: (event: ReactPointerEvent<HTMLDivElement>) => void
} => {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [showScrollbar, setShowScrollbar] = useState(false)
  const [thumbOffset, setThumbOffset] = useState(0)
  const dragStateRef = useRef<{ pointerId: number; startThumbOffset: number; startPointerY: number } | null>(null)

  const updateThumb = useCallback((): void => {
    const element = scrollRef.current

    if (element === null) {
      return
    }

    const { clientHeight, scrollHeight, scrollTop } = element
    const canScroll = scrollHeight > clientHeight + 1

    setShowScrollbar(canScroll)

    if (!canScroll) {
      setThumbOffset(0)

      return
    }

    const maxThumbOffset = Math.max(0, clientHeight - ADDON_LIST_SCROLLBAR_THUMB_HEIGHT)
    const scrollRange = scrollHeight - clientHeight
    const ratio = scrollRange > 0 ? scrollTop / scrollRange : 0

    setThumbOffset(ratio * maxThumbOffset)
  }, [])

  useEffect(() => {
    updateThumb()

    const element = scrollRef.current

    if (element === null) {
      return
    }

    const resizeObserver = new ResizeObserver(() => {
      updateThumb()
    })

    resizeObserver.observe(element)

    return () => {
      resizeObserver.disconnect()
    }
  }, [contentKey, updateThumb])

  const onThumbPointerDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>): void => {
      const scrollElement = scrollRef.current

      if (scrollElement === null) {
        return
      }

      event.preventDefault()
      event.currentTarget.setPointerCapture(event.pointerId)

      dragStateRef.current = {
        pointerId: event.pointerId,
        startPointerY: event.clientY,
        startThumbOffset: thumbOffset,
      }

      const onPointerMove = (moveEvent: PointerEvent): void => {
        const dragState = dragStateRef.current

        if (dragState === null || moveEvent.pointerId !== dragState.pointerId) {
          return
        }

        const { clientHeight, scrollHeight } = scrollElement
        const maxThumbOffset = Math.max(0, clientHeight - ADDON_LIST_SCROLLBAR_THUMB_HEIGHT)
        const deltaY = moveEvent.clientY - dragState.startPointerY
        const nextThumbOffset = Math.min(maxThumbOffset, Math.max(0, dragState.startThumbOffset + deltaY))
        const scrollRange = scrollHeight - clientHeight
        const ratio = maxThumbOffset > 0 ? nextThumbOffset / maxThumbOffset : 0

        scrollElement.scrollTop = ratio * scrollRange
      }

      const onPointerUp = (upEvent: PointerEvent): void => {
        const dragState = dragStateRef.current

        if (dragState === null || upEvent.pointerId !== dragState.pointerId) {
          return
        }

        dragStateRef.current = null
        window.removeEventListener('pointermove', onPointerMove)
        window.removeEventListener('pointerup', onPointerUp)
        window.removeEventListener('pointercancel', onPointerUp)
      }

      window.addEventListener('pointermove', onPointerMove)
      window.addEventListener('pointerup', onPointerUp)
      window.addEventListener('pointercancel', onPointerUp)
    },
    [thumbOffset]
  )

  return {
    onScroll: updateThumb,
    onThumbPointerDown,
    scrollRef,
    showScrollbar,
    thumbOffset,
  }
}
