/** Google Analytics 4 measurement ID from env only — no fallback (avoids polluting prod data in local builds). */
export const getGaMeasurementId = (): string | undefined => {
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim()

  return id !== undefined && id.length > 0 ? id : undefined
}
