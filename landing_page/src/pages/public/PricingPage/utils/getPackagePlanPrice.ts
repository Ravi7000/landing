import type { Package } from '@/api/services/packages'

/** Plan price for the selected catalog duration tier, or first tier as fallback. */
export const getPackagePlanPrice = (pkg: Package | null, durationId: string | null): number => {
  if (pkg === null) {
    return 0
  }

  if (durationId !== null) {
    const tier = pkg.pricing.find((item) => item.durationId === durationId)

    if (tier !== undefined) {
      return Number(tier.price)
    }
  }

  return Number(pkg.pricing[0]?.price ?? 0)
}
