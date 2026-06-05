import type { ContactFormValues } from '../components/steps/StepContact/StepContact.types'
import type { PaymentMethodId } from '../components/steps/StepPayment/StepPayment.types'

export interface PricingContinueExtras {
  contact?: ContactFormValues
  paymentEmail?: string
  paymentMethod?: PaymentMethodId
}
