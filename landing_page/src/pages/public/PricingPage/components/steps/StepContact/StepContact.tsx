import { zodResolver } from '@hookform/resolvers/zod'
import { AlertCircle } from 'lucide-react'
import { useEffect, useId, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import { checkContactAvailability, EMAIL_EXISTS_MESSAGE, PHONE_EXISTS_MESSAGE } from '../../../utils/checkContactAvailability'
import { OrderSummary } from '../../shared/OrderSummary'
import { WizardStepLayout } from '../../shared/WizardStepLayout'

import { DEFAULT_PHONE_COUNTRY_CODE } from './constants/contactPhoneCountries'
import { PREFERRED_LANGUAGES } from './constants/preferredLanguages'
import { CountrySpecifyDropdown } from './CountrySpecifyDropdown'
import { DateOfBirthInput } from './DateOfBirthInput'
import { PhoneNumberInput } from './PhoneNumberInput'
import styles from './StepContact.module.scss'
import { contactFormDefaultValues, contactFormSchema } from './StepContact.schema'
import type { ContactFormValues, StepContactProps } from './StepContact.types'

const RequiredFieldLabel = ({ children, htmlFor }: { children: string; htmlFor: string }): JSX.Element => (
  <label className={styles.label} htmlFor={htmlFor}>
    {children}
    <span aria-hidden className={styles.requiredMark}>
      *
    </span>
  </label>
)

const SecureCheckoutIcon = (): JSX.Element => {
  const clipId = useId()

  return (
    <svg aria-hidden className={styles.footerCheck} fill="none" height="21" viewBox="0 0 20 21" width="20" xmlns="http://www.w3.org/2000/svg">
      <g clipPath={`url(#${clipId})`}>
        <path
          d="M17.195 2.31169L9.99938 0.0078125L2.80373 2.31169C2.26158 2.4853 1.78985 2.81952 1.45554 3.26687C1.12123 3.71422 0.941331 4.25195 0.941406 4.80369V10.4999C0.941406 17.0834 9.27474 20.7191 9.63162 20.8704L9.95228 21.0078L10.2856 20.9011C10.6443 20.7856 19.0574 18.0048 19.0574 10.4999V4.80369C19.0574 4.25195 18.8775 3.71422 18.5432 3.26687C18.2089 2.81952 17.7372 2.4853 17.195 2.31169ZM10.4016 12.2403C10.2432 12.3943 10.0548 12.5164 9.84718 12.5994C9.6396 12.6825 9.417 12.7249 9.19231 12.7242H9.16242C8.93316 12.7208 8.70698 12.6725 8.49758 12.5823C8.28818 12.492 8.0999 12.3617 7.94412 12.1992L5.85536 10.0992L7.16242 8.88994L9.19503 10.9374L13.888 6.40406L15.1688 7.64131L10.4016 12.2403Z"
          fill="#2ECC71"
        />
      </g>
      <defs>
        <clipPath id={clipId}>
          <rect fill="white" height="21" width="20" />
        </clipPath>
      </defs>
    </svg>
  )
}

export const StepContact = ({
  selectedPackage,
  summaryAddons,
  mainPlanName,
  billingPeriodSub,
  summaryPricing,
  initialContactDetails = null,
  isSubmittingCheckout = false,
  onContinue,
}: StepContactProps): JSX.Element => {
  const [showAllAddonsInSummary, setShowAllAddonsInSummary] = useState(false)
  const [isCheckingAvailability, setIsCheckingAvailability] = useState(false)

  const {
    register,
    control,
    handleSubmit,
    reset,
    getValues,
    setError,
    clearErrors,
    trigger,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: initialContactDetails?.firstName ?? '',
      lastName: initialContactDetails?.lastName ?? '',
      email: initialContactDetails?.email ?? '',
      dateOfBirth: initialContactDetails?.dateOfBirth ?? '',
      phoneCountryCode: initialContactDetails?.phoneCountryCode ?? contactFormDefaultValues.phoneCountryCode,
      phone: initialContactDetails?.phone ?? '',
      preferredLanguage: initialContactDetails?.preferredLanguage ?? contactFormDefaultValues.preferredLanguage,
      countryToSpecify: initialContactDetails?.countryToSpecify ?? contactFormDefaultValues.countryToSpecify,
      address: initialContactDetails?.address ?? '',
      message: initialContactDetails?.message ?? '',
    },
    mode: 'onChange',
    reValidateMode: 'onChange',
  })

  useEffect(() => {
    if (initialContactDetails === null) {
      return
    }

    reset({
      firstName: initialContactDetails.firstName,
      lastName: initialContactDetails.lastName,
      email: initialContactDetails.email,
      dateOfBirth: initialContactDetails.dateOfBirth ?? '',
      phoneCountryCode: initialContactDetails.phoneCountryCode ?? DEFAULT_PHONE_COUNTRY_CODE,
      phone: initialContactDetails.phone ?? '',
      preferredLanguage: initialContactDetails.preferredLanguage ?? contactFormDefaultValues.preferredLanguage,
      countryToSpecify: initialContactDetails.countryToSpecify ?? '',
      address: initialContactDetails.address ?? '',
      message: initialContactDetails.message ?? '',
    })
  }, [initialContactDetails, reset])

  const { formatAmount, isTotalLoading, mainPlanPrice, total } = summaryPricing

  const canToggleAddonsSummary = summaryAddons.length > 1

  useEffect(() => {
    if (!canToggleAddonsSummary) {
      setShowAllAddonsInSummary(false)
    }
  }, [canToggleAddonsSummary])

  const applyAvailabilityResult = (result: { ok: boolean; emailTaken: boolean; phoneTaken: boolean }): boolean => {
    if (result.emailTaken) {
      setError('email', { type: 'availability', message: EMAIL_EXISTS_MESSAGE })
    } else {
      clearErrors('email')
    }

    if (result.phoneTaken) {
      setError('phone', { type: 'availability', message: PHONE_EXISTS_MESSAGE })
    } else {
      clearErrors('phone')
    }

    return result.ok
  }

  const verifyAvailabilityIfReady = async (): Promise<void> => {
    const emailValid = await trigger('email')
    const phoneValid = await trigger('phone')

    if (!emailValid || !phoneValid) {
      return
    }

    setIsCheckingAvailability(true)

    try {
      const result = await checkContactAvailability(getValues('email'), getValues('phoneCountryCode'), getValues('phone'))
      applyAvailabilityResult(result)
    } catch {
      setError('email', { type: 'availability', message: 'Unable to verify availability. Please try again.' })
    } finally {
      setIsCheckingAvailability(false)
    }
  }

  const emailField = register('email', {
    onBlur: () => {
      void verifyAvailabilityIfReady()
    },
  })

  const onSubmit = async (values: ContactFormValues): Promise<void> => {
    setIsCheckingAvailability(true)

    try {
      const result = await checkContactAvailability(values.email, values.phoneCountryCode, values.phone)

      if (!applyAvailabilityResult(result)) {
        return
      }

      void onContinue(values)
    } catch {
      setError('email', { type: 'availability', message: 'Unable to verify availability. Please try again.' })
    } finally {
      setIsCheckingAvailability(false)
    }
  }

  return (
    <WizardStepLayout className={styles.wideLayout} subtitle="Please share your basic contact details." title="Help us Get in Touch with You">
      <div className={styles.layout}>
        <form noValidate className={styles.formCard} id="pricing-contact-form" onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.formGrid}>
            <div className={styles.field}>
              <RequiredFieldLabel htmlFor="firstName">First Name</RequiredFieldLabel>
              <input
                aria-required
                aria-invalid={errors.firstName !== undefined}
                className={`${styles.input} ${errors.firstName !== undefined ? styles.inputError : ''}`}
                id="firstName"
                placeholder="Enter your first name"
                type="text"
                {...register('firstName')}
              />
              {errors.firstName !== undefined && <span className={styles.errorText}>{errors.firstName.message}</span>}
            </div>

            <div className={styles.field}>
              <RequiredFieldLabel htmlFor="lastName">Last Name</RequiredFieldLabel>
              <input
                aria-required
                aria-invalid={errors.lastName !== undefined}
                className={`${styles.input} ${errors.lastName !== undefined ? styles.inputError : ''}`}
                id="lastName"
                placeholder="Enter your last name"
                type="text"
                {...register('lastName')}
              />
              {errors.lastName !== undefined && <span className={styles.errorText}>{errors.lastName.message}</span>}
            </div>

            <div className={styles.field}>
              <RequiredFieldLabel htmlFor="email">Email</RequiredFieldLabel>
              <input
                aria-required
                aria-invalid={errors.email !== undefined}
                autoComplete="email"
                className={`${styles.input} ${errors.email !== undefined ? styles.inputError : ''}`}
                id="email"
                inputMode="email"
                placeholder="Enter your email"
                type="text"
                {...emailField}
              />
              {errors.email !== undefined && (
                <span className={styles.errorText} role="alert">
                  <AlertCircle aria-hidden size={14} strokeWidth={2} />
                  {errors.email.message}
                </span>
              )}
            </div>

            <div className={styles.field}>
              <RequiredFieldLabel htmlFor="dateOfBirth">Date of birth</RequiredFieldLabel>
              <Controller
                control={control}
                name="dateOfBirth"
                render={({ field }) => (
                  <DateOfBirthInput
                    hasError={errors.dateOfBirth !== undefined}
                    id="dateOfBirth"
                    value={field.value ?? ''}
                    onBlur={field.onBlur}
                    onChange={field.onChange}
                  />
                )}
              />
              {errors.dateOfBirth !== undefined && <span className={styles.errorText}>{errors.dateOfBirth.message}</span>}
            </div>

            <div className={styles.field}>
              <RequiredFieldLabel htmlFor="phone">Phone Number</RequiredFieldLabel>
              <Controller
                control={control}
                name="phone"
                render={({ field: phoneNumberField }) => (
                  <Controller
                    control={control}
                    name="phoneCountryCode"
                    render={({ field: countryField }) => (
                      <PhoneNumberInput
                        countryCode={countryField.value}
                        hasError={errors.phone !== undefined}
                        id="phone"
                        phone={phoneNumberField.value}
                        onBlur={() => {
                          phoneNumberField.onBlur()
                          void verifyAvailabilityIfReady()
                        }}
                        onCountryCodeChange={countryField.onChange}
                        onPhoneChange={phoneNumberField.onChange}
                      />
                    )}
                  />
                )}
              />
              {errors.phone !== undefined && <span className={styles.errorText}>{errors.phone.message}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="preferredLanguage">
                Preferred Language
              </label>
              <select
                className={`${styles.select} ${errors.preferredLanguage !== undefined ? styles.inputError : ''}`}
                id="preferredLanguage"
                {...register('preferredLanguage')}
              >
                {PREFERRED_LANGUAGES.map((language) => (
                  <option key={language.value} value={language.value}>
                    {language.label}
                  </option>
                ))}
              </select>
              {errors.preferredLanguage !== undefined && <span className={styles.errorText}>{errors.preferredLanguage.message}</span>}
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="countryToSpecify">
                Country To Specify
              </label>
              <Controller
                control={control}
                name="countryToSpecify"
                render={({ field }) => <CountrySpecifyDropdown id="countryToSpecify" value={field.value} onChange={field.onChange} />}
              />
            </div>

            <div className={styles.field}>
              <RequiredFieldLabel htmlFor="address">Address</RequiredFieldLabel>
              <input
                aria-required
                aria-invalid={errors.address !== undefined}
                autoComplete="street-address"
                className={`${styles.input} ${errors.address !== undefined ? styles.inputError : ''}`}
                id="address"
                placeholder="Enter your address"
                type="text"
                {...register('address')}
              />
              {errors.address !== undefined && <span className={styles.errorText}>{errors.address.message}</span>}
            </div>

            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label className={styles.label} htmlFor="message">
                Messages
              </label>
              <textarea className={styles.textarea} id="message" placeholder="Write your message" {...register('message')} />
            </div>
          </div>

          <div className={styles.formFooter}>
            <SecureCheckoutIcon />
            <span>Secure checkout | No spam | 24/7 support</span>
          </div>
        </form>

        <OrderSummary
          showChevrons
          addons={summaryAddons}
          addonsToggle={
            canToggleAddonsSummary
              ? {
                  expanded: showAllAddonsInSummary,
                  onToggle: () => setShowAllAddonsInSummary((prev) => !prev),
                  visible: true,
                }
              : undefined
          }
          addonsVisibility="if-any"
          billingPeriodSub={billingPeriodSub}
          continueButton={{
            disabled: isSubmittingCheckout || isCheckingAvailability,
            form: 'pricing-contact-form',
            label: 'Continue',
            type: 'submit',
          }}
          formatAmount={formatAmount}
          isTotalLoading={isTotalLoading}
          mainPlanName={mainPlanName}
          mainPlanPrice={mainPlanPrice}
          selectedPackage={selectedPackage}
          total={total}
        />
      </div>
    </WizardStepLayout>
  )
}
