import { breakpoints, spacing, zIndex } from './tokens'

const generateCssVariables = (): void => {
  const root = document.documentElement

  Object.entries(spacing).forEach(([key, value]) => {
    root.style.setProperty(`--spacing-${key}`, value)
  })

  Object.entries(breakpoints).forEach(([key, value]) => {
    root.style.setProperty(`--breakpoint-${key}`, `${value}px`)
  })

  Object.entries(zIndex).forEach(([key, value]) => {
    root.style.setProperty(`--z-${key}`, value)
  })
}

generateCssVariables()
