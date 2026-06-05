import { useEffect, type RefObject } from 'react'

export const useClickOutside = (ref: RefObject<HTMLElement | null>, onOutside: () => void): void => {
  useEffect(() => {
    const handleOutside = (event: MouseEvent | TouchEvent): void => {
      const target = event.target

      if (!(target instanceof Node) || ref.current === null || ref.current.contains(target)) {
        return
      }

      onOutside()
    }

    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('touchstart', handleOutside)

    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('touchstart', handleOutside)
    }
  }, [onOutside, ref])
}
