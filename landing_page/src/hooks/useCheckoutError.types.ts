export interface UseCheckoutErrorReturn {
  checkoutError: string | null
  checkoutPatchError: string | null
  isCheckoutError: boolean
  setCheckoutError: (error: string | null) => void
  setCheckoutPatchError: (error: string | null) => void
  clearAllErrors: () => void
  clearCheckoutError: () => void
  clearCheckoutPatchError: () => void
  resetErrors: () => void
}
