import type { Addon } from '../components/steps/StepAddons/StepAddons.types'

export interface UsePackageAddonsResult {
  addons: Addon[]
  isLoading: boolean
  error: string | null
}
