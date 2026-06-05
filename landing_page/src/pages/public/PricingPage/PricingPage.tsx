import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { getCatalogPackages } from '@/api/services/catalog'
import type { CatalogDuration } from '@/api/services/catalog'
import { createCheckoutSession, getCheckoutSession, updateCheckoutSession } from '@/api/services/checkout'
import type { CheckoutSessionDetails } from '@/api/services/checkout.types'
import type { Package } from '@/api/services/packages'
import { Footer } from '@/components/shared'
import { useAsyncData } from '@/hooks/useAsyncData'
import { useCheckoutError } from '@/hooks/useCheckoutError'

import { PreLaunchBanner } from './components/PreLaunchBanner/PreLaunchBanner'
import { PricingHeader } from './components/PricingHeader/PricingHeader'
import { StepProgress } from './components/StepProgress/StepProgress'
import { StepAddons } from './components/steps/StepAddons/StepAddons'
import type { SelectedAddonIds } from './components/steps/StepAddons/StepAddons.types'
import { StepCategory } from './components/steps/StepCategory/StepCategory'
import type { ProductKey } from './components/steps/StepCategory/StepCategory.types'
import { StepContact } from './components/steps/StepContact/StepContact'
import type { ContactFormValues } from './components/steps/StepContact/StepContact.types'
import { StepPackage } from './components/steps/StepPackage/StepPackage'
import type { BillingType } from './components/steps/StepPackage/StepPackage.types'
import { StepPayment } from './components/steps/StepPayment/StepPayment'
import type { PaymentMethodId } from './components/steps/StepPayment/StepPayment.types'
import { useCatalogSubcategories } from './hooks/useCatalogSubcategories'
import { usePackageAddons } from './hooks/usePackageAddons'
import styles from './PricingPage.module.scss'
import type { CheckoutSummaryPricing } from './types/checkoutSummaryPricing'
import type { PricingContinueExtras } from './types/pricingContinueExtras'
import type { StepConfig, StepComponentType, PricingPageContext } from './types/stepConfig.types'
import type { SyncCheckoutOptions } from './types/syncCheckoutOptions'
import { bootstrapPricingWizardFromStorage } from './utils/bootstrapPricingWizardFromStorage'
import { buildCheckoutPatchPayload } from './utils/buildCheckoutPatchPayload'
import { toCreateCheckoutRequest } from './utils/buildCreateCheckoutRequest'
import { buildSummaryAddonsForOrder } from './utils/buildSummaryAddonsForOrder'
import { PRODUCT_TO_CATALOG_CATEGORY } from './utils/catalogProductMap'
import {
  clearStoredCheckoutSession,
  persistCheckoutDetails,
  persistCheckoutSession,
  readStoredCheckoutDetails,
  readStoredCheckoutSession,
} from './utils/checkoutSessionStorage'
import { findCatalogDuration, findDurationInPackage } from './utils/findCatalogDuration'
import { formatPlanAmount } from './utils/formatPlanAmount'
import { formatPlanBillingPeriodLabel } from './utils/formatPlanBillingPeriodLabel'
import { getPackagePlanPrice } from './utils/getPackagePlanPrice'
import { mapCatalogPackageToPackage, sortCatalogPackages } from './utils/mapCatalogPackage'
import { parseCheckoutAmount } from './utils/parseCheckoutAmount'
import { persistWizardDraft, readWizardDraft } from './utils/pricingWizardStorage'
import {
  addonIdsToSelectedAddonIds,
  buildInitialWizardStateFromStorage,
  getPlanNameFromPlanSnapshot,
  getResumeWizardStepFromStorage,
  getStoredPackageId,
} from './utils/restoreWizardFromCheckout'

const TOTAL_STEPS = 5

const wizardBootstrap = bootstrapPricingWizardFromStorage()

// Step configurations - Open/Closed compliant approach
const STEP_CONFIGS: Record<number, StepConfig> = {
  0: {
    component: StepCategory as unknown as StepComponentType,
    getProps: (context) => ({
      isLoadingSubcategories: context.isLoadingSubcategories,
      isSubmittingCheckout: context.isUpdatingCheckout,
      selectedProduct: context.selectedProduct,
      selectedSubcategoryId: context.selectedSubcategoryId,
      subcategories: context.subcategories,
      subcategoriesError: context.subcategoriesError,
      onContinue: context.handleContinue,
      onSelectProduct: context.handleSelectProduct,
      onSelectSubcategory: context.handleSelectSubcategory,
    }),
  },
  1: {
    component: StepPackage as unknown as StepComponentType,
    getProps: (context) => ({
      billingPeriodSub: context.billingPeriodSub,
      billingType: context.billingType,
      catalogDurations: context.catalogDurations,
      checkoutError: context.checkoutError ?? context.checkoutPatchError,
      checkoutToken: context.checkoutToken,
      isCreatingCheckout: context.isCreatingCheckout,
      isLoadingPackages: context.isLoadingCatalogPackages,
      isSubmittingCheckout: context.isUpdatingCheckout,
      packages: context.catalogPackages,
      packagesError: context.catalogPackagesError,
      selectedDurationId: context.selectedDurationId,
      selectedPackage: context.selectedPackage,
      summaryPricing: context.summaryPricing,
      onBillingTypeChange: context.handleBillingTypeChange,
      onContinue: context.handleContinue,
      onDurationChange: context.handleDurationChange,
      onSelectPackage: context.handleSelectPackage,
    }),
  },
  2: {
    component: StepAddons as unknown as StepComponentType,
    getProps: (context) => ({
      addonsError: context.addonsError,
      billingPeriodSub: context.billingPeriodSub,
      isLoadingAddons: context.isLoadingAddons,
      isSubmittingCheckout: context.isUpdatingCheckout,
      packageAddons: context.packageAddons,
      selectedAddonIds: context.selectedAddonIds,
      selectedPackage: context.effectiveSelectedPackage,
      summaryPricing: context.summaryPricing,
      onContinue: context.handleContinue,
      onToggleAddon: context.handleToggleAddon,
    }),
  },
  3: {
    component: StepContact as unknown as StepComponentType,
    getProps: (context) => ({
      billingPeriodSub: context.billingPeriodSub,
      initialContactDetails: context.contactDetails,
      isSubmittingCheckout: context.isUpdatingCheckout,
      mainPlanName: context.mainPlanName,
      selectedPackage: context.effectiveSelectedPackage,
      summaryAddons: context.orderSummaryAddons,
      summaryPricing: context.summaryPricing,
      onContinue: (contact: ContactFormValues) => context.handleContinue({ contact }),
    }),
  },
  4: {
    component: StepPayment as unknown as StepComponentType,
    getProps: (context) => ({
      billingPeriodSub: context.billingPeriodSub,
      isSubmittingCheckout: context.isUpdatingCheckout,
      mainPlanName: context.mainPlanName,
      selectedPackage: context.effectiveSelectedPackage,
      summaryAddons: context.orderSummaryAddons,
      summaryPricing: context.summaryPricing,
      onEditAddons: () => {
        context.setCurrentStep(2)
        context.saveWizardDraft(2)
      },
      onEditPlan: () => {
        context.setCurrentStep(1)
        context.saveWizardDraft(1)
      },
      onPay: context.handlePay,
    }),
  },
}

export const PricingPage = (): JSX.Element => {
  const { i18n, t } = useTranslation()
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedProduct, setSelectedProduct] = useState<ProductKey | null>(null)
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState<string | null>(null)
  const [catalogPackagesError, setCatalogPackagesError] = useState<string | null>(null)
  const [contactDetails, setContactDetails] = useState<ContactFormValues | null>(null)
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null)
  const [selectedAddonIds, setSelectedAddonIds] = useState<SelectedAddonIds>({})
  const [billingType, setBillingType] = useState<BillingType>('oneTime')
  const [catalogDurations, setCatalogDurations] = useState<CatalogDuration[]>([])
  const [catalogPackages, setCatalogPackages] = useState<Package[]>([])
  const [selectedDurationId, setSelectedDurationId] = useState<string | null>(null)
  const [checkoutToken, setCheckoutToken] = useState<string | null>(() => wizardBootstrap.checkoutToken)
  const [checkoutApiTotal, setCheckoutApiTotal] = useState<number | null>(() => wizardBootstrap.checkoutApiTotal)
  const [checkoutApiCurrency, setCheckoutApiCurrency] = useState<string | null>(() => wizardBootstrap.checkoutApiCurrency)
  const [isCreatingCheckout, setIsCreatingCheckout] = useState(false)
  const [isUpdatingCheckout, setIsUpdatingCheckout] = useState(false)

  const { checkoutError, checkoutPatchError, setCheckoutError, setCheckoutPatchError, clearAllErrors: clearAllCheckoutErrors } = useCheckoutError()
  const catalogCategory = useMemo(() => (selectedProduct !== null ? PRODUCT_TO_CATALOG_CATEGORY[selectedProduct] : null), [selectedProduct])

  const { error: subcategoriesError, isLoading: isLoadingSubcategories, subcategories } = useCatalogSubcategories(catalogCategory)

  const isCatalogFetchEnabled = catalogCategory !== null && selectedSubcategoryId !== null

  const {
    data: catalogPackagesResult,
    isLoading: isLoadingCatalogPackages,
    error: catalogPackagesFetchError,
  } = useAsyncData(
    () =>
      getCatalogPackages({
        category: catalogCategory!,
        subcategory: selectedSubcategoryId!,
      }),
    [catalogCategory, selectedSubcategoryId],
    { enabled: isCatalogFetchEnabled }
  )

  const headerRef = useRef<HTMLDivElement>(null)
  const scrollAnchorRef = useRef<HTMLDivElement>(null)
  const checkoutSyncRequestIdRef = useRef(0)
  const pendingPackageIdRef = useRef<string | null>(wizardBootstrap.pendingPackageId)
  const catalogPackagesRef = useRef<Package[]>([])

  catalogPackagesRef.current = catalogPackages

  const effectiveSelectedPackage = useMemo((): Package | null => {
    if (selectedPackage !== null) {
      return selectedPackage
    }

    const packageId = pendingPackageIdRef.current ?? getStoredPackageId()

    if (packageId === null) {
      return null
    }

    return catalogPackages.find((pkg) => pkg.id === packageId) ?? null
  }, [catalogPackages, selectedPackage])

  const resolvePackageForCheckout = useCallback((): Package | null => {
    if (selectedPackage !== null) {
      return selectedPackage
    }

    const packageId = pendingPackageIdRef.current ?? getStoredPackageId()

    if (packageId === null) {
      return null
    }

    return catalogPackagesRef.current.find((pkg) => pkg.id === packageId) ?? null
  }, [selectedPackage])

  const effectivePackageId = effectiveSelectedPackage?.id ?? pendingPackageIdRef.current ?? getStoredPackageId()
  const shouldLoadPackageAddons = currentStep >= 2 && effectivePackageId !== null
  const { addons: packageAddons, isLoading: isLoadingAddons, error: addonsError } = usePackageAddons(effectivePackageId, shouldLoadPackageAddons)

  const storedPlanName = getPlanNameFromPlanSnapshot(readStoredCheckoutDetails()?.planSnapshot)

  const mainPlanName = effectiveSelectedPackage?.name ?? storedPlanName ?? 'Your plan'
  const selectedCheckoutDuration = useMemo(
    () => findDurationInPackage(effectiveSelectedPackage, selectedDurationId) ?? findCatalogDuration(catalogDurations, selectedDurationId),
    [catalogDurations, selectedDurationId, effectiveSelectedPackage]
  )

  const billingPeriodSub = formatPlanBillingPeriodLabel(billingType, selectedCheckoutDuration)

  const orderSummaryAddons = useMemo(() => buildSummaryAddonsForOrder(packageAddons, selectedAddonIds), [packageAddons, selectedAddonIds])

  const summaryPricing = useMemo((): CheckoutSummaryPricing => {
    const planCurrency = effectiveSelectedPackage?.pricing?.[0]?.currency ?? 'PLN'
    const currency = checkoutApiCurrency ?? planCurrency
    const mainPlanPrice = getPackagePlanPrice(effectiveSelectedPackage, selectedDurationId)
    const addonsTotal = orderSummaryAddons.reduce((sum, addon) => {
      const catalogAddon = packageAddons.find((item) => item.id === addon.id)

      return sum + (catalogAddon?.price ?? addon.price)
    }, 0)
    const localTotal = mainPlanPrice + addonsTotal

    /** Package step: card price. Addons+ steps: API totalAmount (incl. discount + addons after PATCH). */
    const total = currentStep === 1 ? localTotal : (checkoutApiTotal ?? localTotal)

    return {
      formatAmount: (value: number) => formatPlanAmount(value, currency),
      isTotalLoading: false,
      mainPlanPrice,
      total,
    }
  }, [checkoutApiCurrency, checkoutApiTotal, currentStep, effectiveSelectedPackage, orderSummaryAddons, packageAddons, selectedDurationId])

  const cartCount = useMemo(() => {
    const hasCurrentSelection = selectedPackage !== null
    const hasStoredOrder = readStoredCheckoutDetails()?.packageId != null || readWizardDraft()?.selectedPackageId != null

    return hasCurrentSelection || hasStoredOrder ? 1 : 0
  }, [selectedPackage])

  const applyWizardStateFromStorage = useCallback((): void => {
    const packageId = getStoredPackageId()

    if (packageId === null) {
      return
    }

    const restored = buildInitialWizardStateFromStorage()
    const storedCheckout = readStoredCheckoutSession()
    const storedDetails = readStoredCheckoutDetails()

    setCurrentStep(getResumeWizardStepFromStorage())
    setSelectedProduct(restored.selectedProduct)
    setSelectedSubcategoryId(restored.selectedSubcategoryId)
    setContactDetails(restored.contactDetails)
    setSelectedAddonIds(restored.selectedAddonIds)
    setBillingType(restored.billingType)
    setSelectedDurationId(restored.selectedDurationId)

    if (storedCheckout !== null) {
      setCheckoutToken(storedCheckout.token)
    }

    if (storedDetails !== null) {
      setCheckoutApiTotal(parseCheckoutAmount(storedDetails.totalAmount))
      setCheckoutApiCurrency(storedDetails.currency ?? null)
    }

    pendingPackageIdRef.current = packageId

    const restoredPackage = catalogPackagesRef.current.find((pkg) => pkg.id === packageId) ?? null

    if (restoredPackage !== null) {
      setSelectedPackage(restoredPackage)
      pendingPackageIdRef.current = null
    }

    persistWizardDraft({
      billingType: restored.billingType,
      contactDetails: restored.contactDetails,
      selectedAddonIds: restored.selectedAddonIds,
      selectedDurationId: restored.selectedDurationId,
      selectedPackageId: packageId,
      selectedProduct: restored.selectedProduct,
      selectedSubcategoryId: restored.selectedSubcategoryId,
      step: getResumeWizardStepFromStorage(),
    })
  }, [])

  const handleViewOrder = (): void => {
    const token = readStoredCheckoutSession()?.token

    const restoreAndScroll = (): void => {
      applyWizardStateFromStorage()
      scrollAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    if (token === undefined || token === '') {
      restoreAndScroll()

      return
    }

    void getCheckoutSession(token)
      .then((session) => {
        persistCheckoutDetails(session)
        setCheckoutToken(session.token)
        setCheckoutApiTotal(parseCheckoutAmount(session.totalAmount))
        setCheckoutApiCurrency(session.currency ?? null)

        const packageId = session.packageId ?? getStoredPackageId()

        if (packageId !== null) {
          pendingPackageIdRef.current = packageId
        }
      })
      .catch(() => {
        // Fall back to last persisted checkout snapshot
      })
      .finally(restoreAndScroll)
  }

  useEffect(() => {
    if (catalogCategory === null) {
      return
    }

    if (subcategories.length === 0) {
      if (!isLoadingSubcategories) {
        setSelectedSubcategoryId(null)
      }

      return
    }

    if (selectedSubcategoryId === null || !subcategories.some((item) => item.id === selectedSubcategoryId)) {
      setSelectedSubcategoryId(subcategories[0].id)
    }
  }, [catalogCategory, isLoadingSubcategories, selectedSubcategoryId, subcategories])

  // Apply fetched catalog packages result to local state (derived side-effects)
  useEffect(() => {
    if (catalogPackagesResult === null) {
      if (catalogPackagesFetchError !== null) {
        setCatalogDurations([])
        setCatalogPackages([])
        setCatalogPackagesError(t('pricing.wizard.stepPackage.error'))
      }

      return
    }

    const { durations, packages } = catalogPackagesResult
    const mappedPackages = sortCatalogPackages(packages.map(mapCatalogPackageToPackage))

    setCatalogDurations(durations)
    setCatalogPackages(mappedPackages)
    setCatalogPackagesError(null)

    setSelectedDurationId((current) => {
      if (current !== null && durations.some((item) => item.id === current)) {
        return current
      }

      const defaultDuration = durations.find((item) => item.unit === 'month' && item.value === 12)

      return defaultDuration?.id ?? durations[0]?.id ?? null
    })

    setSelectedPackage((current) => {
      if (current !== null && mappedPackages.some((pkg) => pkg.id === current.id)) {
        return current
      }

      const pendingPackageId = pendingPackageIdRef.current

      if (pendingPackageId !== null) {
        const restoredPackage = mappedPackages.find((pkg) => pkg.id === pendingPackageId) ?? null

        if (restoredPackage !== null) {
          pendingPackageIdRef.current = null

          return restoredPackage
        }
      }

      return null
    })
  }, [catalogPackagesFetchError, catalogPackagesResult, t])

  useEffect(() => {
    if (selectedPackage !== null) {
      return
    }

    const packageId = pendingPackageIdRef.current ?? getStoredPackageId()

    if (packageId === null) {
      return
    }

    const restoredPackage = catalogPackages.find((pkg) => pkg.id === packageId) ?? null

    if (restoredPackage !== null) {
      setSelectedPackage(restoredPackage)
      pendingPackageIdRef.current = null
    }
  }, [catalogPackages, selectedPackage])

  useEffect(() => {
    if (selectedPackage === null || selectedDurationId === null) {
      return
    }

    const hasTier = selectedPackage.pricing.some((tier) => tier.durationId === selectedDurationId)

    if (!hasTier && selectedPackage.pricing[0] !== undefined) {
      setSelectedDurationId(selectedPackage.pricing[0].durationId)
    }
  }, [selectedDurationId, selectedPackage])

  const handleSelectPackage = async (pkg: Package | null): Promise<void> => {
    if (pkg !== null && pkg.id === selectedPackage?.id) {
      return
    }

    setSelectedPackage(pkg)
    setSelectedAddonIds({})
    clearAllCheckoutErrors()

    if (pkg === null) {
      clearStoredCheckoutSession()
      setCheckoutToken(null)
      setCheckoutApiTotal(null)
      setCheckoutApiCurrency(null)

      return
    }

    const duration = resolveDurationForPackageCheckout(pkg)

    if (duration === null) {
      return
    }

    if (selectedDurationId !== duration.id) {
      setSelectedDurationId(duration.id)
    }

    persistWizardDraft({
      billingType,
      contactDetails,
      selectedAddonIds: {},
      selectedSubcategoryId,
      selectedDurationId: duration.id,
      selectedPackageId: pkg.id,
      selectedProduct,
      step: currentStep,
    })

    const stored = readStoredCheckoutSession()
    const requestId = ++checkoutSyncRequestIdRef.current

    setIsCreatingCheckout(true)
    clearAllCheckoutErrors()

    try {
      const checkoutSyncOptions: SyncCheckoutOptions = { durationIdOverride: duration.id }
      const { createBody, patchPayload } = buildCheckoutSyncPayload(pkg, currentStep, checkoutSyncOptions)

      if (stored?.token !== undefined && stored.packageId === pkg.id) {
        const session = await updateCheckoutSession(stored.token, patchPayload)

        if (requestId !== checkoutSyncRequestIdRef.current) {
          return
        }

        persistCheckoutFromServer(session)

        return
      }

      if (stored?.token !== undefined && stored.packageId !== pkg.id) {
        const session = await updateCheckoutSession(stored.token, {
          ...patchPayload,
          selectedPackageId: pkg.id,
        })

        if (requestId !== checkoutSyncRequestIdRef.current) {
          return
        }

        persistCheckoutFromServer(session)

        return
      }

      const created = await createCheckoutSession(createBody)

      if (requestId !== checkoutSyncRequestIdRef.current) {
        return
      }

      const session = await updateCheckoutSession(created.token, patchPayload)

      if (requestId !== checkoutSyncRequestIdRef.current) {
        return
      }

      persistCheckoutFromServer(session)
    } catch {
      if (requestId === checkoutSyncRequestIdRef.current) {
        setCheckoutPatchError(t('pricing.wizard.stepPackage.checkoutPatchError'))
        setCheckoutError(t('pricing.wizard.stepPackage.checkoutError'))
      }
    } finally {
      if (requestId === checkoutSyncRequestIdRef.current) {
        setIsCreatingCheckout(false)
      }
    }
  }

  const handleSelectProduct = (productKey: ProductKey): void => {
    setSelectedProduct(productKey)
    setSelectedSubcategoryId(null)
    setSelectedPackage(null)
    setSelectedAddonIds({})
    setCatalogPackages([])
    setCatalogDurations([])
    setCatalogPackagesError(null)
    clearStoredCheckoutSession()
    setCheckoutToken(null)
    setCheckoutApiTotal(null)
    setCheckoutApiCurrency(null)
    clearAllCheckoutErrors()
  }

  const handleSelectSubcategory = (subcategoryId: string): void => {
    if (subcategoryId === selectedSubcategoryId) {
      return
    }

    setSelectedSubcategoryId(subcategoryId)
    setSelectedPackage(null)
    setSelectedAddonIds({})
    clearStoredCheckoutSession()
    setCheckoutToken(null)
    setCheckoutApiTotal(null)
    setCheckoutApiCurrency(null)
  }

  const saveWizardDraft = (step: number, contactOverride?: ContactFormValues | null, addonIdsOverride?: SelectedAddonIds): void => {
    const contact = contactOverride ?? contactDetails

    persistWizardDraft({
      billingType,
      contactDetails: contact,
      selectedAddonIds: addonIdsOverride ?? selectedAddonIds,
      selectedSubcategoryId,
      selectedDurationId,
      selectedPackageId: selectedPackage?.id ?? pendingPackageIdRef.current ?? getStoredPackageId(),
      selectedProduct,
      step,
    })
  }

  const resolveDurationForSync = (packageForSync: Package | null, durationIdOverride?: string): CatalogDuration | null => {
    const durationId = durationIdOverride ?? selectedDurationId

    return findDurationInPackage(packageForSync, durationId) ?? findCatalogDuration(catalogDurations, durationId)
  }

  const resolveDurationForPackageCheckout = (packageForSync: Package, durationIdOverride?: string): CatalogDuration | null => {
    const resolved = resolveDurationForSync(packageForSync, durationIdOverride)

    if (resolved !== null) {
      return resolved
    }

    const firstTier = packageForSync.pricing[0]

    if (firstTier === undefined) {
      return null
    }

    return findDurationInPackage(packageForSync, firstTier.durationId)
  }

  const buildCheckoutSyncPayload = (packageForSync: Package, wizardStepIndex: number, options: SyncCheckoutOptions = {}) => {
    const planCurrency = packageForSync.pricing?.[0]?.currency ?? 'PLN'
    const contact = options.extras?.contact ?? contactDetails ?? undefined
    const duration = resolveDurationForSync(packageForSync, options.durationIdOverride) ?? selectedCheckoutDuration

    const patchPayload = buildCheckoutPatchPayload({
      contact,
      currency: checkoutApiCurrency ?? planCurrency,
      wizardStepIndex,
      paymentEmail: options.extras?.paymentEmail,
      paymentMethod: options.extras?.paymentMethod,
      preferredLanguage: i18n.language.split('-')[0] || 'en',
      selectedAddonIds: options.addonIdsOverride ?? selectedAddonIds,
      selectedSubcategoryId: options.subcategoryOverride ?? selectedSubcategoryId,
      selectedDuration: duration,
      selectedPackage: packageForSync,
      selectedProduct: options.productOverride ?? selectedProduct,
    })

    return {
      createBody: toCreateCheckoutRequest(packageForSync.id, patchPayload),
      patchPayload,
    }
  }

  const persistCheckoutFromServer = (session: CheckoutSessionDetails): void => {
    persistCheckoutSession({
      expiresAt: session.expiresAt,
      id: session.id,
      packageId: session.packageId ?? selectedPackage?.id ?? '',
      token: session.token,
    })
    persistCheckoutDetails(session)
    setCheckoutToken(session.token)
    setCheckoutApiTotal(parseCheckoutAmount(session.totalAmount))
    setCheckoutApiCurrency(session.currency ?? null)
    setSelectedAddonIds(addonIdsToSelectedAddonIds(session.addonIds))
  }

  /** PATCH /checkout/{token} after session exists (POST only on package select). */
  const syncCheckoutSave = async (options: SyncCheckoutOptions = {}): Promise<boolean> => {
    const wizardStepIndex = options.wizardStepIndex ?? currentStep
    const packageForSync = options.packageOverride ?? resolvePackageForCheckout()

    if (packageForSync === null) {
      saveWizardDraft(wizardStepIndex, options.extras?.contact, options.addonIdsOverride)

      return true
    }

    if (selectedPackage === null) {
      setSelectedPackage(packageForSync)
      pendingPackageIdRef.current = null
    }

    const duration = resolveDurationForSync(packageForSync, options.durationIdOverride) ?? selectedCheckoutDuration

    if (duration === null) {
      return true
    }

    const token = checkoutToken ?? readStoredCheckoutSession()?.token ?? null

    if (token === null) {
      return true
    }

    const requestId = ++checkoutSyncRequestIdRef.current

    setIsUpdatingCheckout(true)
    clearAllCheckoutErrors()

    try {
      const { patchPayload } = buildCheckoutSyncPayload(packageForSync, wizardStepIndex, options)
      const session = await updateCheckoutSession(token, patchPayload)

      if (requestId !== checkoutSyncRequestIdRef.current) {
        return true
      }

      persistCheckoutFromServer(session)
      saveWizardDraft(wizardStepIndex, options.extras?.contact, addonIdsToSelectedAddonIds(session.addonIds))

      return true
    } catch {
      if (requestId === checkoutSyncRequestIdRef.current) {
        setCheckoutPatchError(t('pricing.wizard.stepPackage.checkoutPatchError'))
        setCheckoutError(t('pricing.wizard.stepPackage.checkoutError'))
      }

      return false
    } finally {
      if (requestId === checkoutSyncRequestIdRef.current) {
        setIsUpdatingCheckout(false)
      }
    }
  }

  const handleBillingTypeChange = (value: BillingType): void => {
    setBillingType(value)
  }

  const handleDurationChange = (durationId: string): void => {
    setSelectedDurationId(durationId)
  }

  const handleToggleAddon = (id: string): void => {
    const nextAddonIds: SelectedAddonIds = { ...selectedAddonIds }

    if (nextAddonIds[id] === true) {
      delete nextAddonIds[id]
    } else {
      nextAddonIds[id] = true
    }

    setSelectedAddonIds(nextAddonIds)

    const packageForSync = resolvePackageForCheckout()

    void syncCheckoutSave({
      addonIdsOverride: nextAddonIds,
      packageOverride: packageForSync ?? undefined,
      wizardStepIndex: currentStep >= 2 ? currentStep : getResumeWizardStepFromStorage(),
    })
  }

  const scrollToWizardStart = useCallback((): void => {
    requestAnimationFrame(() => {
      const anchorTop = scrollAnchorRef.current?.offsetTop ?? headerRef.current?.offsetHeight ?? 0

      window.scrollTo({ top: anchorTop, behavior: 'instant' })
    })
  }, [])

  useEffect(() => {
    scrollToWizardStart()
  }, [currentStep, scrollToWizardStart])

  const handleContinue = async (extras?: PricingContinueExtras): Promise<void> => {
    if (currentStep >= TOTAL_STEPS - 1) {
      return
    }

    if (extras?.contact !== undefined) {
      setContactDetails(extras.contact)
    }

    const synced = await syncCheckoutSave({
      extras,
      wizardStepIndex: currentStep,
    })

    if (!synced) {
      return
    }

    const nextStep = currentStep + 1
    setCurrentStep(nextStep)
    saveWizardDraft(nextStep, extras?.contact)
  }

  const handlePay = async (extras: { paymentEmail: string; paymentMethod: PaymentMethodId }): Promise<void> => {
    const packageForSync = resolvePackageForCheckout()

    if (packageForSync === null) {
      return
    }

    await syncCheckoutSave({
      packageOverride: packageForSync,
      extras: {
        contact: contactDetails ?? undefined,
        paymentEmail: extras.paymentEmail,
        paymentMethod: extras.paymentMethod,
      },
      wizardStepIndex: 4,
    })
  }

  const handleStepClick = (step: number): void => {
    if (step >= 0 && step < currentStep) {
      setCurrentStep(step)
      saveWizardDraft(step)
    }
  }

  const renderStep = (): JSX.Element => {
    // Build context object with all state and handlers needed by steps
    const context: PricingPageContext = {
      // State
      currentStep,
      selectedProduct,
      selectedSubcategoryId,
      selectedPackage,
      effectiveSelectedPackage,
      selectedAddonIds,
      billingType,
      catalogDurations,
      catalogPackages,
      selectedDurationId,
      checkoutToken,
      contactDetails,
      packageAddons,
      orderSummaryAddons,
      summaryPricing,
      billingPeriodSub,
      mainPlanName,

      // Loading states
      isLoadingSubcategories,
      isLoadingCatalogPackages,
      isCreatingCheckout,
      isUpdatingCheckout,
      isLoadingAddons,

      // Errors
      subcategoriesError,
      catalogPackagesError,
      checkoutError,
      checkoutPatchError,
      addonsError,

      // Data
      subcategories,

      // Handlers
      handleContinue,
      handleSelectProduct,
      handleSelectSubcategory,
      handleSelectPackage,
      handleBillingTypeChange,
      handleDurationChange,
      handleToggleAddon,
      handlePay,
      saveWizardDraft,
      setCurrentStep,
    }

    // Get step configuration or fallback to default (step 1)
    const stepConfig = STEP_CONFIGS[currentStep] ?? STEP_CONFIGS[1]
    const StepComponent = stepConfig.component
    const stepProps = stepConfig.getProps(context)

    return <StepComponent {...stepProps} />
  }

  return (
    <div className={styles.page}>
      <div ref={headerRef}>
        <PricingHeader cartCount={cartCount} onViewOrder={handleViewOrder} />
      </div>

      <div ref={scrollAnchorRef}>
        <PreLaunchBanner />
      </div>

      <div className={styles.progressWrapper}>
        <StepProgress currentStep={currentStep} onStepClick={handleStepClick} />
      </div>

      <div className={styles.contentWithFooter}>
        <main className={styles.main}>{renderStep()}</main>

        <Footer />
      </div>
    </div>
  )
}
