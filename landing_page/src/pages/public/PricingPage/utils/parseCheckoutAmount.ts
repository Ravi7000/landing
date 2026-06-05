/** Parses API money fields that may be number, string, or null. */
export const parseCheckoutAmount = (value: string | number | null | undefined): number | null => {
  if (value === null || value === undefined) {
    return null
  }

  const parsed = typeof value === 'number' ? value : Number(value)

  return Number.isFinite(parsed) ? parsed : null
}
