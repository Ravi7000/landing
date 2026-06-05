import { useEffect, type RefObject } from 'react'

/**
 * Custom hook to handle click outside events for dropdowns, modals, etc.
 * Automatically adds/removes event listeners and calls callback when user clicks outside.
 *
 * @param ref - React ref attached to the element to detect clicks outside of
 * @param callback - Function to call when click outside is detected
 * @param enabled - Optional flag to enable/disable the hook (default: true)
 */
export const useClickOutside = (ref: RefObject<HTMLElement>, callback: () => void, enabled = true): void => {
  useEffect(() => {
    if (!enabled) {
      return
    }

    const handleClickOutside = (event: MouseEvent): void => {
      // Check if ref exists and clicked target is outside the ref element
      if (ref.current && !ref.current.contains(event.target as Node)) {
        callback()
      }
    }

    // Use mousedown for better UX (triggers before click)
    document.addEventListener('mousedown', handleClickOutside)

    // Cleanup listener on unmount or dependency change
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [ref, callback, enabled])
}
